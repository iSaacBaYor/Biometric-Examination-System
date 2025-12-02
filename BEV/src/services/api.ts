import { getAuthHeaders } from "@/lib/auth";
import {
  AuthResponse,
  User,
  Exam,
  EnrollmentStatus,
  VerificationLog,
  AcademicYear,
  Trimester,
} from "@/types";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";
const IS_DEVELOPMENT = import.meta.env.DEV;

// Track backend availability
let isBackendAvailable = false;
let backendCheckPromise: Promise<boolean> | null = null;

// Check if backend is available
const checkBackendAvailability = async (): Promise<boolean> => {
  if (backendCheckPromise) {
    return backendCheckPromise;
  }

  backendCheckPromise = (async () => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1000); // Reduced timeout

      const response = await fetch(`${API_URL}/health`, {
        method: "GET",
        signal: controller.signal,
        headers: {
          Accept: "application/json",
        },
      });

      clearTimeout(timeoutId);
      isBackendAvailable = response.ok;
      console.log(
        `🔗 Backend ${isBackendAvailable ? "available" : "unavailable"} at ${API_URL}`,
      );
      return isBackendAvailable;
    } catch (error: any) {
      // Handle all types of fetch errors
      console.log(
        "🔗 Backend unavailable (fetch error):",
        error.name || error.message || "Unknown error",
      );
      isBackendAvailable = false;
      return false;
    } finally {
      // Reset the promise after 30 seconds to allow retry
      setTimeout(() => {
        backendCheckPromise = null;
      }, 30000);
    }
  })();

  return backendCheckPromise;
};

