import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Wrench,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Fingerprint,
  Mail,
  Twitter,
  Globe,
} from "lucide-react";

export default function Maintenance() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [progress, setProgress] = useState(65);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate progress updates
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 2;
        return newProgress > 100 ? 100 : newProgress;
      });
    }, 30000); // Update every 30 seconds

    return () => clearInterval(timer);
  }, []);

  const maintenanceSteps = [
    {
      step: "Database Optimization",
      status: "completed",
      description: "Performance improvements and indexing",
    },
    {
      step: "Security Updates",
      status: "completed",
      description: "Latest security patches applied",
    },
    {
      step: "System Upgrades",
      status: "in-progress",
      description: "Upgrading core system components",
    },
    {
      step: "Testing & Validation",
      status: "pending",
      description: "Quality assurance and testing",
    },
    {
      step: "Final Verification",
      status: "pending",
      description: "System validation and checks",
    },
  ];

  const estimatedCompletion = new Date();
  estimatedCompletion.setHours(estimatedCompletion.getHours() + 2);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "in-progress":
        return <RefreshCw className="h-4 w-4 text-blue-600 animate-spin" />;
      case "pending":
        return <Clock className="h-4 w-4 text-gray-400" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>;
      case "pending":
        return <Badge variant="outline">Pending</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Fingerprint className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold">BEVS</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Maintenance Card */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 mb-4">
                  <Wrench className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-3xl font-bold">
                  System Maintenance
                </CardTitle>
                <CardDescription className="text-lg">
                  We're currently performing scheduled maintenance to improve
                  your experience
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Progress */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">
                      Overall Progress
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <Progress value={progress} className="w-full" />
                </div>

                {/* Time Information */}
                <div className="grid md:grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                  <div className="text-center">
                    <Clock className="h-5 w-5 mx-auto mb-2 text-blue-600" />
                    <p className="text-sm font-medium">Current Time</p>
                    <p className="text-lg font-mono">
                      {currentTime.toLocaleTimeString()}
                    </p>
                  </div>
                  <div className="text-center">
                    <CheckCircle className="h-5 w-5 mx-auto mb-2 text-green-600" />
                    <p className="text-sm font-medium">Estimated Completion</p>
                    <p className="text-lg font-mono">
                      {estimatedCompletion.toLocaleTimeString()}
                    </p>
                  </div>
                </div>

                {/* Maintenance Steps */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    Maintenance Progress
                  </h3>
                  <div className="space-y-3">
                    {maintenanceSteps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-3 p-3 rounded-lg border"
                      >
                        {getStatusIcon(step.status)}
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{step.step}</h4>
                            {getStatusBadge(step.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* What's Being Improved */}
                <div className="space-y-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-blue-800">
                    What's Being Improved
                  </h3>
                  <ul className="space-y-2 text-sm text-blue-700">
                    <li>• Enhanced biometric verification algorithms</li>
                    <li>• Improved system performance and reliability</li>
                    <li>• Updated security protocols and encryption</li>
                    <li>• Better user interface responsiveness</li>
                    <li>• Database optimization for faster queries</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">System Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Web Application</span>
                  <Badge className="bg-orange-100 text-orange-800">
                    Maintenance
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">API Services</span>
                  <Badge className="bg-orange-100 text-orange-800">
                    Maintenance
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Database</span>
                  <Badge className="bg-green-100 text-green-800">
                    Operational
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Monitoring</span>
                  <Badge className="bg-green-100 text-green-800">
                    Operational
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Updates Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Stay Updated</CardTitle>
                <CardDescription>
                  Get real-time updates on our maintenance progress
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh Status
                </Button>

                <div className="space-y-2">
                  <p className="text-sm font-medium">Follow us for updates:</p>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Twitter className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Globe className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Need Immediate Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  For urgent issues, contact our emergency support line:
                </p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full">
                    <Mail className="mr-2 h-3 w-3" />
                    emergency@bevs.edu
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    📞 +1 (555) 911-BEVS
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Maintenance Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Maintenance Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Started:</span>
                    <span className="font-mono">
                      {new Date(
                        Date.now() - 2 * 60 * 60 * 1000,
                      ).toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Expected End:</span>
                    <span className="font-mono">
                      {estimatedCompletion.toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span>~4 hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-muted-foreground">
          <p>
            Thank you for your patience. We'll be back online shortly with an
            improved experience.
          </p>
          <p className="mt-2">Last updated: {new Date().toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
