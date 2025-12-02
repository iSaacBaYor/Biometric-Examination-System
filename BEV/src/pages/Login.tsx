import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Fingerprint,
  Loader2,
  AlertCircle,
  CheckCircle,
  Wifi,
  WifiOff,
} from "lucide-react";
import { loginUser, loginUserWithStudentId } from "@/services/api";
import { setAuth } from "@/lib/auth";
import { UserRole } from "@/types";

// Form validation schema with conditional validation
const formSchema = z
  .object({
    identifier: z.string().min(1, { message: "This field is required" }),
    password: z.string().min(1, {
      message: "Password is required",
    }),
    role: z.enum(["admin", "invigilator", "student"] as const),
  })
  .superRefine((data, ctx) => {
    // For admin and invigilator, validate as email
    if (data.role !== "student") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.identifier)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter a valid email address",
          path: ["identifier"],
        });
      }
    }
    // For students, we accept any string as student ID
  });

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUsingMockApi, setIsUsingMockApi] = useState(false);

  // Get return URL from location state or default to dashboard
  const from = (location.state as any)?.from?.pathname || "/";

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      identifier: "",
      password: "",
      role: "student",
    },
  });

  // Watch role changes to update placeholder and validation
  const selectedRole = form.watch("role");

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setIsUsingMockApi(false);

    try {
      console.log("Attempting login with:", {
        identifier: values.identifier,
        role: values.role,
        isStudentId: values.role === "student",
      });

      // For students, use student ID login; for others, use email login
      const response =
        values.role === "student"
          ? await loginUserWithStudentId(values.identifier, values.password)
          : await loginUser(values.identifier, values.password);

      console.log("Login successful:", response);

      // Check if we're using mock data (mock token indicates fallback mode)
      if (response.token === "mock-jwt-token") {
        setIsUsingMockApi(true);
      }

      // Store the authentication data
      setAuth(response.token, response.user);

      // Small delay to show the mock API message if applicable
      if (response.token === "mock-jwt-token") {
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }

      // Redirect based on user role
      const dashboardRoutes: Record<UserRole, string> = {
        admin: "/admin/dashboard",
        invigilator: "/invigilator/dashboard",
        student: "/student/dashboard",
      };

      console.log("🔀 Login redirect logic:", {
        userRole: response.user.role,
        userEmail: response.user.email,
        availableRoutes: dashboardRoutes,
        selectedRoute: dashboardRoutes[response.user.role],
        fallbackRoute: from,
      });

      const redirectTo = dashboardRoutes[response.user.role] || from;
      console.log("🚀 Redirecting to:", redirectTo);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      console.error("Login error:", err);

      let errorMessage = "Login failed. Please try again.";

      if (err instanceof Error) {
        // Handle specific error types
        if (err.message.includes("Failed to fetch")) {
          errorMessage = "Connection error. Using demo mode authentication.";
        } else if (err.message.includes("Invalid email or password")) {
          errorMessage =
            "Invalid email or password. Please check your credentials.";
        } else if (err.message.includes("Network")) {
          errorMessage = "Network error. Please check your connection.";
        } else {
          errorMessage = err.message;
        }
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }

  // Helper function to fill in demo credentials
  const fillDemoCredentials = (role: UserRole) => {
    if (role === "student") {
      form.setValue("identifier", "UG1234567");
    } else {
      form.setValue("identifier", `${role}@university.edu`);
    }
    form.setValue("password", "password");
    form.setValue("role", role);
    setError(null); // Clear any existing errors
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center">
            <Fingerprint className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">BEVS Login</CardTitle>
          <CardDescription>
            Biometric Examination Verification System
          </CardDescription>

          {/* API Status Indicator */}
          <div className="mt-6 space-y-4 text-center">
            <Link
              to="/forgot-password"
              className="text-sm text-primary hover:underline"
            >
              Forgot your password?
            </Link>
            <div className="border-t pt-4 space-y-2">
              <p className="text-sm text-muted-foreground mb-2">
                Don't have an account?
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/student-register">Student Signup</Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/register">Staff Signup</Link>
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {isUsingMockApi && (
            <Alert>
              <Wifi className="h-4 w-4" />
              <AlertDescription>
                Using demo mode with mock data. Backend API not available.
              </AlertDescription>
            </Alert>
          )}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="identifier"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {selectedRole === "student" ? "Student ID" : "Email"}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={
                          selectedRole === "student"
                            ? "Enter your Student ID (e.g., ST-2024001)"
                            : "your.email@university.edu"
                        }
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Login as</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isLoading}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="invigilator">Invigilator</SelectItem>
                        <SelectItem value="admin">Administrator</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading
                  ? isUsingMockApi
                    ? "Connecting to demo..."
                    : "Logging in..."
                  : "Login"}
              </Button>
            </form>
          </Form>

          {/* Demo credentials section */}
          <div className="space-y-3">
            <div className="text-center text-sm text-muted-foreground">
              <p className="font-medium">Quick Login (Demo Accounts):</p>
            </div>
            <div className="grid gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fillDemoCredentials("admin")}
                disabled={isLoading}
                className="text-xs justify-start"
              >
                👨‍💼 Admin: admin@university.edu
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fillDemoCredentials("invigilator")}
                disabled={isLoading}
                className="text-xs justify-start"
              >
                👨‍🏫 Invigilator: invigilator@university.edu
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fillDemoCredentials("student")}
                disabled={isLoading}
                className="text-xs justify-start"
              >
                🎓 Student: UG1234567
              </Button>
            </div>
            <p className="text-center text-xs text-muted-foreground">
              All accounts use password:{" "}
              <span className="font-mono font-medium">password</span>
            </p>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-center text-xs text-muted-foreground">
            <p>
              © {new Date().getFullYear()} BEVS - Secure Biometric Verification
            </p>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
