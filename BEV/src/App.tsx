import React from "react";
import ErrorBoundary from "@/components/ErrorBoundary";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";

// Public pages
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentRegister from "./pages/StudentRegister";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";

// Authentication pages
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

// Information pages
import About from "./pages/About";
import Contact from "./pages/Contact";
import Help from "./pages/Help";

// Legal pages
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

// Error pages
import Unauthorized from "./pages/Unauthorized";
import ServerError from "./pages/ServerError";
import Maintenance from "./pages/Maintenance";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import ManageExams from "./pages/admin/ManageExams";
import Reports from "./pages/admin/Reports";
import Students from "./pages/admin/Students";
import UserManagement from "./pages/admin/UserManagement";
import Settings from "./pages/admin/Settings";
import AdminLogs from "./pages/admin/Logs";
import SystemStatus from "./pages/admin/SystemStatus";
import AdvancedAnalytics from "./pages/admin/AdvancedAnalytics";

// Invigilator pages
import InvigilatorDashboard from "./pages/invigilator/Dashboard";
import VerifyStudent from "./pages/invigilator/VerifyStudent";
import Schedule from "./pages/invigilator/Schedule";
import Logs from "./pages/invigilator/Logs";

// Student pages
import StudentDashboard from "./pages/student/Dashboard";
import CourseRegistration from "./pages/student/CourseRegistration";
import RegistrationSuccess from "./pages/student/RegistrationSuccess";
import BiometricSetup from "./pages/student/BiometricSetup";
import ExamList from "./pages/student/ExamList";
import StudentProfile from "./pages/student/Profile";

// Verification pages
import BiometricVerification from "./pages/verify/BiometricVerification";

const queryClient = new QueryClient();

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider delayDuration={0}>
          <BrowserRouter>
            <Routes>
              {/* Public routes - must be first */}
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/student-register" element={<StudentRegister />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Information pages */}
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/help" element={<Help />} />

              {/* Legal pages */}
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />

              {/* Error pages */}
              <Route path="/unauthorized" element={<Unauthorized />} />
              <Route path="/server-error" element={<ServerError />} />
              <Route path="/maintenance" element={<Maintenance />} />

              {/* Admin routes */}
              <Route element={<AppLayout allowedRoles={["admin"]} />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/exams" element={<ManageExams />} />
                <Route path="/admin/reports" element={<Reports />} />
                <Route
                  path="/admin/analytics"
                  element={<AdvancedAnalytics />}
                />
                <Route path="/admin/students" element={<Students />} />
                <Route path="/admin/users" element={<UserManagement />} />
                <Route path="/admin/settings" element={<Settings />} />
                <Route path="/admin/logs" element={<AdminLogs />} />
                <Route path="/admin/system-status" element={<SystemStatus />} />
              </Route>

              {/* Invigilator routes */}
              <Route element={<AppLayout allowedRoles={["invigilator"]} />}>
                <Route
                  path="/invigilator/dashboard"
                  element={<InvigilatorDashboard />}
                />
                <Route path="/invigilator/verify" element={<VerifyStudent />} />
                <Route path="/invigilator/schedule" element={<Schedule />} />
                <Route path="/invigilator/logs" element={<Logs />} />
              </Route>

              {/* Student routes */}
              <Route element={<AppLayout allowedRoles={["student"]} />}>
                <Route
                  path="/student/dashboard"
                  element={<StudentDashboard />}
                />
                <Route
                  path="/student/register"
                  element={<CourseRegistration />}
                />
                <Route
                  path="/student/registration-success"
                  element={<RegistrationSuccess />}
                />
                <Route
                  path="/student/biometrics"
                  element={<BiometricSetup />}
                />
                <Route path="/student/exams" element={<ExamList />} />
                <Route path="/student/profile" element={<StudentProfile />} />
              </Route>

              {/* Generic profile route - accessible to all authenticated users */}
              <Route
                element={
                  <AppLayout
                    allowedRoles={["admin", "invigilator", "student"]}
                  />
                }
              >
                <Route path="/profile" element={<Profile />} />
              </Route>

              {/* Verification route - standalone layout */}
              <Route path="/verify" element={<BiometricVerification />} />

              {/* Catch-all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
