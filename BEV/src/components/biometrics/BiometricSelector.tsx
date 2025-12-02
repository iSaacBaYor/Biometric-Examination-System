import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Camera, Fingerprint, ArrowLeft, Shield, Zap, Eye } from "lucide-react";

export type BiometricMethod = "face" | "fingerprint";

interface BiometricSelectorProps {
  onSelect: (method: BiometricMethod) => void;
  onCancel?: () => void;
  title?: string;
  description?: string;
}

export function BiometricSelector({
  onSelect,
  onCancel,
  title = "Choose Verification Method",
  description = "Select your preferred biometric verification method",
}: BiometricSelectorProps) {
  const [selectedMethod, setSelectedMethod] = useState<BiometricMethod | null>(
    null,
  );

  const methods = [
    {
      id: "face" as BiometricMethod,
      name: "Face Recognition",
      description: "Verify using your camera and face recognition",
      icon: Camera,
      features: [
        "Quick setup",
        "Works on any device with camera",
        "No additional hardware needed",
      ],
      recommended: true,
    },
    {
      id: "fingerprint" as BiometricMethod,
      name: "Fingerprint Scan",
      description: "Verify using your device's fingerprint sensor",
      icon: Fingerprint,
      features: ["Highly secure", "Fast verification", "Works offline"],
      recommended: false,
    },
  ];

  const handleSelect = (method: BiometricMethod) => {
    setSelectedMethod(method);
    // Small delay for visual feedback
    setTimeout(() => {
      onSelect(method);
    }, 200);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center space-x-2">
          <Shield className="h-6 w-6 text-primary" />
          <span>{title}</span>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          {methods.map((method) => (
            <div
              key={method.id}
              className={`relative cursor-pointer rounded-lg border-2 p-6 transition-all hover:border-primary/50 hover:shadow-md ${
                selectedMethod === method.id
                  ? "border-primary bg-primary/5"
                  : "border-border"
              }`}
              onClick={() => handleSelect(method.id)}
            >
              {method.recommended && (
                <Badge className="absolute -top-2 left-4 bg-green-500 hover:bg-green-600">
                  Recommended
                </Badge>
              )}

              <div className="flex flex-col items-center space-y-4">
                <div
                  className={`p-4 rounded-full ${
                    selectedMethod === method.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <method.icon className="h-8 w-8" />
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-semibold">{method.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {method.description}
                  </p>
                </div>

                <div className="w-full space-y-2">
                  {method.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 text-sm"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  variant={selectedMethod === method.id ? "default" : "outline"}
                  className="w-full"
                  disabled={
                    selectedMethod !== null && selectedMethod !== method.id
                  }
                >
                  {selectedMethod === method.id ? (
                    <>
                      <Zap className="mr-2 h-4 w-4" />
                      Starting...
                    </>
                  ) : (
                    <>
                      <Eye className="mr-2 h-4 w-4" />
                      Select {method.name}
                    </>
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t pt-4">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Both methods are secure and meet security requirements
            </p>
            <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Shield className="h-3 w-3" />
                <span>End-to-end encrypted</span>
              </div>
              <div className="flex items-center space-x-1">
                <Eye className="h-3 w-3" />
                <span>Privacy protected</span>
              </div>
            </div>
          </div>
        </div>

        {onCancel && (
          <div className="flex justify-center pt-4">
            <Button
              variant="ghost"
              onClick={onCancel}
              className="flex items-center space-x-2"
              disabled={selectedMethod !== null}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go Back</span>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
