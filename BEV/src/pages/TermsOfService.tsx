import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  FileText,
  Scale,
  Shield,
  Users,
  AlertTriangle,
  Mail,
  CheckCircle,
  XCircle,
  Fingerprint,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function TermsOfService() {
  const lastUpdated = "January 15, 2024";
  const effectiveDate = "January 1, 2024";

  const acceptableUseItems = [
    "Use the system only for legitimate examination and verification purposes",
    "Provide accurate and truthful information during registration and use",
    "Maintain the confidentiality of your account credentials",
    "Respect the privacy and rights of other users",
    "Follow all applicable laws and institutional policies",
    "Report security vulnerabilities or suspicious activities",
  ];

  const prohibitedActivities = [
    "Attempting to circumvent biometric verification systems",
    "Sharing account credentials with unauthorized individuals",
    "Using the system to cheat or assist others in cheating",
    "Reverse engineering or attempting to hack the platform",
    "Interfering with other users' access to the system",
    "Uploading malicious content or attempting system intrusion",
    "Misrepresenting your identity during verification",
    "Using automated tools to access the system without authorization",
  ];

  const userRoles = [
    {
      role: "Students",
      responsibilities: [
        "Enroll biometric data accurately and completely",
        "Verify identity honestly during examinations",
        "Report technical issues promptly",
        "Maintain updated contact information",
      ],
    },
    {
      role: "Invigilators",
      responsibilities: [
        "Monitor examination sessions professionally",
        "Assist students with technical difficulties",
        "Report verification failures and suspicious activities",
        "Maintain confidentiality of student information",
      ],
    },
    {
      role: "Administrators",
      responsibilities: [
        "Manage system settings and user accounts responsibly",
        "Ensure compliance with institutional policies",
        "Maintain system security and data protection",
        "Provide training and support to users",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <Fingerprint className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold">BEVS</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link
                to="/"
                className="text-muted-foreground hover:text-foreground"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-muted-foreground hover:text-foreground"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="text-muted-foreground hover:text-foreground"
              >
                Contact
              </Link>
              <Link to="/login">
                <Button>Login</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Scale className="h-12 w-12 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-lg text-muted-foreground mb-4">
              Please read these terms carefully before using BEVS
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Badge variant="outline" className="text-sm">
                Last Updated: {lastUpdated}
              </Badge>
              <Badge variant="secondary" className="text-sm">
                Effective: {effectiveDate}
              </Badge>
            </div>
          </div>

          <div className="space-y-8">
            {/* Introduction */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="mr-2 h-5 w-5 text-blue-600" />
                  Agreement to Terms
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Welcome to the Biometric Examination Verification System
                  (BEVS). These Terms of Service ("Terms") govern your access to
                  and use of our platform, including all related services,
                  features, and functionality.
                </p>
                <p>
                  By accessing or using BEVS, you agree to be bound by these
                  Terms and our Privacy Policy. If you disagree with any part of
                  these terms, you may not access or use our service.
                </p>
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-blue-800">
                        Important Notice
                      </p>
                      <p className="text-sm text-blue-700">
                        These terms constitute a legally binding agreement
                        between you and BEVS. Please read them carefully and
                        contact us if you have questions.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Service Description */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Fingerprint className="mr-2 h-5 w-5 text-green-600" />
                  Service Description
                </CardTitle>
                <CardDescription>
                  Understanding what BEVS provides and how it works
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  BEVS is a biometric examination verification platform designed
                  to ensure academic integrity through facial recognition
                  technology. Our service includes:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold">Core Features</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Biometric enrollment and verification</li>
                      <li>• Exam scheduling and management</li>
                      <li>• Real-time identity verification</li>
                      <li>• Comprehensive reporting and analytics</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold">User Interfaces</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Student portal for enrollment and exams</li>
                      <li>• Invigilator tools for monitoring</li>
                      <li>• Administrative dashboard</li>
                      <li>• API access for integration</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* User Accounts and Responsibilities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5 text-purple-600" />
                  User Accounts and Responsibilities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Account Creation</h3>
                  <p className="text-sm text-muted-foreground">
                    User accounts are typically created by institutional
                    administrators. Users are responsible for maintaining the
                    security and accuracy of their account information.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    Role-Specific Responsibilities
                  </h3>
                  <div className="grid gap-4">
                    {userRoles.map((roleData, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 p-4 rounded"
                      >
                        <h4 className="font-medium mb-2">{roleData.role}</h4>
                        <ul className="space-y-1">
                          {roleData.responsibilities.map(
                            (responsibility, respIndex) => (
                              <li
                                key={respIndex}
                                className="text-sm text-muted-foreground flex items-start"
                              >
                                <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                                {responsibility}
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Acceptable Use Policy */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="mr-2 h-5 w-5 text-green-600" />
                  Acceptable Use Policy
                </CardTitle>
                <CardDescription>
                  Guidelines for appropriate use of the BEVS platform
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  You agree to use BEVS only for lawful purposes and in
                  accordance with these Terms. Acceptable use includes:
                </p>
                <div className="grid gap-2">
                  {acceptableUseItems.map((item, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Prohibited Activities */}
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="flex items-center text-red-800">
                  <XCircle className="mr-2 h-5 w-5" />
                  Prohibited Activities
                </CardTitle>
                <CardDescription className="text-red-700">
                  Activities that are strictly forbidden when using BEVS
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-red-700">
                <p>The following activities are strictly prohibited:</p>
                <div className="grid gap-2">
                  {prohibitedActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <XCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{activity}</span>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-red-100 border border-red-300 rounded mt-4">
                  <p className="text-sm font-medium text-red-800">
                    Violation of these prohibitions may result in immediate
                    account suspension, termination of service, and potential
                    legal action.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Privacy and Data Protection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="mr-2 h-5 w-5 text-blue-600" />
                  Privacy and Data Protection
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Your privacy is important to us. Our collection, use, and
                  protection of your personal information, including biometric
                  data, is governed by our Privacy Policy.
                </p>
                <div className="space-y-3">
                  <div className="p-3 border border-blue-200 bg-blue-50 rounded">
                    <h3 className="font-semibold text-blue-800">
                      Biometric Data Special Protections
                    </h3>
                    <p className="text-sm text-blue-700">
                      We implement additional security measures for biometric
                      data, including encryption, limited access, and automatic
                      deletion when no longer needed.
                    </p>
                  </div>
                  <div className="p-3 border border-green-200 bg-green-50 rounded">
                    <h3 className="font-semibold text-green-800">
                      Your Control Over Data
                    </h3>
                    <p className="text-sm text-green-700">
                      You have rights to access, correct, and delete your
                      personal information. See our Privacy Policy for details
                      on exercising these rights.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Service Availability */}
            <Card>
              <CardHeader>
                <CardTitle>Service Availability and Modifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold">Service Availability</h3>
                    <p className="text-sm text-muted-foreground">
                      We strive to maintain high service availability but cannot
                      guarantee uninterrupted access. Scheduled maintenance will
                      be announced in advance when possible.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold">Service Modifications</h3>
                    <p className="text-sm text-muted-foreground">
                      We reserve the right to modify, suspend, or discontinue
                      any part of our service with reasonable notice to users.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold">Updates and Upgrades</h3>
                    <p className="text-sm text-muted-foreground">
                      We may update our software and services to improve
                      functionality, security, and user experience.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Limitation of Liability */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="mr-2 h-5 w-5 text-amber-600" />
                  Limitation of Liability
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  To the fullest extent permitted by law, BEVS and its
                  affiliates shall not be liable for any indirect, incidental,
                  special, consequential, or punitive damages resulting from
                  your use of our service.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold">Service Limitations</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• System availability and performance</li>
                      <li>• Accuracy of biometric verification</li>
                      <li>• Third-party service dependencies</li>
                      <li>• Network connectivity issues</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold">User Responsibilities</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Device and browser compatibility</li>
                      <li>• Internet connection quality</li>
                      <li>• Proper system usage</li>
                      <li>• Data backup and security</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Termination */}
            <Card>
              <CardHeader>
                <CardTitle>Account Termination</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold">Termination by User</h3>
                    <p className="text-sm text-muted-foreground">
                      You may request account termination by contacting your
                      institutional administrator. Some data may be retained for
                      legal and audit purposes.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold">Termination by BEVS</h3>
                    <p className="text-sm text-muted-foreground">
                      We may suspend or terminate accounts for violations of
                      these Terms, fraudulent activity, or other legitimate
                      reasons with appropriate notice.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold">Effect of Termination</h3>
                    <p className="text-sm text-muted-foreground">
                      Upon termination, your access to the service will cease,
                      and we will handle your data according to our retention
                      policies and applicable law.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Governing Law */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Scale className="mr-2 h-5 w-5 text-indigo-600" />
                  Governing Law and Disputes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  These Terms are governed by and construed in accordance with
                  the laws of the jurisdiction where your educational
                  institution is located, without regard to conflict of law
                  principles.
                </p>
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold">Dispute Resolution</h3>
                    <p className="text-sm text-muted-foreground">
                      We encourage resolving disputes through direct
                      communication. For formal disputes, parties may pursue
                      resolution through appropriate legal channels.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold">Institutional Policies</h3>
                    <p className="text-sm text-muted-foreground">
                      These Terms work in conjunction with your educational
                      institution's policies and procedures, which may provide
                      additional rights and obligations.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center text-blue-800">
                  <Mail className="mr-2 h-5 w-5" />
                  Questions About These Terms
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-blue-700">
                <p>
                  If you have questions about these Terms of Service or need
                  clarification on any provisions:
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">legal@bevs.edu</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4" />
                    <Link to="/contact" className="text-sm hover:underline">
                      Contact Support
                    </Link>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Scale className="h-4 w-4" />
                    <Link to="/privacy" className="text-sm hover:underline">
                      Privacy Policy
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Changes to Terms */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="mr-2 h-5 w-5 text-amber-600" />
                  Changes to These Terms
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  We may revise these Terms from time to time to reflect changes
                  in our service, legal requirements, or business practices. We
                  will provide notice of material changes by:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Posting updated terms on our platform</li>
                  <li>• Sending email notifications to all users</li>
                  <li>• Displaying prominent notices in the system</li>
                  <li>• Requiring acknowledgment for significant changes</li>
                </ul>
                <p className="text-sm">
                  Your continued use of BEVS after any changes constitutes
                  acceptance of the updated Terms.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Footer */}
          <Separator className="my-8" />
          <div className="text-center text-sm text-muted-foreground">
            <p>
              These Terms of Service are part of our legal framework together
              with our Privacy Policy. For additional support, please{" "}
              <Link to="/contact" className="text-blue-600 hover:underline">
                contact us
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
