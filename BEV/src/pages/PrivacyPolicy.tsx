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
  Shield,
  Eye,
  Lock,
  Database,
  UserCheck,
  Mail,
  Download,
  FileText,
  Fingerprint,
  AlertTriangle,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  const lastUpdated = "January 15, 2024";

  const dataTypes = [
    {
      category: "Personal Information",
      items: [
        "Full name and email address",
        "Student ID or Employee ID",
        "Academic program and semester",
        "Contact information (phone, address)",
      ],
    },
    {
      category: "Biometric Data",
      items: [
        "Facial recognition templates",
        "Mathematical representations (not images)",
        "Verification confidence scores",
        "Enrollment timestamps",
      ],
    },
    {
      category: "System Data",
      items: [
        "Login and activity logs",
        "Exam participation records",
        "Verification attempt history",
        "System usage analytics",
      ],
    },
    {
      category: "Technical Data",
      items: [
        "IP addresses and device information",
        "Browser type and version",
        "Session information",
        "Error logs and diagnostics",
      ],
    },
  ];

  const rights = [
    {
      right: "Access",
      description:
        "Request a copy of your personal data we hold about you, including biometric templates and verification logs.",
    },
    {
      right: "Rectification",
      description:
        "Request correction of inaccurate or incomplete personal information in our systems.",
    },
    {
      right: "Erasure",
      description:
        "Request deletion of your personal data when it's no longer necessary for the purposes collected.",
    },
    {
      right: "Portability",
      description:
        "Receive your personal data in a structured, machine-readable format for transfer to another system.",
    },
    {
      right: "Objection",
      description:
        "Object to certain types of processing of your personal data, particularly for direct marketing.",
    },
    {
      right: "Restriction",
      description:
        "Request limitation of processing while we verify the accuracy of your data or your objection.",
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
              <Shield className="h-12 w-12 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-lg text-muted-foreground mb-4">
              Your privacy and data security are fundamental to our service
            </p>
            <Badge variant="outline" className="text-sm">
              Last Updated: {lastUpdated}
            </Badge>
          </div>

          <div className="space-y-8">
            {/* Introduction */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Eye className="mr-2 h-5 w-5 text-blue-600" />
                  Our Commitment to Privacy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  The Biometric Examination Verification System (BEVS) is
                  committed to protecting your privacy and ensuring the security
                  of your personal information. This Privacy Policy explains how
                  we collect, use, disclose, and safeguard your information when
                  you use our platform.
                </p>
                <p>
                  We understand the sensitive nature of biometric data and have
                  implemented industry-leading security measures to protect your
                  information. This policy applies to all users of our platform,
                  including students, invigilators, and administrators.
                </p>
              </CardContent>
            </Card>

            {/* Information We Collect */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="mr-2 h-5 w-5 text-green-600" />
                  Information We Collect
                </CardTitle>
                <CardDescription>
                  We collect different types of information to provide and
                  improve our services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {dataTypes.map((category, index) => (
                    <div key={index} className="space-y-3">
                      <h3 className="font-semibold text-lg">
                        {category.category}
                      </h3>
                      <ul className="space-y-2">
                        {category.items.map((item, itemIndex) => (
                          <li
                            key={itemIndex}
                            className="text-sm text-muted-foreground flex items-start"
                          >
                            <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* How We Use Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <UserCheck className="mr-2 h-5 w-5 text-purple-600" />
                  How We Use Your Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-1 gap-4">
                  <div className="space-y-3">
                    <h3 className="font-semibold">Primary Purposes</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Verify student identity during examinations</li>
                      <li>• Manage user accounts and authentication</li>
                      <li>• Provide access to appropriate system features</li>
                      <li>• Monitor and maintain system security</li>
                      <li>
                        • Generate reports and analytics for administrators
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-semibold">Secondary Purposes</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Improve our services and user experience</li>
                      <li>• Troubleshoot technical issues</li>
                      <li>• Comply with legal and regulatory requirements</li>
                      <li>• Prevent fraud and unauthorized access</li>
                      <li>
                        • Conduct research for academic integrity purposes
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Biometric Data Protection */}
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center text-blue-800">
                  <Fingerprint className="mr-2 h-5 w-5" />
                  Special Protection for Biometric Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-blue-700">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Security Measures</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• End-to-end encryption</li>
                      <li>• Secure hash algorithms</li>
                      <li>• No storage of actual images</li>
                      <li>• Access logging and monitoring</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Data Handling</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Mathematical templates only</li>
                      <li>• Automatic deletion when not needed</li>
                      <li>• Limited access on need-to-know basis</li>
                      <li>• Regular security audits</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Sharing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lock className="mr-2 h-5 w-5 text-red-600" />
                  Data Sharing and Disclosure
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  We do not sell, trade, or otherwise transfer your personal
                  information to third parties without your consent, except in
                  the following limited circumstances:
                </p>
                <div className="space-y-3">
                  <div className="p-3 border border-gray-200 rounded">
                    <h3 className="font-semibold">Service Providers</h3>
                    <p className="text-sm text-muted-foreground">
                      Trusted third parties who assist in operating our
                      platform, subject to strict confidentiality agreements.
                    </p>
                  </div>
                  <div className="p-3 border border-gray-200 rounded">
                    <h3 className="font-semibold">Legal Requirements</h3>
                    <p className="text-sm text-muted-foreground">
                      When required by law, court order, or government
                      regulation, or to protect our rights and safety.
                    </p>
                  </div>
                  <div className="p-3 border border-gray-200 rounded">
                    <h3 className="font-semibold">Institution Requirements</h3>
                    <p className="text-sm text-muted-foreground">
                      With your educational institution for academic integrity
                      and administrative purposes.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Your Rights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="mr-2 h-5 w-5 text-indigo-600" />
                  Your Privacy Rights
                </CardTitle>
                <CardDescription>
                  You have several rights regarding your personal data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {rights.map((right, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 p-4 rounded"
                    >
                      <h3 className="font-semibold mb-2">
                        Right to {right.right}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {right.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Data Retention */}
            <Card>
              <CardHeader>
                <CardTitle>Data Retention</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  We retain your personal information only as long as necessary
                  to fulfill the purposes outlined in this privacy policy:
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded">
                    <span className="font-medium">Account Information</span>
                    <span className="text-sm text-muted-foreground">
                      Duration of enrollment + 7 years
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded">
                    <span className="font-medium">Biometric Data</span>
                    <span className="text-sm text-muted-foreground">
                      Duration of enrollment + 1 year
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded">
                    <span className="font-medium">Verification Logs</span>
                    <span className="text-sm text-muted-foreground">
                      3 years for audit purposes
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded">
                    <span className="font-medium">System Logs</span>
                    <span className="text-sm text-muted-foreground">
                      1 year for security monitoring
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="mr-2 h-5 w-5 text-green-600" />
                  Security Measures
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  We implement comprehensive security measures to protect your
                  personal information:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold">Technical Safeguards</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• SSL/TLS encryption in transit</li>
                      <li>• AES-256 encryption at rest</li>
                      <li>• Multi-factor authentication</li>
                      <li>• Regular security audits</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold">Organizational Safeguards</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Employee training programs</li>
                      <li>• Access control policies</li>
                      <li>• Incident response procedures</li>
                      <li>• Regular compliance reviews</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center text-blue-800">
                  <Mail className="mr-2 h-5 w-5" />
                  Contact Us About Privacy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-blue-700">
                <p>
                  If you have questions about this Privacy Policy or want to
                  exercise your privacy rights:
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">privacy@bevs.edu</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4" />
                    <span className="text-sm">
                      Data Protection Officer: dpo@bevs.edu
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Download className="h-4 w-4" />
                    <Link to="/contact" className="text-sm hover:underline">
                      Submit a Privacy Request
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Updates to Policy */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="mr-2 h-5 w-5 text-amber-600" />
                  Updates to This Policy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  We may update this Privacy Policy periodically to reflect
                  changes in our practices or legal requirements. We will notify
                  you of any material changes by:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Posting the updated policy on our platform</li>
                  <li>• Sending email notifications to all users</li>
                  <li>• Displaying prominent notices in the system</li>
                  <li>• Requiring acknowledgment for significant changes</li>
                </ul>
                <p className="text-sm">
                  Your continued use of our platform after any changes
                  constitutes acceptance of the updated policy.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Footer */}
          <Separator className="my-8" />
          <div className="text-center text-sm text-muted-foreground">
            <p>
              This Privacy Policy is part of our Terms of Service. For questions
              about our services, please{" "}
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