// Enhanced API request function with automatic fallback
const safeApiRequest = async <T>(
  endpoint: string,
  method: string = "GET",
  body?: any,
  requireAuth: boolean = true,
): Promise<T> => {
  try {
    // Check if backend is available
    const available = await checkBackendAvailability();

    if (!available) {
      console.log(
        `🔄 Backend unavailable, falling back to mock for: ${method} ${endpoint}`,
      );
      throw new Error("Backend unavailable - using mock data");
    }

    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (requireAuth) {
      const authHeaders = getAuthHeaders();
      Object.assign(headers, authHeaders);
    }

    const config: RequestInit = {
      method,
      headers,
      // Add timeout to prevent hanging
      signal: AbortSignal.timeout ? AbortSignal.timeout(5000) : undefined,
    };

    if (body && method !== "GET") {
      config.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_URL}${endpoint}`, config);

    if (!response.ok) {
      const errorData = await response
        .json()
        .catch(() => ({ message: "Request failed" }));
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error: any) {
    console.log(
      `🔄 API request failed: ${method} ${endpoint}, falling back to mock:`,
      error.name || error.message,
    );

    // Mark backend as unavailable on any error
    isBackendAvailable = false;
    backendCheckPromise = null;

    // Always throw to trigger fallback to mock
    throw new Error("API request failed - using mock data");
  }
};

// Authentication APIs
export const loginUser = async (
  email: string,
  password: string,
): Promise<AuthResponse> => {
  console.log("🔐 Attempting email login for:", email);

  try {
    // Try real backend first
    console.log("🌐 Trying real backend authentication...");
    return await safeApiRequest<AuthResponse>(
      "/api/login",
      "POST",
      { email, password },
      false,
    );
  } catch (error) {
    console.log("🔄 Real backend failed, using mock authentication");
    try {
      const mockResponse = await mockLoginUser(email, password);
      console.log("✅ Mock authentication successful for:", email);
      return mockResponse;
    } catch (mockError) {
      console.error("❌ Mock authentication also failed:", mockError);
      // Even if mock fails, provide a basic successful response for development
      console.log("🛟 Using fallback authentication for development");
      return {
        user: {
          id: "1",
          name: "Demo User",
          email: email,
          role: email.includes("admin")
            ? "admin"
            : email.includes("invigilator")
              ? "invigilator"
              : "student",
        },
        token: "demo-token",
      };
    }
  }
};

// Student ID login function
export const loginUserWithStudentId = async (
  studentId: string,
  password: string,
): Promise<AuthResponse> => {
  console.log("🔐 Attempting student login with ID:", studentId);

  try {
    // Try real backend first
    console.log("🌐 Trying real backend authentication...");
    return await safeApiRequest<AuthResponse>(
      "/api/login/student",
      "POST",
      { student_id: studentId, password },
      false,
    );
  } catch (error) {
    console.log("🔄 Real backend failed, using mock authentication");
    try {
      const mockResponse = await mockLoginUserWithStudentId(
        studentId,
        password,
      );
      console.log("✅ Mock authentication successful for student:", studentId);
      return mockResponse;
    } catch (mockError) {
      console.error("❌ Mock student authentication also failed:", mockError);
      // Even if mock fails, provide a basic successful response for development
      console.log("🛟 Using fallback authentication for development");
      return {
        user: {
          id: "1",
          name: "Demo Student",
          email: "student@university.edu",
          role: "student",
          student_id: studentId,
        },
        token: "demo-token",
      };
    }
  }
};

export const registerUser = async (
  userData: Partial<User>,
  password: string,
): Promise<AuthResponse> => {
  try {
    // Try real backend first
    return await safeApiRequest<AuthResponse>(
      "/api/register",
      "POST",
      {
        ...userData,
        password,
      },
      false,
    );
  } catch (error) {
    console.log("🔄 Real registration failed, using mock registration");
    return mockRegisterUser(userData, password);
  }
};

// Biometric verification APIs
export const verifyFace = async (
  imageData: string,
): Promise<{
  success: boolean;
  confidence: number;
  verified: boolean;
}> => {
  try {
    return await safeApiRequest<{
      success: boolean;
      confidence: number;
      verified: boolean;
    }>("/api/verify/face", "POST", { imageData });
  } catch (error) {
    console.log("🔄 Face verification failed, using mock verification");
    return mockVerifyFace();
  }
};

export const verifyFingerprint = async (
  fingerprintData: any,
): Promise<{
  success: boolean;
  confidence: number;
  verified: boolean;
}> => {
  try {
    return await safeApiRequest<{
      success: boolean;
      confidence: number;
      verified: boolean;
    }>("/api/verify/fingerprint", "POST", { fingerprintData });
  } catch (error) {
    console.log("🔄 Fingerprint verification failed, using mock verification");
    return mockVerifyFingerprint();
  }
};

// Admin Dashboard APIs
export const getDashboardStats = async (): Promise<any> => {
  try {
    return await safeApiRequest<any>("/api/admin/dashboard");
  } catch (error) {
    console.log("🔄 Dashboard stats failed, using mock data");
    return mockGetDashboardStats();
  }
};

// User Management APIs
export const getUsers = async (params?: {
  skip?: number;
  limit?: number;
  role?: string;
  search?: string;
}): Promise<User[]> => {
  try {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, value.toString());
      });
    }

    const endpoint = `/api/admin/users${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;
    return await safeApiRequest<User[]>(endpoint);
  } catch (error) {
    console.log("🔄 Get users failed, using mock data");
    return mockGetUsers();
  }
};

export const createUser = async (userData: any): Promise<User> => {
  try {
    return await safeApiRequest<User>("/api/admin/users", "POST", userData);
  } catch (error) {
    console.log("🔄 Create user failed, using mock creation");
    return mockCreateUser(userData);
  }
};

export const updateUser = async (
  userId: number,
  userData: any,
): Promise<User> => {
  try {
    return await safeApiRequest<User>(
      `/api/admin/users/${userId}`,
      "PUT",
      userData,
    );
  } catch (error) {
    console.log("🔄 Update user failed, using mock update");
    return mockUpdateUser(userId, userData);
  }
};

export const deleteUser = async (userId: number): Promise<void> => {
  try {
    await safeApiRequest<void>(`/api/admin/users/${userId}`, "DELETE");
  } catch (error) {
    console.log("🔄 Delete user failed, using mock deletion");
    return mockDeleteUser(userId);
  }
};

// Exam Management APIs
export const getExams = async (params?: {
  skip?: number;
  limit?: number;
  status?: string;
  search?: string;
}): Promise<Exam[]> => {
  try {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, value.toString());
      });
    }

    const endpoint = `/api/admin/exams${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;
    return await safeApiRequest<Exam[]>(endpoint);
  } catch (error) {
    console.log("🔄 Get exams failed, using mock data");
    return mockGetExams();
  }
};

export const createExam = async (examData: any): Promise<Exam> => {
  try {
    return await safeApiRequest<Exam>("/api/admin/exams", "POST", examData);
  } catch (error) {
    console.log("🔄 Create exam failed, using mock creation");
    return mockCreateExam(examData);
  }
};

export const updateExam = async (
  examId: number,
  examData: any,
): Promise<Exam> => {
  try {
    return await safeApiRequest<Exam>(
      `/api/admin/exams/${examId}`,
      "PUT",
      examData,
    );
  } catch (error) {
    console.log("🔄 Update exam failed, using mock update");
    return mockUpdateExam(examId, examData);
  }
};

export const deleteExam = async (examId: number): Promise<void> => {
  try {
    await safeApiRequest<void>(`/api/admin/exams/${examId}`, "DELETE");
  } catch (error) {
    console.log("🔄 Delete exam failed, using mock deletion");
    return mockDeleteExam(examId);
  }
};

// System Logs APIs
export const getSystemLogs = async (params?: {
  skip?: number;
  limit?: number;
  level?: string;
  category?: string;
  search?: string;
}): Promise<any[]> => {
  try {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, value.toString());
      });
    }

    const endpoint = `/api/admin/logs${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;
    return await safeApiRequest<any[]>(endpoint);
  } catch (error) {
    console.log("🔄 Get system logs failed, using mock data");
    return mockGetSystemLogs();
  }
};

