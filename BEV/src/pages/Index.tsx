import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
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
import { Fingerprint, ShieldCheck, Users, GraduationCap } from "lucide-react";

export default function Index() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-slate-900 to-slate-100 text-white py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Fingerprint className="h-8 w-8" />
              <h1 className="text-2xl font-bold">iSAAC BAYOR</h1>
            </div>
            <Button
              variant="outline"
              className="border-white bg-transparent text-white hover:bg-white hover:text-slate-900"
              onClick={() => navigate("/login")}
            >
              Login
            </Button>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 md:gap-12 lg:mt-20">
            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Biometric Examination Verification System
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/90 md:text-xl">
                Secure, efficient, and reliable biometric verification for
                academic examinations. Ensure the integrity of your examination
                process with cutting-edge face recognition technology.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-white text-slate-900 hover:bg-white/90"
                  onClick={() => navigate("/student-register")}
                >
                  🚀 Sign Up Now
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white bg-transparent text-white hover:bg-white hover:text-slate-900"
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white bg-transparent text-white hover:bg-white hover:text-slate-900"
                  onClick={() => setActiveTab("features")}
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative h-64 w-64 rounded-full bg-white/10 md:h-80 md:w-80">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Fingerprint className="h-40 w-40 text-white md:h-52 md:w-52" />
                </div>
                <div className="absolute inset-0 animate-pulse rounded-full border-2 border-white/30"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="absolute -bottom-1 h-20 w-full fill-background"
          >
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.11,140.83,94.17,208.25,82.3A742.95,742.95,0,0,1,321.39,56.44Z" />
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto -mt-10 px-4 pb-16 md:pb-24">
        <Card className="overflow-hidden shadow-lg">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="roles">User Roles</TabsTrigger>
              <TabsTrigger value="tech">Technology</TabsTrigger>
            </TabsList>

            <TabsContent value="about" className="p-6">
              <div className="mx-auto max-w-3xl space-y-6">
                <h3 className="text-2xl font-bold">About BEVS</h3>
                <p className="text-muted-foreground">
                  The Biometric Examination Verification System (BEVS)
                  is designed to enhance the integrity and security of academic
                  examinations through state-of-the-art biometric
                  authentication. By leveraging facial recognition technology,
                  BEVS ensures that only registered students can participate in
                  examinations, effectively eliminating impersonation and fraud.
                </p>
                <p className="text-muted-foreground">
                  Our system provides a seamless experience for students,
                  invigilators, and administrators, with intuitive interfaces
                  designed for each user role. BEVS integrates with existing
                  examination systems, making it a versatile addition to any
                  educational institution's technological infrastructure.
                </p>
                <div className="mt-8 rounded-lg bg-primary/10 p-6">
                  <h4 className="text-lg font-medium text-primary">
                    Why Choose BEVS?
                  </h4>
                  <ul className="mt-4 space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="mt-1 h-5 w-5 text-primary" />
                      <span>
                        Enhances examination integrity through secure biometric
                        verification
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="mt-1 h-5 w-5 text-primary" />
                      <span>
                        Streamlines the verification process, reducing
                        administrative overhead
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="mt-1 h-5 w-5 text-primary" />
                      <span>
                        Provides comprehensive reporting and audit trails for
                        compliance
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="mt-1 h-5 w-5 text-primary" />
                      <span>
                        Ensures data privacy and security with encrypted
                        biometric storage
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="features" className="p-6">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <Card className="overflow-hidden">
                  <CardHeader className="bg-primary/5">
                    <CardTitle className="flex items-center gap-2">
                      <Fingerprint className="h-5 w-5 text-primary" />
                      Face Recognition
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <CardDescription>
                      Advanced facial recognition technology for secure,
                      contactless identification. Quickly verify student
                      identity with high accuracy and minimal intrusion.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden">
                  <CardHeader className="bg-primary/5">
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Role-Based Access
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <CardDescription>
                      Tailored interfaces for administrators, invigilators, and
                      students. Each role has specific permissions and views
                      optimized for their responsibilities.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden">
                  <CardHeader className="bg-primary/5">
                    <CardTitle className="flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-primary" />
                      Secure Storage
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <CardDescription>
                      Encrypted biometric templates ensure student data remains
                      private and secure. We store mathematical representations,
                      not actual images.
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="roles" className="p-6">
              <div className="grid gap-8 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Administrators
                    </CardTitle>
                    <CardDescription>
                      System management and oversight
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                        <span>Manage system settings and configurations</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                        <span>Create and manage examination schedules</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                        <span>View comprehensive reports and analytics</span>
                      </li>
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full"
                      onClick={() => navigate("/login")}
                    >
                      Admin Login
                    </Button>
                  </CardFooter>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Invigilators
                    </CardTitle>
                    <CardDescription>
                      Examination supervision and verification
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                        <span>
                          Verify student identities before examinations
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                        <span>Monitor real-time verification status</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                        <span>Handle verification exceptions and issues</span>
                      </li>
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full"
                      onClick={() => navigate("/login")}
                    >
                      Invigilator Login
                    </Button>
                  </CardFooter>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      Students
                    </CardTitle>
                    <CardDescription>
                      Biometric enrollment and verification
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                        <span>Register biometric data for verification</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                        <span>View upcoming examinations and schedules</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                        <span>Verify identity before examination entry</span>
                      </li>
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full"
                      onClick={() => navigate("/login")}
                    >
                      Student Login
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="tech" className="p-6">
              <div className="mx-auto max-w-3xl space-y-8">
                <div>
                  <h3 className="text-2xl font-bold">Technology Stack</h3>
                  <p className="mt-2 text-muted-foreground">
                    BEVS is built using modern, secure technologies to ensure
                    performance, reliability, and security.
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-lg border p-6">
                    <h4 className="flex items-center gap-2 text-lg font-medium">
                      <Fingerprint className="h-5 w-5 text-primary" />
                      Frontend
                    </h4>
                    <ul className="mt-4 space-y-3">
                      <li className="flex items-center justify-between">
                        <span className="font-medium">React</span>
                        <span className="text-sm text-muted-foreground">
                          UI Framework
                        </span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span className="font-medium">TypeScript</span>
                        <span className="text-sm text-muted-foreground">
                          Type Safety
                        </span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span className="font-medium">TailwindCSS</span>
                        <span className="text-sm text-muted-foreground">
                          Styling
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-lg border p-6">
                    <h4 className="flex items-center gap-2 text-lg font-medium">
                      <ShieldCheck className="h-5 w-5 text-primary" />
                      Backend
                    </h4>
                    <ul className="mt-4 space-y-3">
                      <li className="flex items-center justify-between">
                        <span className="font-medium">FastAPI</span>
                        <span className="text-sm text-muted-foreground">
                          API Framework
                        </span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span className="font-medium">Python</span>
                        <span className="text-sm text-muted-foreground">
                          Server Language
                        </span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span className="font-medium">JWT</span>
                        <span className="text-sm text-muted-foreground">
                          Authentication
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>

      {/* Call to Action */}
      <div className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Get Started?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Join educational institutions worldwide that are enhancing
            examination integrity with BEVS. Our system is designed for easy
            integration and immediate benefits.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <div className="flex gap-4">
              <Button size="lg" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/student-register">Student Signup</Link>
              </Button>
            </div>
            <Button size="lg" variant="outline">
              Request a Demo
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t bg-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <Fingerprint className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">iKE BEVS</span>
            </div>

            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground">
                About
              </a>
              <a href="#" className="hover:text-foreground">
                Features
              </a>
              <a href="#" className="hover:text-foreground">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground">
                Terms of Service
              </a>
              <a href="#" className="hover:text-foreground">
                Contact Us
              </a>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </Button>
              <Button variant="ghost" size="icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </Button>
              <Button variant="ghost" size="icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </Button>
            </div>
          </div>

          <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} iKE Biometric Examination
              Verification System (BEVS). All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
