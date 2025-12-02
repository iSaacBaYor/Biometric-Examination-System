import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { registerUser } from "@/services/api";
import {
  Shield,
  Mail,
  Lock,
  User,
  Phone,
  MapPin,
  BookOpen,
  Building2,
} from "lucide-react";

const baseSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  phone: z.string().optional(),
  address: z.string().optional(),
});

const invigilatorSchema = baseSchema
  .extend({
    role: z.literal("invigilator"),
    employee_id: z.string().min(3, "Employee ID is required"),
    department: z.string().min(2, "Department is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

const adminSchema = baseSchema
  .extend({
    role: z.literal("admin"),
    employee_id: z.string().min(3, "Employee ID is required"),
    department: z.string().min(2, "Department is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type InvigilatorFormData = z.infer<typeof invigilatorSchema>;
type AdminFormData = z.infer<typeof adminSchema>;

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [activeTab, setActiveTab] = useState("invigilator");

  const invigilatorForm = useForm<InvigilatorFormData>({
    resolver: zodResolver(invigilatorSchema),
    defaultValues: {
      role: "invigilator",
    },
  });

  const adminForm = useForm<AdminFormData>({
    resolver: zodResolver(adminSchema),
    defaultValues: {
      role: "admin",
    },
  });

  const handleSubmit = async (data: InvigilatorFormData | AdminFormData) => {
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const { confirmPassword, ...userData } = data;

      console.log("🚀 Staff registration attempt:", {
        email: userData.email,
        role: userData.role,
        name: userData.name,
        employee_id: userData.employee_id,
        department: userData.department,
      });

      const response = await registerUser(userData, data.password);

      console.log("✅ Staff registration response:", {
        userRole: response.user.role,
        userEmail: response.user.email,
      });

      setSuccess(
        `${data.role.charAt(0).toUpperCase() + data.role.slice(1)} registration successful! You can now login with your credentials.`,
      );

      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err: any) {
      console.error("❌ Staff registration error:", err);
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const CommonFields = ({
    form,
    userType,
  }: {
    form: any;
    userType: string;
  }) => (
    <>
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <div className="relative">
          <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="name"
            placeholder="Enter your full name"
            className="pl-10"
            {...form.register("name")}
          />
        </div>
        {form.formState.errors.name && (
          <p className="text-sm text-destructive">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="pl-10"
            {...form.register("email")}
          />
        </div>
        {form.formState.errors.email && (
          <p className="text-sm text-destructive">
            {form.formState.errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="password"
            type="password"
            placeholder="Enter your password"
            className="pl-10"
            {...form.register("password")}
          />
        </div>
        {form.formState.errors.password && (
          <p className="text-sm text-destructive">
            {form.formState.errors.password.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            className="pl-10"
            {...form.register("confirmPassword")}
          />
        </div>
        {form.formState.errors.confirmPassword && (
          <p className="text-sm text-destructive">
            {form.formState.errors.confirmPassword.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number (Optional)</Label>
        <div className="relative">
          <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="phone"
            type="tel"
            placeholder="Enter your phone number"
            className="pl-10"
            {...form.register("phone")}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address (Optional)</Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Textarea
            id="address"
            placeholder="Enter your address"
            className="pl-10 pt-10"
            {...form.register("address")}
          />
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">
            Staff Registration
          </CardTitle>
          <CardDescription>
            Create an account for BEVS administrators and invigilators
          </CardDescription>
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm text-amber-800">
              <strong>Restricted Access:</strong> This registration is for staff
              members only. Students should use the{" "}
              <Link to="/student-register" className="underline font-medium">
                student registration
              </Link>{" "}
              page.
            </p>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="invigilator">Invigilator</TabsTrigger>
              <TabsTrigger value="admin">Admin</TabsTrigger>
            </TabsList>

            {error && (
              <Alert className="mt-4 border-destructive">
                <AlertDescription className="text-destructive">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="mt-4 border-green-500">
                <AlertDescription className="text-green-700">
                  {success}
                </AlertDescription>
              </Alert>
            )}

            <TabsContent value="invigilator" className="space-y-4">
              <form
                onSubmit={invigilatorForm.handleSubmit((data) => {
                  console.log("📝 Invigilator form submission:", data);
                  return handleSubmit(data);
                })}
                className="space-y-4"
              >
                <CommonFields form={invigilatorForm} userType="invigilator" />

                <div className="space-y-2">
                  <Label htmlFor="employee_id">Employee ID</Label>
                  <Input
                    id="employee_id"
                    placeholder="e.g., EMP-2024001"
                    {...invigilatorForm.register("employee_id")}
                  />
                  {invigilatorForm.formState.errors.employee_id && (
                    <p className="text-sm text-destructive">
                      {invigilatorForm.formState.errors.employee_id.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="department"
                      placeholder="e.g., Computer Science Department"
                      className="pl-10"
                      {...invigilatorForm.register("department")}
                    />
                  </div>
                  {invigilatorForm.formState.errors.department && (
                    <p className="text-sm text-destructive">
                      {invigilatorForm.formState.errors.department.message}
                    </p>
                  )}
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading
                    ? "Creating Account..."
                    : "Create Invigilator Account"}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="admin" className="space-y-4">
              <form
                onSubmit={adminForm.handleSubmit((data) => {
                  console.log("📝 Admin form submission:", data);
                  return handleSubmit(data);
                })}
                className="space-y-4"
              >
                <CommonFields form={adminForm} userType="admin" />

                <div className="space-y-2">
                  <Label htmlFor="employee_id">Employee ID</Label>
                  <Input
                    id="employee_id"
                    placeholder="e.g., ADM-2024001"
                    {...adminForm.register("employee_id")}
                  />
                  {adminForm.formState.errors.employee_id && (
                    <p className="text-sm text-destructive">
                      {adminForm.formState.errors.employee_id.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="department"
                      placeholder="e.g., Administration"
                      className="pl-10"
                      {...adminForm.register("department")}
                    />
                  </div>
                  {adminForm.formState.errors.department && (
                    <p className="text-sm text-destructive">
                      {adminForm.formState.errors.department.message}
                    </p>
                  )}
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Creating Account..." : "Create Admin Account"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-primary hover:underline"
              >
                Sign in here
              </Link>
            </p>
            <p className="text-xs text-muted-foreground">
              Are you a student?{" "}
              <Link
                to="/student-register"
                className="font-medium text-blue-600 hover:underline"
              >
                Use student registration
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
