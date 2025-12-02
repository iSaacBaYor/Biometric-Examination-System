import { useState, useCallback } from "react";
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
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Loader2,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Fingerprint,
  Shield,
  AlertTriangle,
  Info,
} from "lucide-react";
import { mockVerifyFingerprint } from "@/services/api";

interface FingerprintVerificationProps {
  onSuccess?: () => void;
  onFailure?: () => void;
  onCancel?: () => void;
  title?: string;
  description?: string;
}

type VerificationState =
  | "idle"
  | "checking-support"
  | "prompting"
  | "capturing"
  | "processing"
  | "success"
  | "failure"
  | "not-supported";

export function FingerprintVerification({
  onSuccess,
  onFailure,
  onCancel,
  title = "Fingerprint Verification",
  description = "Please scan your fingerprint to verify your identity",
}: FingerprintVerificationProps) {
  const [state, setState] = useState<VerificationState>("idle");
  const [progressValue, setProgressValue] = useState(0);
  const [confidence, setConfidence] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [supportInfo, setSupportInfo] = useState<{
    webauthn: boolean;
    platform: boolean;
  }>({ webauthn: false, platform: false });

  const checkWebAuthnSupport = useCallback(async () => {
    setState("checking-support");

    try {
      // Check if WebAuthn is supported
      const webauthnSupported = !!(
        window.PublicKeyCredential &&
        navigator.credentials &&
        navigator.credentials.create
      );

      // Check if platform authenticator is available
      let platformSupported = false;
      if (webauthnSupported) {
        try {
          platformSupported =
            await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        } catch (err) {
          console.log("Platform authenticator check failed:", err);
        }
      }

      setSupportInfo({
        webauthn: webauthnSupported,
        platform: platformSupported,
      });

      if (!webauthnSupported) {
        setState("not-supported");
        setError(
          "Fingerprint authentication is not supported on this device or browser.",
        );
        return false;
      }

      setState("idle");
      return true;
    } catch (err) {
      console.error("WebAuthn support check failed:", err);
      setState("not-supported");
      setError("Unable to check fingerprint authentication support.");
      return false;
    }
  }, []);

  const startFingerprintCapture = useCallback(async () => {
    setError(null);
    setState("prompting");

    try {
      // Create credential request options
      const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions =
        {
          challenge: new Uint8Array(32).map(() =>
            Math.floor(Math.random() * 256),
          ),
          rp: {
            name: "SDD UBIDS Biometric Verification System",
            id: window.location.hostname,
          },
          user: {
            id: new Uint8Array(16).map(() => Math.floor(Math.random() * 256)),
            name: "verification@system.edu",
            displayName: "Verification User",
          },
          pubKeyCredParams: [
            {
              alg: -7, // ES256
              type: "public-key",
            },
            {
              alg: -257, // RS256
              type: "public-key",
            },
          ],
          authenticatorSelection: {
            authenticatorAttachment: "platform",
            userVerification: "required",
            requireResidentKey: false,
          },
          timeout: 60000,
          attestation: "none",
        };

      setState("capturing");

      // Request fingerprint verification
      const credential = await navigator.credentials.create({
        publicKey: publicKeyCredentialCreationOptions,
      });

      if (credential) {
        setState("processing");
        await processFingerprintData(credential);
      } else {
        throw new Error("No credential received");
      }
    } catch (err: any) {
      console.error("Fingerprint capture failed:", err);

      if (err.name === "NotAllowedError") {
        setError(
          "Fingerprint access was denied. Please try again and allow access.",
        );
      } else if (err.name === "NotSupportedError") {
        setError("Fingerprint authentication is not supported on this device.");
      } else if (err.name === "SecurityError") {
        setError(
          "Security error occurred. Please ensure you're on a secure connection.",
        );
      } else if (err.name === "AbortError") {
        setError("Fingerprint verification was cancelled.");
      } else if (err.name === "TimeoutError") {
        setError("Fingerprint verification timed out. Please try again.");
      } else {
        setError(
          `Fingerprint verification failed: ${err.message || "Unknown error"}`,
        );
      }

      setState("failure");
      onFailure?.();
    }
  }, [onFailure]);

  const processFingerprintData = async (credential: Credential) => {
    try {
      // Start progress animation
      let progress = 0;
      const interval = setInterval(() => {
        progress += 5;
        setProgressValue(Math.min(progress, 95));
        if (progress >= 95) clearInterval(interval);
      }, 100);

      // Call the verification API (mock for now)
      const result = await mockVerifyFingerprint();

      clearInterval(interval);
      setProgressValue(100);

      setConfidence(result.confidence);

      setTimeout(() => {
        if (result.verified) {
          setState("success");
          onSuccess?.();
        } else {
          setState("failure");
          setError("Fingerprint verification failed. Please try again.");
          onFailure?.();
        }
      }, 500);
    } catch (err) {
      console.error("Fingerprint processing failed:", err);
      setState("failure");
      setError("Failed to process fingerprint data.");
      onFailure?.();
    }
  };

  const handleRetry = () => {
    setState("idle");
    setProgressValue(0);
    setError(null);
  };

  const handleStart = async () => {
    const supported = await checkWebAuthnSupport();
    if (supported) {
      startFingerprintCapture();
    }
  };

  const renderContent = () => {
    switch (state) {
      case "checking-support":
        return (
          <div className="space-y-4 py-8 text-center">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <h3 className="text-lg font-medium">
              Checking device compatibility
            </h3>
            <p className="text-sm text-muted-foreground">
              Verifying fingerprint authentication support...
            </p>
          </div>
        );

      case "not-supported":
        return (
          <div className="space-y-4 py-6 text-center">
            <Shield className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="text-lg font-semibold">Fingerprint Not Supported</h3>
            <p className="text-sm text-muted-foreground">
              {error ||
                "This device does not support fingerprint authentication."}
            </p>
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Alternative options:</strong>
                <ul className="mt-2 list-disc list-inside space-y-1 text-xs">
                  <li>Use face verification instead</li>
                  <li>Try on a device with fingerprint support</li>
                  <li>Use a modern browser (Chrome, Firefox, Safari)</li>
                </ul>
              </AlertDescription>
            </Alert>
          </div>
        );

      case "idle":
        return (
          <div className="space-y-4 py-6 text-center">
            <Fingerprint className="mx-auto h-16 w-16 text-primary" />
            <h3 className="text-lg font-semibold">
              Ready for Fingerprint Verification
            </h3>
            <p className="text-sm text-muted-foreground">
              Click the button below to start fingerprint scanning.
            </p>
            {supportInfo.webauthn && (
              <div className="flex items-center justify-center space-x-2 text-sm text-green-600">
                <Shield className="h-4 w-4" />
                <span>Secure authentication supported</span>
              </div>
            )}
          </div>
        );

      case "prompting":
        return (
          <div className="space-y-4 py-8 text-center">
            <div className="relative">
              <Fingerprint className="mx-auto h-16 w-16 text-primary animate-pulse" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-20 w-20 border-2 border-primary rounded-full animate-ping opacity-30"></div>
              </div>
            </div>
            <h3 className="text-lg font-medium">
              Touch your fingerprint sensor
            </h3>
            <p className="text-sm text-muted-foreground">
              Follow your device's prompts to scan your fingerprint
            </p>
          </div>
        );

      case "capturing":
        return (
          <div className="space-y-4 py-8 text-center">
            <div className="relative">
              <Fingerprint className="mx-auto h-16 w-16 text-blue-500" />
              <Loader2 className="absolute -top-1 -right-1 h-6 w-6 animate-spin text-blue-500" />
            </div>
            <h3 className="text-lg font-medium">Capturing fingerprint</h3>
            <p className="text-sm text-muted-foreground">
              Keep your finger on the sensor...
            </p>
          </div>
        );

      case "processing":
        return (
          <div className="space-y-4 py-8 text-center">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <h3 className="text-lg font-medium">Verifying your fingerprint</h3>
            <Progress value={progressValue} className="w-full" />
            <p className="text-sm text-muted-foreground">
              Please wait while we verify your fingerprint...
            </p>
          </div>
        );

      case "success":
        return (
          <div className="space-y-4 py-8 text-center">
            <CheckCircle2 className="mx-auto h-16 w-16 text-green-500" />
            <h3 className="text-xl font-medium text-green-600">
              Verification Successful
            </h3>
            <p className="text-sm text-muted-foreground">
              Your fingerprint has been verified with{" "}
              {Math.round(confidence * 100)}% confidence.
            </p>
          </div>
        );

      case "failure":
        return (
          <div className="space-y-4 py-8 text-center">
            <XCircle className="mx-auto h-16 w-16 text-destructive" />
            <h3 className="text-xl font-medium text-destructive">
              Verification Failed
            </h3>
            <p className="text-sm text-muted-foreground">
              {error ||
                "We couldn't verify your fingerprint. Please try again."}
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  const renderFooter = () => {
    switch (state) {
      case "idle":
        return (
          <div className="flex space-x-2">
            <Button variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleStart} className="flex-1">
              <Fingerprint className="mr-2 h-4 w-4" />
              Start Verification
            </Button>
          </div>
        );

      case "not-supported":
        return (
          <Button variant="outline" onClick={onCancel} className="w-full">
            Go Back
          </Button>
        );

      case "prompting":
      case "capturing":
      case "processing":
        return (
          <Button variant="outline" onClick={onCancel} className="w-full">
            Cancel
          </Button>
        );

      case "success":
      case "failure":
        return (
          <div className="flex space-x-2">
            <Button variant="outline" onClick={handleRetry} className="flex-1">
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            <Button
              onClick={state === "success" ? onSuccess : onCancel}
              variant={state === "success" ? "default" : "outline"}
              className="flex-1"
            >
              {state === "success" ? "Continue" : "Cancel"}
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent>{renderContent()}</CardContent>

      <CardFooter>{renderFooter()}</CardFooter>
    </Card>
  );
}
