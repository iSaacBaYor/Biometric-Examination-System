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
  Shield,
  ArrowLeft,
  Home,
  Lock,
  AlertTriangle,
  User,
  LogIn,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Unauthorized() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Get current user from localStorage
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
  }, []);

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="border-destructive/50">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100 mb-6">
              <Shield className="h-10 w-10 text-red-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-destructive">
              Access Denied
            </CardTitle>
            <CardDescription className="text-lg">
              You don't have permission to access this resource
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {user ? (
              <Alert>
                <User className="h-4 w-4" />
                <AlertDescription>
                  <strong>Current User:</strong> {user.name} ({user.email})
                  <br />
                  <strong>Role:</strong>{" "}
                  <span className="capitalize">{user.role}</span>
                  <br />
                  <span className="text-muted-foreground text-sm">
                    This page requires different permissions than your current
                    role provides.
                  </span>
                </AlertDescription>
              </Alert>
            ) : (
              <Alert>
                <LogIn className="h-4 w-4" />
                <AlertDescription>
                  <strong>Not Authenticated:</strong> You need to log in to
                  access this resource.
                </AlertDescription>
              </Alert>
            )}

            <div className="bg-muted/50 p-4 rounded-lg">
              <h3 className="font-semibold flex items-center mb-3">
                <AlertTriangle className="h-4 w-4 mr-2 text-amber-600" />
                Possible Reasons
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <Lock className="h-3 w-3 mt-1 mr-2 flex-shrink-0" />
                  You don't have the required role permissions
                </li>
                <li className="flex items-start">
                  <Lock className="h-3 w-3 mt-1 mr-2 flex-shrink-0" />
                  Your session may have expired
                </li>
                <li className="flex items-start">
                  <Lock className="h-3 w-3 mt-1 mr-2 flex-shrink-0" />
                  The resource requires admin privileges
                </li>
                <li className="flex items-start">
                  <Lock className="h-3 w-3 mt-1 mr-2 flex-shrink-0" />
                  You may need to log in with a different account
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">What you can do:</h3>
              <div className="grid gap-3">
                {!user ? (
                  <Link to="/login" className="w-full">
                    <Button className="w-full">
                      <LogIn className="mr-2 h-4 w-4" />
                      Log In
                    </Button>
                  </Link>
                ) : (
                  <Button onClick={handleLogout} className="w-full">
                    <LogIn className="mr-2 h-4 w-4" />
                    Log In with Different Account
                  </Button>
                )}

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
              <h3 className="font-semibold mb-2">Need Help?</h3>
              <p className="text-sm text-muted-foreground mb-3">
                If you believe you should have access to this resource, please
                contact your system administrator or support team.
              </p>
              <div className="flex gap-2">
                <Link to="/contact">
                  <Button variant="outline" size="sm">
                    Contact Support
                  </Button>
                </Link>
                <Link to="/help">
                  <Button variant="outline" size="sm">
                    Help Center
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
