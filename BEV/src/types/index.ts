// User related types
export type UserRole = "admin" | "invigilator" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  profileImage?: string;
  // Extended user properties
  student_id?: string;
  employee_id?: string;
  program?: string;
  semester?: string;
  department?: string;
  phone?: string;
  address?: string;
  is_active?: boolean;
  last_login?: string;
  created_at?: string;
  biometric_status?: "enrolled" | "not-enrolled" | "pending";
}

export interface AuthResponse {
  user: User;
  token: string;
  access_token?: string;
  token_type?: string;
}

// Exam related types
export interface Exam {
  id: string;
  title: string;
  courseCode: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  status: "upcoming" | "in-progress" | "completed" | "cancelled";
  // Extended exam properties
  description?: string;
  duration_minutes?: number;
  max_participants?: number;
  instructions?: string;
  academic_year?: string;
  trimester?: string;
  created_at?: string;
  created_by?: string;
  participant_count?: number;
}

// Student enrollment types
export interface EnrollmentStatus {
  id: string;
  studentId: string;
  examId: string;
  enrollmentDate: string;
  biometricStatus: "not-enrolled" | "enrolled" | "verified";
  lastVerified?: string;
}

// Verification related types
export interface VerificationLog {
  id: string;
  studentId: string;
  examId: string;
  timestamp: string;
  status: "success" | "failed" | "pending";
  confidence?: number;
  details?: string;
  ip_address?: string;
  user_agent?: string;
}

// Academic period types
export interface AcademicYear {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  is_active?: boolean;
  created_at?: string;
}

export interface Trimester {
  id: string;
  name: string;
  academicYearId: string;
  startDate: string;
  endDate: string;
  is_active?: boolean;
  created_at?: string;
}

// Form state for registration
export interface CourseRegistrationFormData {
  academicYear: string;
  trimester: string;
}

// Admin-specific types
export interface DashboardStats {
  total_users: number;
  total_students: number;
  total_invigilators: number;
  total_exams: number;
  upcoming_exams: number;
  completed_exams: number;
  total_verifications: number;
  successful_verifications: number;
  failed_verifications: number;
  biometric_enrolled: number;
  recent_activity: ActivityLog[];
}

export interface ActivityLog {
  id: number;
  action: string;
  user: string;
  timestamp: string;
  level: "info" | "warning" | "error" | "success";
  category: "auth" | "system" | "user" | "exam" | "security" | "admin";
}

export interface SystemLog {
  id: number;
  level: "info" | "warning" | "error" | "success";
  category: "auth" | "system" | "user" | "exam" | "security" | "admin";
  action: string;
  user?: string;
  user_role?: string;
  details: string;
  ip_address?: string;
  timestamp: string;
}

export interface SystemSettings {
  system_name: string;
  maintenance_mode: boolean;
  max_login_attempts: number;
  session_timeout: number;
  require_two_factor: boolean;
  password_min_length: number;
  password_require_special?: boolean;
  biometric_threshold: number;
  email_notifications: boolean;
  sms_notifications?: boolean;
  exam_reminders?: boolean;
  system_alerts?: boolean;
  max_exam_duration?: number;
  verification_retries?: number;
  auto_submit_on_timeout?: boolean;
  allow_late_submission?: boolean;
  late_submission_penalty?: number;
  data_retention_period: number;
  auto_backup?: boolean;
  backup_frequency?: string;
  log_level?: string;
}

export interface VerificationStats {
  total_verifications: number;
  successful_verifications: number;
  failed_verifications: number;
  success_rate: number;
  daily_stats: DailyVerificationStat[];
}

export interface DailyVerificationStat {
  date: string;
  total: number;
  successful: number;
  failed: number;
}

export interface ExportData {
  data_type: string;
  format: string;
  count: number;
  exported_at: string;
  data: any[];
}

// Form types for admin operations
export interface UserCreateForm {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  student_id?: string;
  employee_id?: string;
  program?: string;
  semester?: string;
  department?: string;
  phone?: string;
}

export interface UserUpdateForm {
  name?: string;
  email?: string;
  role?: UserRole;
  student_id?: string;
  employee_id?: string;
  program?: string;
  semester?: string;
  department?: string;
  phone?: string;
  address?: string;
  is_active?: boolean;
}

export interface ExamCreateForm {
  title: string;
  courseCode: string;
  description?: string;
  date: string;
  startTime: string;
  endTime: string;
  duration_minutes: number;
  location: string;
  max_participants?: number;
  instructions?: string;
  academic_year?: string;
  trimester?: string;
}

export interface ExamUpdateForm {
  title?: string;
  courseCode?: string;
  description?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  duration_minutes?: number;
  location?: string;
  status?: "upcoming" | "in-progress" | "completed" | "cancelled";
  max_participants?: number;
  instructions?: string;
  academic_year?: string;
  trimester?: string;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T = any> {
  items: T[];
  total: number;
  page: number;
  pages: number;
  per_page: number;
}

// Query parameter types
export interface UserQueryParams {
  skip?: number;
  limit?: number;
  role?: string;
  search?: string;
  is_active?: boolean;
}

export interface ExamQueryParams {
  skip?: number;
  limit?: number;
  status?: string;
  search?: string;
  academic_year?: string;
  trimester?: string;
}

export interface LogQueryParams {
  skip?: number;
  limit?: number;
  level?: string;
  category?: string;
  search?: string;
  start_date?: string;
  end_date?: string;
}

export interface VerificationQueryParams {
  skip?: number;
  limit?: number;
  student_id?: string;
  exam_id?: string;
  status?: string;
  start_date?: string;
  end_date?: string;
}

// Biometric types
export interface BiometricData {
  id: string;
  user_id: string;
  face_encoding?: string;
  fingerprint_template?: string;
  quality_score?: number;
  enrolled_at: string;
  updated_at?: string;
}

export interface BiometricEnrollment {
  success: boolean;
  message?: string;
  quality_score?: number;
}

export interface BiometricVerification {
  success: boolean;
  verified: boolean;
  confidence?: number;
  message?: string;
  method?: "face" | "fingerprint";
}

export interface FingerprintData {
  id?: string;
  publicKeyCredential?: PublicKeyCredential;
  rawData?: ArrayBuffer;
  quality_score?: number;
  timestamp?: string;
}

// Error types
export interface ApiError {
  detail: string;
  status_code?: number;
  error_code?: string;
}

// Chart/Analytics types
export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  borderWidth?: number;
}

// Notification types
export interface NotificationSettings {
  email_notifications: boolean;
  sms_notifications: boolean;
  exam_reminders: boolean;
  system_alerts: boolean;
  marketing_emails?: boolean;
}

// File upload types
export interface FileUpload {
  file: File;
  type: "profile_image" | "biometric_data" | "document";
  max_size?: number;
  allowed_types?: string[];
}

export interface UploadResponse {
  success: boolean;
  file_path?: string;
  file_url?: string;
  message?: string;
}
