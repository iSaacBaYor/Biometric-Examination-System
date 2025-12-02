import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { WebcamCapture } from "@/components/biometrics/WebcamCapture";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Camera, CheckCircle, Fingerprint, Info } from "lucide-react";
import { toast } from "sonner";

export default function BiometricSetup() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("instructions");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [enrollmentComplete, setEnrollmentComplete] = useState(false);

  const handleCapture = (imageData: string) => {
    setCapturedImage(imageData);
  };

  const handleEnroll = async () => {
    if (!capturedImage) {
      toast.error("Please capture your face image first");
      return;
    }

    // Simulate API call with a delay
    toast.promise(
      new Promise<void>((resolve) => {
        setTimeout(() => {
          setEnrollmentComplete(true);
          resolve();
        }, 2000);
      }),
      {
        loading: "Processing your biometrics...",
        success: "Biometric enrollment successful!",
        error: "Failed to process biometrics. Please try again.",
      },
    );
  };

  const handleContinue = () => {
    navigate("/student/dashboard");
  };

  return (
    <div className="container mx-auto max-w-3xl p-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Fingerprint className="h-6 w-6 text-primary" />
            Biometric Setup
          </CardTitle>
          <CardDescription>
            Register your face for secure examination verification
          </CardDescription>
        </CardHeader>
        <CardContent>
          {enrollmentComplete ? (
            <div className="space-y-6 py-8 text-center">
              <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
              <h3 className="text-xl font-medium">
                Biometric Enrollment Complete
              </h3>
              <p className="mx-auto max-w-md text-muted-foreground">
                Your face biometrics have been successfully registered in our
                system. You are now ready to use biometric verification for your
                exams.
              </p>
              <Button className="mt-4" onClick={handleContinue}>
                Return to Dashboard
              </Button>
            </div>
          ) : (
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="instructions">Instructions</TabsTrigger>
                <TabsTrigger value="capture">Capture</TabsTrigger>
                <TabsTrigger value="confirm" disabled={!capturedImage}>
                  Confirm
                </TabsTrigger>
              </TabsList>

              <TabsContent value="instructions" className="space-y-4 pt-4">
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>Important Instructions</AlertTitle>
                  <AlertDescription>
                    Please read the following instructions carefully before
                    proceeding with biometric enrollment.
                  </AlertDescription>
                </Alert>

                <div className="rounded-lg border p-4">
                  <h3 className="mb-4 text-lg font-medium">
                    Face Biometric Registration Instructions
                  </h3>
                  <ul className="space-y-3 pl-5 text-sm text-muted-foreground">
                    <li className="list-disc">
                      Ensure you are in a well-lit environment with even
                      lighting on your face.
                    </li>
                    <li className="list-disc">
                      Remove any accessories that may cover your face
                      (sunglasses, hats, etc.).
                    </li>
                    <li className="list-disc">
                      Look directly at the camera with a neutral expression.
                    </li>
                    <li className="list-disc">
                      Keep your head centered in the frame and maintain a
                      neutral position.
                    </li>
                    <li className="list-disc">
                      Your biometric data will be securely stored and used only
                      for exam verification purposes.
                    </li>
                  </ul>
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => setActiveTab("capture")}>
                    Continue
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="capture" className="space-y-4 pt-4">
                <div className="rounded-lg border p-4">
                  <h3 className="mb-4 text-lg font-medium">Face Capture</h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Please position your face within the frame and ensure good
                    lighting conditions.
                  </p>

                  <WebcamCapture onCapture={handleCapture} />
                </div>

                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setActiveTab("instructions")}
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setActiveTab("confirm")}
                    disabled={!capturedImage}
                  >
                    {capturedImage ? "Continue" : "Please Capture Image"}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="confirm" className="space-y-4 pt-4">
                <div className="rounded-lg border p-4">
                  <h3 className="mb-4 text-lg font-medium">
                    Confirm Biometric Enrollment
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Review your captured image and confirm to complete the
                    enrollment process.
                  </p>

                  <div className="aspect-video overflow-hidden rounded-md border">
                    {capturedImage && (
                      <img
                        src={capturedImage}
                        alt="Captured"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  <div className="mt-4 rounded-md bg-primary/10 p-3 text-sm">
                    <p className="flex items-center font-medium text-primary">
                      <Info className="mr-2 h-4 w-4" />
                      Confirmation
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      By clicking "Complete Enrollment", you agree to the
                      storage and use of your biometric data for examination
                      verification purposes in accordance with our privacy
                      policy.
                    </p>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setActiveTab("capture")}
                  >
                    Back
                  </Button>
                  <Button onClick={handleEnroll}>Complete Enrollment</Button>
                </div>
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
        {!enrollmentComplete && (
          <CardFooter className="justify-between border-t p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Camera className="h-4 w-4" />
              <span>Your biometric data is securely encrypted</span>
            </div>
            <Button
              variant="ghost"
              onClick={() => navigate("/student/dashboard")}
            >
              Cancel
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
