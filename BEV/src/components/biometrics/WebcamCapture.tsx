import { useRef, useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Camera, RefreshCw, Check, AlertTriangle, Info } from "lucide-react";

interface WebcamCaptureProps {
  onCapture: (imageData: string) => void;
  width?: number;
  height?: number;
  facingMode?: "user" | "environment";
}

type CameraState =
  | "checking-permissions"
  | "permission-denied"
  | "no-camera"
  | "camera-ready"
  | "camera-active"
  | "captured"
  | "error";

export function WebcamCapture({
  onCapture,
  width = 640,
  height = 480,
  facingMode = "user",
}: WebcamCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraState, setCameraState] = useState<CameraState>(
    "checking-permissions",
  );
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [permissionState, setPermissionState] =
    useState<PermissionState>("prompt");
  const [hasAttemptedAccess, setHasAttemptedAccess] = useState(false);
  // Check camera permissions
  const checkCameraPermissions = useCallback(async () => {
    try {
      // Check if mediaDevices is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraState("no-camera");
        setError(
          "Camera access is not supported in this browser. Please use a modern browser like Chrome, Firefox, or Safari.",
        );
        return;
      }

      // Check camera permission status if available
      if ("permissions" in navigator) {
        try {
          const permission = await navigator.permissions.query({
            name: "camera" as PermissionName,
          });
          setPermissionState(permission.state);

          if (permission.state === "denied") {
            setCameraState("permission-denied");
            return;
          }
        } catch (permError) {
          // Some browsers don't support permissions API for camera
          console.log("Permissions API not available for camera");
        }
      }

      setCameraState("camera-ready");
    } catch (err) {
      console.log("Camera permissions check failed:", err);
      setCameraState("error");
      setError("Unable to check camera permissions.");
    }
  }, []);

  const startCamera = useCallback(async () => {
    try {
      setError(null);
      setCameraState("checking-permissions");

      // Double-check camera availability before requesting access
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraState("no-camera");
        setError("Camera access is not supported in this browser.");
        return;
      }

      // Prevent repeated attempts if permission was already denied
      if (permissionState === "denied" && hasAttemptedAccess) {
        setCameraState("permission-denied");
        return;
      }

      setHasAttemptedAccess(true);

      const constraints: MediaStreamConstraints = {
        video: {
          facingMode,
          width: { ideal: width },
          height: { ideal: height },
        },
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setCameraState("camera-active");
        setPermissionState("granted");
        setHasAttemptedAccess(false); // Reset attempt tracking on success
      }
    } catch (err: any) {
      // Log camera access issues as info instead of error to reduce console noise
      console.log("Camera access issue:", err.name || err.message);

      // Handle different types of camera errors
      if (
        err.name === "NotAllowedError" ||
        err.name === "PermissionDeniedError"
      ) {
        console.log("Camera permission denied by user");
        setCameraState("permission-denied");
        setPermissionState("denied");
        setError(
          "Camera access was denied. Please allow camera access and try again.",
        );
      } else if (
        err.name === "NotFoundError" ||
        err.name === "DevicesNotFoundError"
      ) {
        setCameraState("no-camera");
        setError(
          "No camera device found. Please connect a camera and try again.",
        );
      } else if (
        err.name === "NotReadableError" ||
        err.name === "TrackStartError"
      ) {
        setCameraState("error");
        setError(
          "Camera is already in use by another application. Please close other applications using the camera and try again.",
        );
      } else if (
        err.name === "OverconstrainedError" ||
        err.name === "ConstraintNotSatisfiedError"
      ) {
        setCameraState("error");
        setError(
          "Camera configuration not supported. Trying with default settings...",
        );

        // Retry with minimal constraints
        try {
          const fallbackStream = await navigator.mediaDevices.getUserMedia({
            video: true,
          });
          if (videoRef.current) {
            videoRef.current.srcObject = fallbackStream;
            streamRef.current = fallbackStream;
            setCameraState("camera-active");
            setError(null);
          }
        } catch (fallbackErr) {
          console.log("Camera fallback also failed:", fallbackErr);
          setCameraState("error");
          setError("Unable to access camera with any configuration.");
        }
      } else if (err.name === "NotSupportedError") {
        setCameraState("no-camera");
        setError("Camera access is not supported in this browser or device.");
      } else {
        setCameraState("error");
        setError(`Camera error: ${err.message || "Unknown error occurred"}`);
      }
    }
  }, [facingMode, width, height]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraState("camera-ready");
  }, []);

  const captureImage = useCallback(() => {
    if (
      videoRef.current &&
      canvasRef.current &&
      cameraState === "camera-active"
    ) {
      const canvas = canvasRef.current;
      const video = videoRef.current;

      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Draw video frame to canvas
      const ctx = canvas.getContext("2d");
      if (ctx) {
        // Flip the image horizontally for user-facing camera (mirror effect)
        if (facingMode === "user") {
          ctx.scale(-1, 1);
          ctx.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
        } else {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        }

        // Convert canvas to data URL (base64 image)
        const imageData = canvas.toDataURL("image/jpeg", 0.8);
        setCapturedImage(imageData);
        setCameraState("captured");
        stopCamera();

        // Call the onCapture callback with the image data
        onCapture(imageData);
      }
    }
  }, [onCapture, stopCamera, cameraState, facingMode]);

  const retakePhoto = useCallback(() => {
    setCapturedImage(null);
    setCameraState("camera-ready");
    startCamera();
  }, [startCamera]);

  const requestCameraAccess = useCallback(() => {
    // Reset attempt tracking when user explicitly requests access
    setHasAttemptedAccess(false);
    setPermissionState("prompt");
    startCamera();
  }, [startCamera]);

  // Initialize camera permissions check
  useEffect(() => {
    checkCameraPermissions();
  }, [checkCameraPermissions]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const renderCameraState = () => {
    switch (cameraState) {
      case "checking-permissions":
        return (
          <div className="p-8 text-center">
            <RefreshCw className="mx-auto h-12 w-12 animate-spin text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">
              Checking camera permissions...
            </p>
          </div>
        );

      case "permission-denied":
        return (
          <div className="p-6 text-center">
            <AlertTriangle className="mx-auto h-12 w-12 text-destructive" />
            <h3 className="mt-4 text-lg font-semibold">Camera Access Denied</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Camera access is required for biometric verification.
            </p>
            <Alert className="mt-4 text-left">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>To enable camera access:</strong>
                <ol className="mt-2 list-decimal list-inside space-y-1 text-xs">
                  <li>Click the camera icon in your browser's address bar</li>
                  <li>Select "Allow" for camera access</li>
                  <li>Refresh this page or click the button below</li>
                </ol>
              </AlertDescription>
            </Alert>
            <Button onClick={requestCameraAccess} className="mt-4">
              <Camera className="mr-2 h-4 w-4" />
              Grant Camera Access
            </Button>
          </div>
        );

      case "no-camera":
        return (
          <div className="p-6 text-center">
            <Camera className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No Camera Found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {error || "Please connect a camera device and try again."}
            </p>
            <Button
              onClick={checkCameraPermissions}
              variant="outline"
              className="mt-4"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Check Again
            </Button>
          </div>
        );

      case "camera-ready":
        return (
          <div className="p-6 text-center">
            <Camera className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">Camera Ready</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Click the button below to start the camera.
            </p>
            <Button onClick={startCamera} className="mt-4">
              <Camera className="mr-2 h-4 w-4" />
              Start Camera
            </Button>
          </div>
        );

      case "camera-active":
        return (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 left-0 right-0 flex justify-center">
              <div className="flex space-x-2">
                <Button
                  onClick={stopCamera}
                  variant="outline"
                  className="bg-background/70 backdrop-blur-sm"
                >
                  Stop Camera
                </Button>
                <Button
                  onClick={captureImage}
                  className="bg-background/70 backdrop-blur-sm"
                >
                  <Camera className="mr-2 h-4 w-4" />
                  Capture
                </Button>
              </div>
            </div>
          </>
        );

      case "captured":
        return (
          <div className="relative w-full">
            <img
              src={capturedImage!}
              alt="Captured"
              className="aspect-video w-full object-cover"
            />
            <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
              <Button
                onClick={retakePhoto}
                variant="outline"
                className="bg-background/70 backdrop-blur-sm"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Retake
              </Button>
              <Button className="bg-background/70 backdrop-blur-sm">
                <Check className="mr-2 h-4 w-4" />
                Confirm
              </Button>
            </div>
          </div>
        );

      case "error":
      default:
        return (
          <div className="p-6 text-center">
            <AlertTriangle className="mx-auto h-12 w-12 text-destructive" />
            <h3 className="mt-4 text-lg font-semibold">Camera Error</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {error || "An unexpected error occurred with the camera."}
            </p>
            <div className="mt-4 space-x-2">
              <Button onClick={checkCameraPermissions} variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" />
                Try Again
              </Button>
              <Button onClick={requestCameraAccess}>
                <Camera className="mr-2 h-4 w-4" />
                Restart Camera
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="relative flex aspect-video flex-col items-center justify-center bg-muted">
          {renderCameraState()}
        </div>
        {/* Hidden canvas for capturing images */}
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </CardContent>
    </Card>
  );
}
