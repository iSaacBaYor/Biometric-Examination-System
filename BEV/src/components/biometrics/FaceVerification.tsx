import { useState } from "react";
import { WebcamCapture } from "./WebcamCapture";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Loader2, CheckCircle2, XCircle, RefreshCw } from "lucide-react";
import { mockVerifyFace } from "@/services/api";

interface FaceVerificationProps {
  onSuccess?: () => void;
  onFailure?: () => void;
  onCancel?: () => void;
  title?: string;
  description?: string;
}

export function FaceVerification({
  onSuccess,
  onFailure,
  onCancel,
  title = "Biometric Verification",
  description = "Please look at the camera and position your face within the frame",
}: FaceVerificationProps) {
  const [status, setStatus] = useState<
    "idle" | "capturing" | "processing" | "success" | "failure"
  >("idle");
  const [progressValue, setProgressValue] = useState(0);
  const [confidence, setConfidence] = useState(0);

  const handleCapture = async (imageData: string) => {
    try {
      setStatus("processing");

      // Start progress animation
      let progress = 0;
      const interval = setInterval(() => {
        progress += 5;
        setProgressValue(Math.min(progress, 95)); // Cap at 95% until complete
        if (progress >= 95) clearInterval(interval);
      }, 100);

      // Call the verification API
      const result = await mockVerifyFace();

      clearInterval(interval);
      setProgressValue(100);

      // Set the confidence level
      setConfidence(result.confidence);

      // Update status based on verification result
      setTimeout(() => {
        if (result.verified) {
          setStatus("success");
          onSuccess?.();
        } else {
          setStatus("failure");
          onFailure?.();
        }
      }, 500); // Short delay for animation
    } catch (error) {
      console.error("Verification error:", error);
      setStatus("failure");
      onFailure?.();
    }
  };

  const handleRetry = () => {
    setStatus("idle");
    setProgressValue(0);
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent>
        {status === "idle" && <WebcamCapture onCapture={handleCapture} />}

        {status === "processing" && (
          <div className="space-y-4 py-8 text-center">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <h3 className="text-lg font-medium">Verifying your identity</h3>
            <Progress value={progressValue} className="w-full" />
            <p className="text-sm text-muted-foreground">
              Please wait while we verify your face...
            </p>
          </div>
        )}

        {status === "success" && (
          <div className="space-y-4 py-8 text-center">
            <CheckCircle2 className="mx-auto h-16 w-16 text-green-500" />
            <h3 className="text-xl font-medium text-green-600">
              Verification Successful
            </h3>
            <p className="text-sm text-muted-foreground">
              Your identity has been verified with{" "}
              {Math.round(confidence * 100)}% confidence.
            </p>
          </div>
        )}

        {status === "failure" && (
          <div className="space-y-4 py-8 text-center">
            <XCircle className="mx-auto h-16 w-16 text-destructive" />
            <h3 className="text-xl font-medium text-destructive">
              Verification Failed
            </h3>
            <p className="text-sm text-muted-foreground">
              We couldn't verify your identity. Please try again in better
              lighting.
            </p>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between">
        {status === "idle" && (
          <Button variant="outline" onClick={onCancel} className="w-full">
            Cancel
          </Button>
        )}

        {(status === "success" || status === "failure") && (
          <>
            <Button
              variant="outline"
              onClick={handleRetry}
              className="flex-1 mr-2"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            <Button
              onClick={status === "success" ? onSuccess : onCancel}
              variant={status === "success" ? "default" : "outline"}
              className="flex-1"
            >
              {status === "success" ? "Continue" : "Cancel"}
            </Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
}
