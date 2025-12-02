import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaceVerification } from "@/components/biometrics/FaceVerification";
import { FingerprintVerification } from "@/components/biometrics/FingerprintVerification";
import {
  BiometricSelector,
  BiometricMethod,
} from "@/components/biometrics/BiometricSelector";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function BiometricVerification() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const examId = searchParams.get("examId");
  const [verificationComplete, setVerificationComplete] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<BiometricMethod | null>(
    null,
  );
  const [showSelector, setShowSelector] = useState(true);

  const handleVerificationSuccess = () => {
    setVerificationComplete(true);
    toast.success("Verification successful", {
      description: "You have been verified for this examination.",
    });
  };

  const handleVerificationFailure = () => {
    toast.error("Verification failed", {
      description: "Please try again or contact an invigilator for assistance.",
    });
  };

  const handleMethodSelect = (method: BiometricMethod) => {
    setSelectedMethod(method);
    setShowSelector(false);
  };

  const handleBackToSelector = () => {
    setSelectedMethod(null);
    setShowSelector(true);
  };

  const handleCancel = () => {
    if (!showSelector && selectedMethod) {
      handleBackToSelector();
    } else {
      navigate(-1);
    }
  };

  const handleContinue = () => {
    // In a real app, we would store the verification result
    // and redirect to the appropriate page
    navigate("/student/dashboard");
  };

  return (
    <div className="flex min-h-screen flex-col bg-muted/20">
      <Header
        title="Biometric Verification"
        showBackButton
        backTo="/student/dashboard"
      />

      <main className="flex flex-1 flex-col items-center justify-center p-4">
        {verificationComplete ? (
          <div className="w-full max-w-md space-y-6 rounded-lg bg-card p-6 text-center shadow-lg">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-bold">You are verified</h2>
            <p className="text-muted-foreground">
              Your identity has been successfully verified for this examination
              using {selectedMethod} verification.
            </p>

            <div className="flex justify-center space-x-4">
              <Button
                variant="outline"
                onClick={() => window.print()}
                className="flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2z"
                  />
                </svg>
                Print
              </Button>

              <Button
                onClick={handleContinue}
                className="flex items-center gap-2"
              >
                Back to home
              </Button>
            </div>
          </div>
        ) : showSelector ? (
          <BiometricSelector
            onSelect={handleMethodSelect}
            onCancel={() => navigate(-1)}
            title="Choose Verification Method"
            description={
              examId
                ? "Select how you want to verify your identity for this examination"
                : "Select your preferred biometric verification method"
            }
          />
        ) : selectedMethod === "face" ? (
          <FaceVerification
            onSuccess={handleVerificationSuccess}
            onFailure={handleVerificationFailure}
            onCancel={handleCancel}
            title="Face Verification"
            description={
              examId
                ? "Please look at the camera to verify your identity for the examination"
                : "Please look at the camera to verify your identity"
            }
          />
        ) : selectedMethod === "fingerprint" ? (
          <FingerprintVerification
            onSuccess={handleVerificationSuccess}
            onFailure={handleVerificationFailure}
            onCancel={handleCancel}
            title="Fingerprint Verification"
            description={
              examId
                ? "Please scan your fingerprint to verify your identity for the examination"
                : "Please scan your fingerprint to verify your identity"
            }
          />
        ) : null}
      </main>
    </div>
  );
}
