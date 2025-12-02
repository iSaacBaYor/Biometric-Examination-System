import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function RegistrationSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const { academicYear, trimester } = location.state || {};

  return (
    <div className="container mx-auto flex h-[calc(100vh-4rem)] max-w-md items-center justify-center p-4">
      <Card className="w-full">
        <CardHeader className="text-center">
          <div className="flex justify-center">
            <div className="rounded-full bg-green-100 p-3">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </div>
          <CardTitle className="mt-4 text-2xl">Success!</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-4 text-xl">
            You have successfully completed your course registration for the{" "}
            {academicYear || "2024/2025 academic year"}
            {trimester ? ` ${trimester}` : " Second Trimester"}
          </p>
          <p className="text-muted-foreground">
            Continue with mandatory biometric verification
          </p>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => navigate("/student/dashboard")}
            className="flex-1 mr-2"
          >
            View
          </Button>
          <Button onClick={() => navigate("/verify")} className="flex-1">
            Continue →
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
