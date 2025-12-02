import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AlertTriangle,
  ArrowLeft,
  Home,
  RefreshCw,
  Bug,
  Mail,
  Clock,
  ServerCrash,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function ServerError() {
  const navigate = useNavigate();
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = async () => {
    setIsRetrying(true);
    // Simulate retry delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    window.location.reload();
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const generateErrorId = () => {
    return `ERR-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
  };

  const errorId = generateErrorId();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="border-destructive/50">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100 mb-6">
              <ServerCrash className="h-10 w-10 text-red-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-destructive">
              Server Error
            </CardTitle>
            <CardDescription className="text-lg">
              Something went wrong on our end. We're working to fix it.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Error Code 500:</strong> Internal Server Error
                <br />
                <span className="text-sm font-mono">Error ID: {errorId}</span>
              </AlertDescription>
            </Alert>

            <div className="bg-muted/50 p-4 rounded-lg">
              <h3 className="font-semibold flex items-center mb-3">
                <Bug className="h-4 w-4 mr-2 text-amber-600" />
                What Happened?
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Our servers encountered an unexpected problem</li>
                <li>• The request could not be completed</li>
                <li>• This is a temporary issue on our end</li>
                <li>• Your data and account are safe</li>
              </ul>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold flex items-center mb-3 text-blue-800">
                <Clock className="h-4 w-4 mr-2" />
                What We're Doing
              </h3>
              <ul className="space-y-2 text-sm text-blue-700">
                <li>• Our team has been automatically notified</li>
                <li>• We're investigating the issue</li>
                <li>• A fix is being deployed</li>
                <li>• Service should be restored shortly</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">What you can do:</h3>
              <div className="grid gap-3">
                <Button onClick={handleRetry} disabled={isRetrying}>
                  {isRetrying ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Retrying...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Try Again
                    </>
                  )}
                </Button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Button variant="outline" onClick={handleGoBack}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Go Back
                  </Button>
                  <Link to="/" className="w-full">
                    <Button variant="outline" className="w-full">
                      <Home className="mr-2 h-4 w-4" />
                      Home
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <h3 className="font-semibold mb-2">Still Having Issues?</h3>
              <p className="text-sm text-muted-foreground mb-3">
                If the problem persists, please contact our support team with
                the error ID above.
              </p>
              <div className="flex gap-2">
                <Link to="/contact">
                  <Button variant="outline" size="sm">
                    <Mail className="mr-2 h-3 w-3" />
                    Contact Support
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(errorId);
                    // You could show a toast here
                  }}
                >
                  Copy Error ID
                </Button>
              </div>
            </div>

            <div className="text-center text-xs text-muted-foreground">
              <p>
                Timestamp: {new Date().toLocaleString()}
                <br />
                If this error persists, please include the error ID in your
                support request.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
