import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockGetAcademicYears, mockGetTrimesters } from "@/services/api";
import { AcademicYear, Trimester, CourseRegistrationFormData } from "@/types";
import { Loader2 } from "lucide-react";

// Form validation schema
const formSchema = z.object({
  academicYear: z.string({
    required_error: "Please select an academic year",
  }),
  trimester: z.string({
    required_error: "Please select a trimester",
  }),
});

export default function CourseRegistration() {
  const navigate = useNavigate();
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);
  const [trimesters, setTrimesters] = useState<Trimester[]>([]);
  const [filteredTrimesters, setFilteredTrimesters] = useState<Trimester[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CourseRegistrationFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      academicYear: "",
      trimester: "",
    },
  });

  // Watch academic year to filter trimesters
  const selectedAcademicYear = form.watch("academicYear");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [yearsData, trimestersData] = await Promise.all([
          mockGetAcademicYears(),
          mockGetTrimesters(),
        ]);

        setAcademicYears(yearsData);
        setTrimesters(trimestersData);

        // If we have data, pre-select the latest academic year
        if (yearsData.length > 0) {
          const latestYear = yearsData[yearsData.length - 1];
          form.setValue("academicYear", latestYear.id);
        }
      } catch (error) {
        console.error("Error fetching academic data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [form]);

  // Filter trimesters when academic year changes
  useEffect(() => {
    if (selectedAcademicYear && trimesters.length > 0) {
      const filtered = trimesters.filter(
        (trimester) => trimester.academicYearId === selectedAcademicYear,
      );
      setFilteredTrimesters(filtered);

      // Clear selected trimester if it's not in the filtered list
      const currentTrimester = form.getValues("trimester");
      if (
        currentTrimester &&
        !filtered.some((t) => t.id === currentTrimester)
      ) {
        form.setValue("trimester", "");
      }
    } else {
      setFilteredTrimesters([]);
    }
  }, [selectedAcademicYear, trimesters, form]);

  async function onSubmit(values: CourseRegistrationFormData) {
    setIsSubmitting(true);

    try {
      // In a real app, we would call an API to register the student
      console.log("Registration values:", values);

      // Simulate API call with a delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Navigate to success page
      navigate("/student/registration-success", {
        state: {
          academicYear: academicYears.find((y) => y.id === values.academicYear)
            ?.name,
          trimester: filteredTrimesters.find((t) => t.id === values.trimester)
            ?.name,
        },
      });
    } catch (error) {
      console.error("Registration error:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl p-4">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Course Registration</CardTitle>
          <CardDescription>
            Select an academic year and trimester to register for courses
          </CardDescription>
        </CardHeader>

        <CardContent>
          {isLoading ? (
            <div className="flex h-48 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-2 text-muted-foreground">
                Loading academic data...
              </span>
            </div>
          ) : (
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="academicYear"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Academic Year</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select Academic year" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {academicYears.map((year) => (
                            <SelectItem key={year.id} value={year.id}>
                              {year.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {filteredTrimesters.length === 0 &&
                        selectedAcademicYear && (
                          <p className="text-sm text-muted-foreground mt-2">
                            No trimesters available for the selected academic
                            year.
                          </p>
                        )}
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="trimester"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Trimester</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={!selectedAcademicYear || isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select Trimester" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {filteredTrimesters.map((trimester) => (
                            <SelectItem key={trimester.id} value={trimester.id}>
                              {trimester.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>
          )}
        </CardContent>

        <CardFooter className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => navigate("/student/dashboard")}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={form.handleSubmit(onSubmit)}
            disabled={isLoading || isSubmitting || !form.formState.isValid}
          >
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isSubmitting ? "Registering..." : "Register"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
