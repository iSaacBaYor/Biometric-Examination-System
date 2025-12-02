import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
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
import { FaceVerification } from "@/components/biometrics/FaceVerification";
import { toast } from "sonner";
import { Search, UserCheck } from "lucide-react";

// Form validation schema
const searchSchema = z.object({
  studentId: z.string().min(3, {
    message: "Student ID must be at least 3 characters",
  }),
  examId: z.string().optional(),
});

export default function VerifyStudent() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"search" | "verify" | "complete">("search");
  const [studentData, setStudentData] = useState<{
    name: string;
    id: string;
  } | null>(null);

  const form = useForm<z.infer<typeof searchSchema>>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      studentId: "",
      examId: "",
    },
  });

  async function onSearch(values: z.infer<typeof searchSchema>) {
    // Simulate API call to find student
    setTimeout(() => {
      // Mock student data
      const foundStudent = {
        id: values.studentId,
        name: "John Student",
      };

      setStudentData(foundStudent);
      setStep("verify");
    }, 1000);
  }

  const handleVerificationSuccess = () => {
    setStep("complete");
    toast.success("Student verified successfully", {
      description: "Biometric verification completed with high confidence",
    });
  };

  const handleVerificationFailure = () => {
    toast.error("Verification failed", {
      description: "The student's face did not match the enrolled biometric",
    });
  };

  const handleReset = () => {
    form.reset();
    setStudentData(null);
    setStep("search");
  };

  return (
    <div className="container mx-auto max-w-3xl p-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Verify Student</CardTitle>
          <CardDescription>
            Verify student identity using biometric authentication
          </CardDescription>
        </CardHeader>

        <CardContent>
          {step === "search" && (
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSearch)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="studentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Student ID</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-2">
                          <Input placeholder="Enter student ID" {...field} />
                          <Button type="submit" size="icon">
                            <Search className="h-4 w-4" />
                            <span className="sr-only">Search</span>
                          </Button>
                        </div>
                      </FormControl>
                      <FormDescription>
                        Enter the student ID number to begin verification
                        process
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="examId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Examination</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select examination" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="exam1">
                            Introduction to Computer Science (CS101)
                          </SelectItem>
                          <SelectItem value="exam2">
                            Data Structures and Algorithms (CS201)
                          </SelectItem>
                          <SelectItem value="exam3">
                            Web Development Fundamentals (CS302)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Select the examination the student is attending
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>
          )}

          {step === "verify" && studentData && (
            <div className="space-y-6">
              <div className="rounded-md border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium">{studentData.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      ID: {studentData.id}
                    </p>
                  </div>
                  <Button variant="outline" onClick={handleReset}>
                    Change Student
                  </Button>
                </div>
              </div>

              <FaceVerification
                onSuccess={handleVerificationSuccess}
                onFailure={handleVerificationFailure}
                onCancel={handleReset}
                title="Student Verification"
                description="Please ask the student to look at the camera for identity verification"
              />
            </div>
          )}

          {step === "complete" && studentData && (
            <div className="space-y-6 py-6 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
                <UserCheck className="h-12 w-12 text-green-600" />
              </div>

              <div>
                <h3 className="text-xl font-medium">Verification Complete</h3>
                <p className="mt-2 text-muted-foreground">
                  {studentData.name} (ID: {studentData.id}) has been
                  successfully verified
                </p>
              </div>

              <div className="mt-6 flex justify-center space-x-4">
                <Button variant="outline" onClick={handleReset}>
                  Verify Another Student
                </Button>
                <Button onClick={() => navigate("/invigilator/dashboard")}>
                  Return to Dashboard
                </Button>
              </div>
            </div>
          )}
        </CardContent>

        {step === "search" && (
          <CardFooter className="border-t p-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/invigilator/dashboard")}
              className="w-full"
            >
              Cancel
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