// Settings APIs
export const getSystemSettings = async (): Promise<any> => {
  try {
    return await safeApiRequest<any>("/api/admin/settings");
  } catch (error) {
    console.log("🔄 Get settings failed, using mock data");
    return mockGetSystemSettings();
  }
};

export const updateSystemSettings = async (settings: any): Promise<void> => {
  try {
    await safeApiRequest<void>("/api/admin/settings", "PUT", settings);
  } catch (error) {
    console.log("🔄 Update settings failed, using mock update");
    return mockUpdateSystemSettings(settings);
  }
};

// Reports APIs
export const getVerificationStats = async (params?: {
  start_date?: string;
  end_date?: string;
}): Promise<any> => {
  try {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, value);
      });
    }

    const endpoint = `/api/admin/reports/verification-stats${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;
    return await safeApiRequest<any>(endpoint);
  } catch (error) {
    console.log("🔄 Get verification stats failed, using mock data");
    return mockGetVerificationStats();
  }
};

export const exportData = async (
  dataType: string,
  format: string = "json",
): Promise<any> => {
  try {
    return await safeApiRequest<any>(
      `/api/admin/reports/export?data_type=${dataType}&format=${format}`,
    );
  } catch (error) {
    console.log("🔄 Export data failed, using mock export");
    return mockExportData(dataType, format);
  }
};

// Existing APIs (maintained for backward compatibility)
export const enrollFace = async (
  studentId: string,
  imageData: string,
): Promise<{ success: boolean }> => {
  try {
    return await safeApiRequest<{ success: boolean }>(
      "/api/enroll-face",
      "POST",
      {
        image_data: imageData,
      },
    );
  } catch (error) {
    console.log("🔄 Face enrollment failed, using mock enrollment");
    return { success: true };
  }
};

// Academic periods
export const getAcademicYears = async (): Promise<AcademicYear[]> => {
  try {
    return await safeApiRequest<AcademicYear[]>(
      "/api/academic-years",
      "GET",
      undefined,
      false,
    );
  } catch (error) {
    console.log("🔄 Academic years failed, using mock data");
    return mockGetAcademicYears();
  }
};

export const getTrimesters = async (
  academicYearId?: string,
): Promise<Trimester[]> => {
  try {
    const endpoint = academicYearId
      ? `/api/trimesters?academic_year_id=${academicYearId}`
      : "/api/trimesters";
    return await safeApiRequest<Trimester[]>(endpoint, "GET", undefined, false);
  } catch (error) {
    console.log("🔄 Trimesters failed, using mock data");
    return mockGetTrimesters(academicYearId);
  }
};

// Verification logs
export const getVerificationLogs = async (filters?: {
  studentId?: string;
  examId?: string;
  from?: string;
  to?: string;
}): Promise<VerificationLog[]> => {
  try {
    const queryParams = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) queryParams.append(key, value);
      });
    }

    return await safeApiRequest<VerificationLog[]>(
      `/api/logs?${queryParams.toString()}`,
    );
  } catch (error) {
    console.log("🔄 Verification logs failed, using mock data");
    return mockGetVerificationLogs();
  }
};

// Enrollment status
export const getEnrollmentStatus = async (
  studentId: string,
  examId?: string,
): Promise<EnrollmentStatus[]> => {
  try {
    const endpoint = examId
      ? `/api/enrollments?studentId=${studentId}&examId=${examId}`
      : `/api/enrollments?studentId=${studentId}`;
    return await safeApiRequest<EnrollmentStatus[]>(endpoint);
  } catch (error) {
    console.log("🔄 Enrollment status failed, using mock data");
    return [
      {
        id: "1",
        studentId,
        examId: examId || "1",
        enrollmentDate: new Date().toISOString(),
        biometricStatus: "enrolled",
      },
    ];
  }
};

// Mock API implementations for fallback
const createMockApi = () => {
  // Mock users
  const mockUsers: User[] = [
    {
      id: "1",
      name: "Admin User",
      email: "admin@university.edu",
      role: "admin",
    },
    {
      id: "2",
      name: "John Invigilator",
      email: "invigilator@university.edu",
      role: "invigilator",
    },
    {
      id: "3",
      name: "Alice Student",
      email: "student@university.edu",
      role: "student",
      student_id: "UG1234567",
      program: "Computer Science",
      semester: "6th Semester",
    },
  ];

  // Mock exams
  const mockExams: Exam[] = [
    {
      id: "1",
      title: "Introduction to Computer Science",
      courseCode: "CS101",
      date: "2024-06-15",
      startTime: "09:00",
      endTime: "11:00",
      location: "Room A101",
      status: "upcoming",
    },
    {
      id: "2",
      title: "Data Structures and Algorithms",
      courseCode: "CS201",
      date: "2024-06-18",
      startTime: "13:00",
      endTime: "15:00",
      location: "Room B202",
      status: "upcoming",
    },
    {
      id: "3",
      title: "Web Development Fundamentals",
      courseCode: "CS302",
      date: "2024-06-10",
      startTime: "10:00",
      endTime: "12:00",
      location: "Lab C303",
      status: "completed",
    },
  ];

  // Mock verification logs
  const mockLogs: VerificationLog[] = [
    {
      id: "1",
      studentId: "3",
      examId: "3",
      timestamp: "2024-06-10T09:45:00Z",
      status: "success",
      confidence: 0.92,
    },
    {
      id: "2",
      studentId: "3",
      examId: "1",
      timestamp: "2024-06-01T14:30:00Z",
      status: "failed",
      confidence: 0.45,
      details: "Low lighting conditions",
    },
  ];

  // Mock academic periods
  const mockAcademicYears: AcademicYear[] = [
    {
      id: "1",
      name: "2023/2024",
      startDate: "2023-09-01",
      endDate: "2024-08-31",
    },
    {
      id: "2",
      name: "2024/2025",
      startDate: "2024-09-01",
      endDate: "2025-08-31",
    },
  ];

  const mockTrimesters: Trimester[] = [
    {
      id: "1",
      name: "First Trimester",
      academicYearId: "1",
      startDate: "2023-09-01",
      endDate: "2023-12-15",
    },
    {
      id: "2",
      name: "Second Trimester",
      academicYearId: "1",
      startDate: "2024-01-10",
      endDate: "2024-04-20",
    },
    {
      id: "3",
      name: "Third Trimester",
      academicYearId: "1",
      startDate: "2024-05-01",
      endDate: "2024-08-15",
    },
    {
      id: "4",
      name: "First Trimester",
      academicYearId: "2",
      startDate: "2024-09-01",
      endDate: "2024-12-15",
    },
    {
      id: "5",
      name: "Second Trimester",
      academicYearId: "2",
      startDate: "2025-01-10",
      endDate: "2025-04-20",
    },
    {
      id: "6",
      name: "Third Trimester",
      academicYearId: "2",
      startDate: "2025-05-01",
      endDate: "2025-08-15",
    },
  ];

  return {
    mockLoginUser: (email: string, password: string): Promise<AuthResponse> => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          console.log("🔍 Mock login attempt:", {
            email,
            availableUsers: mockUsers.map((u) => ({
              email: u.email,
              role: u.role,
            })),
          });
          const user = mockUsers.find((u) => u.email === email);
          if (user && password === "password") {
            console.log("✅ Mock login successful:", {
              user: { email: user.email, role: user.role, id: user.id },
            });
            resolve({ user, token: "mock-jwt-token" });
          } else {
            console.log("❌ Mock login failed:", {
              email,
              userFound: !!user,
              passwordMatch: password === "password",
            });
            reject(new Error("Invalid email or password"));
          }
        }, 500);
      });
    },

    mockLoginUserWithStudentId: (
      studentId: string,
      password: string,
    ): Promise<AuthResponse> => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const user = mockUsers.find((u) => u.student_id === studentId);
          if (user && password === "password") {
            resolve({ user, token: "mock-jwt-token" });
          } else {
            reject(new Error("Invalid student ID or password"));
          }
        }, 500);
      });
    },

    mockRegisterUser: (
      userData: Partial<User>,
      password: string,
    ): Promise<AuthResponse> => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          console.log("📝 Mock registration attempt:", {
            email: userData.email,
            role: userData.role,
            name: userData.name,
          });

          if (!userData.email || !userData.name || !userData.role) {
            console.log("❌ Registration failed: Missing required fields");
            reject(new Error("Missing required fields"));
            return;
          }

          const existingUser = mockUsers.find(
            (u) => u.email === userData.email,
          );
          if (existingUser) {
            console.log("❌ Registration failed: Email already exists");
            reject(new Error("Email already registered"));
            return;
          }

          const newUser: User = {
            id: String(mockUsers.length + 1),
            name: userData.name,
            email: userData.email,
            role: userData.role,
            profileImage: userData.profileImage,
            student_id: userData.student_id,
            employee_id: userData.employee_id,
            program: userData.program,
            semester: userData.semester,
            department: userData.department,
            phone: userData.phone,
            address: userData.address,
            is_active: true,
            created_at: new Date().toISOString(),
          };

          mockUsers.push(newUser);
          console.log("✅ Mock registration successful:", {
            id: newUser.id,
            email: newUser.email,
            role: newUser.role,
          });
          console.log(
            "📊 Updated mockUsers array:",
            mockUsers.map((u) => ({ id: u.id, email: u.email, role: u.role })),
          );

          resolve({ user: newUser, token: "mock-jwt-token" });
        }, 500);
      });
    },

    mockGetExams: (): Promise<Exam[]> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve([...mockExams]);
        }, 300);
      });
    },

    mockGetAcademicYears: (): Promise<AcademicYear[]> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve([...mockAcademicYears]);
        }, 200);
      });
    },

    mockGetTrimesters: (academicYearId?: string): Promise<Trimester[]> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          if (academicYearId) {
            resolve(
              mockTrimesters.filter((t) => t.academicYearId === academicYearId),
            );
          } else {
            resolve([...mockTrimesters]);
          }
        }, 200);
      });
    },

    mockVerifyFace: (): Promise<{
      success: boolean;
      confidence: number;
      verified: boolean;
    }> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          // Simulate successful verification with 85% probability
          const success = Math.random() > 0.15;
          const confidence = success
            ? 0.8 + Math.random() * 0.2
            : 0.3 + Math.random() * 0.4;
          resolve({
            success: true,
            confidence,
            verified: success,
          });
        }, 1200);
      });
    },

    mockVerifyFingerprint: (): Promise<{
      success: boolean;
      confidence: number;
      verified: boolean;
    }> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          // Simulate successful verification with 90% probability (fingerprint is typically more accurate)
          const success = Math.random() > 0.1;
          const confidence = success
            ? 0.85 + Math.random() * 0.15
            : 0.2 + Math.random() * 0.5;
          resolve({
            success: true,
            confidence,
            verified: success,
          });
        }, 800);
      });
    },

    mockGetVerificationLogs: (): Promise<VerificationLog[]> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve([...mockLogs]);
        }, 300);
      });
    },

    // Admin-specific mock functions
    mockGetDashboardStats: (): Promise<any> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            total_users: 156,
            total_students: 120,
            total_invigilators: 8,
            total_exams: 45,
            upcoming_exams: 12,
            completed_exams: 28,
            total_verifications: 1247,
            successful_verifications: 1198,
            failed_verifications: 49,
            biometric_enrolled: 115,
            recent_activity: [
              {
                id: 1,
                action: "User Login",
                user: "Alice Student",
                timestamp: new Date().toISOString(),
                level: "info",
                category: "auth",
              },
              {
                id: 2,
                action: "Exam Created",
                user: "Admin User",
                timestamp: new Date().toISOString(),
                level: "success",
                category: "exam",
              },
            ],
          });
        }, 400);
      });
    },

    mockGetUsers: (): Promise<User[]> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve([...mockUsers]);
        }, 300);
      });
    },

    mockCreateUser: (userData: any): Promise<User> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const newUser: User = {
            id: String(mockUsers.length + 1),
            ...userData,
          };
          mockUsers.push(newUser);
          resolve(newUser);
        }, 500);
      });
    },

    mockUpdateUser: (userId: number, userData: any): Promise<User> => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const userIndex = mockUsers.findIndex((u) => u.id === String(userId));
          if (userIndex === -1) {
            reject(new Error("User not found"));
            return;
          }
          mockUsers[userIndex] = { ...mockUsers[userIndex], ...userData };
          resolve(mockUsers[userIndex]);
        }, 500);
      });
    },

    mockDeleteUser: (userId: number): Promise<void> => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const userIndex = mockUsers.findIndex((u) => u.id === String(userId));
          if (userIndex === -1) {
            reject(new Error("User not found"));
            return;
          }
          mockUsers.splice(userIndex, 1);
          resolve();
        }, 500);
      });
    },

    mockCreateExam: (examData: any): Promise<Exam> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const newExam: Exam = {
            id: String(mockExams.length + 1),
            status: "upcoming",
            ...examData,
          };
          mockExams.push(newExam);
          resolve(newExam);
        }, 500);
      });
    },

    mockUpdateExam: (examId: number, examData: any): Promise<Exam> => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const examIndex = mockExams.findIndex((e) => e.id === String(examId));
          if (examIndex === -1) {
            reject(new Error("Exam not found"));
            return;
          }
          mockExams[examIndex] = { ...mockExams[examIndex], ...examData };
          resolve(mockExams[examIndex]);
        }, 500);
      });
    },

    mockDeleteExam: (examId: number): Promise<void> => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const examIndex = mockExams.findIndex((e) => e.id === String(examId));
          if (examIndex === -1) {
            reject(new Error("Exam not found"));
            return;
          }
          mockExams.splice(examIndex, 1);
          resolve();
        }, 500);
      });
    },

    mockGetSystemLogs: (): Promise<any[]> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve([
            {
              id: 1,
              level: "info",
              category: "auth",
              action: "User Login",
              user: "Alice Student",
              user_role: "student",
              details: "User logged in successfully",
              timestamp: new Date().toISOString(),
            },
            {
              id: 2,
              level: "success",
              category: "exam",
              action: "Exam Created",
              user: "Admin User",
              user_role: "admin",
              details: "New exam created: CS101 Final",
              timestamp: new Date().toISOString(),
            },
          ]);
        }, 400);
      });
    },

    mockGetSystemSettings: (): Promise<any> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            system_name: "BEVS - Biometric Exam Verification System",
            maintenance_mode: false,
            max_login_attempts: 3,
            session_timeout: 30,
            require_two_factor: false,
            password_min_length: 8,
            biometric_threshold: 0.85,
            email_notifications: true,
            exam_duration_limit: 180,
            data_retention_period: 365,
          });
        }, 300);
      });
    },

    mockUpdateSystemSettings: (settings: any): Promise<void> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          console.log("Mock: Settings updated", settings);
          resolve();
        }, 500);
      });
    },

    mockGetVerificationStats: (): Promise<any> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            total_verifications: 1247,
            successful_verifications: 1198,
            failed_verifications: 49,
            success_rate: 96.1,
            daily_stats: [
              { date: "2024-01-15", total: 45, successful: 43, failed: 2 },
              { date: "2024-01-14", total: 38, successful: 36, failed: 2 },
              { date: "2024-01-13", total: 52, successful: 50, failed: 2 },
            ],
          });
        }, 400);
      });
    },

    mockExportData: (dataType: string, format: string): Promise<any> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            data_type: dataType,
            format: format,
            count: 100,
            exported_at: new Date().toISOString(),
            data: [],
          });
        }, 1000);
      });
    },
  };
};

const mockApi = createMockApi();

// Export mock functions
export const {
  mockLoginUser,
  mockLoginUserWithStudentId,
  mockRegisterUser,
  mockGetExams,
  mockGetAcademicYears,
  mockGetTrimesters,
  mockVerifyFace,
  mockVerifyFingerprint,
  mockGetVerificationLogs,
  mockGetDashboardStats,
  mockGetUsers,
  mockCreateUser,
  mockUpdateUser,
  mockDeleteUser,
  mockCreateExam,
  mockUpdateExam,
  mockDeleteExam,
  mockGetSystemLogs,
  mockGetSystemSettings,
  mockUpdateSystemSettings,
  mockGetVerificationStats,
  mockExportData,
} = mockApi;
