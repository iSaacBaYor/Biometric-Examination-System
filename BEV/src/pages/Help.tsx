import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Search,
  Book,
  Video,
  MessageCircle,
  Download,
  Fingerprint,
  User,
  Shield,
  Settings,
  Camera,
  AlertCircle,
  CheckCircle,
  ExternalLink,
  ArrowRight,
  FileText,
  Play,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Help() {
  const [searchQuery, setSearchQuery] = useState("");

  const helpCategories = [
    {
      icon: <User className="h-6 w-6" />,
      title: "Getting Started",
      description: "Learn the basics of using BEVS",
      articles: 12,
      color: "text-blue-600",
    },
    {
      icon: <Fingerprint className="h-6 w-6" />,
      title: "Biometric Setup",
      description: "Set up and manage biometric data",
      articles: 8,
      color: "text-green-600",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Security & Privacy",
      description: "Understanding data protection",
      articles: 6,
      color: "text-purple-600",
    },
    {
      icon: <Settings className="h-6 w-6" />,
      title: "System Administration",
      description: "Admin guides and configuration",
      articles: 15,
      color: "text-orange-600",
    },
    {
      icon: <Camera className="h-6 w-6" />,
      title: "Troubleshooting",
      description: "Fix common issues",
      articles: 10,
      color: "text-red-600",
    },
    {
      icon: <Book className="h-6 w-6" />,
      title: "API Documentation",
      description: "Developer resources",
      articles: 20,
      color: "text-indigo-600",
    },
  ];

  const quickLinks = [
    {
      title: "System Requirements",
      description: "Minimum requirements for BEVS",
      icon: <AlertCircle className="h-4 w-4" />,
    },
    {
      title: "Camera Setup Guide",
      description: "Configure camera permissions",
      icon: <Camera className="h-4 w-4" />,
    },
    {
      title: "First Login",
      description: "Step-by-step login guide",
      icon: <User className="h-4 w-4" />,
    },
    {
      title: "Biometric Enrollment",
      description: "How to enroll your face",
      icon: <Fingerprint className="h-4 w-4" />,
    },
  ];

  const videoTutorials = [
    {
      title: "BEVS Overview",
      description: "Introduction to the system",
      duration: "3:45",
      thumbnail:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
    },
    {
      title: "Student Registration",
      description: "How students register for exams",
      duration: "5:20",
      thumbnail:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400",
    },
    {
      title: "Admin Dashboard",
      description: "Managing the system as an admin",
      duration: "8:15",
      thumbnail:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
    },
  ];

  const faqData = [
    {
      category: "General",
      questions: [
        {
          question: "What is BEVS?",
          answer:
            "BEVS (Biometric Examination Verification System) is a comprehensive platform that uses facial recognition technology to verify student identity during examinations, ensuring academic integrity and security.",
        },
        {
          question: "Who can use BEVS?",
          answer:
            "BEVS is designed for educational institutions and has three user types: Administrators (manage the system), Invigilators (monitor exams), and Students (take verified exams).",
        },
        {
          question: "What browsers are supported?",
          answer:
            "BEVS works on all modern browsers including Chrome (recommended), Firefox, Safari, and Edge. Camera access requires HTTPS in production environments.",
        },
      ],
    },
    {
      category: "Biometrics",
      questions: [
        {
          question: "How does face verification work?",
          answer:
            "BEVS uses advanced facial recognition algorithms to create a mathematical representation of your face. During verification, your live camera feed is compared against this stored template.",
        },
        {
          question: "Is my biometric data secure?",
          answer:
            "Yes, all biometric data is encrypted and stored securely. We only store mathematical representations, not actual images, and follow industry-standard security practices.",
        },
        {
          question: "What if face verification fails?",
          answer:
            "If verification fails, ensure good lighting, remove glasses/masks if possible, and look directly at the camera. You can retry multiple times or contact an invigilator for assistance.",
        },
      ],
    },
    {
      category: "Technical",
      questions: [
        {
          question: "Camera access is denied, what should I do?",
          answer:
            "Click the camera icon in your browser's address bar and allow camera access. In some browsers, you may need to refresh the page after granting permission.",
        },
        {
          question: "The system is running slowly, how can I fix this?",
          answer:
            "Ensure you have a stable internet connection, close unnecessary browser tabs, and try using Chrome for optimal performance. Clear your browser cache if issues persist.",
        },
        {
          question: "I'm getting a 'Backend not connected' message",
          answer:
            "This means the system is running in demo mode. Contact your system administrator to ensure the backend services are running properly.",
        },
      ],
    },
  ];

  const downloads = [
    {
      title: "User Manual",
      description: "Complete guide for all user types",
      type: "PDF",
      size: "2.3 MB",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      title: "Admin Quick Start",
      description: "Getting started as an administrator",
      type: "PDF",
      size: "1.8 MB",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      title: "API Documentation",
      description: "Technical documentation for developers",
      type: "PDF",
      size: "3.1 MB",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      title: "Installation Guide",
      description: "System setup and deployment",
      type: "PDF",
      size: "2.7 MB",
      icon: <FileText className="h-4 w-4" />,
    },
  ];

  const filteredCategories = helpCategories.filter(
    (category) =>
      category.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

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
              <Link to="/help" className="text-foreground font-medium">
                Help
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

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            How Can We Help?
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Find answers, guides, and resources to get the most out of BEVS
          </p>

          {/* Search */}
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search for help articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 text-lg"
            />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Quick Links */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Quick Start</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickLinks.map((link, index) => (
              <Card
                key={index}
                className="hover:shadow-md transition-shadow cursor-pointer"
              >
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="text-blue-600 mt-1">{link.icon}</div>
                    <div>
                      <h3 className="font-medium mb-1">{link.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {link.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Help Categories */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Browse Help Topics</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((category, index) => (
              <Card
                key={index}
                className="hover:shadow-md transition-shadow cursor-pointer"
              >
                <CardHeader>
                  <div className={`${category.color} mb-2`}>
                    {category.icon}
                  </div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {category.articles} articles
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            {/* Video Tutorials */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Video Tutorials</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {videoTutorials.map((video, index) => (
                  <Card
                    key={index}
                    className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="relative">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <div className="bg-white/90 rounded-full p-3">
                          <Play className="h-6 w-6 text-blue-600" />
                        </div>
                      </div>
                      <Badge className="absolute bottom-2 right-2 bg-black/70 text-white">
                        {video.duration}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-medium mb-1">{video.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {video.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="text-2xl font-bold mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                {faqData.map((category, categoryIndex) => (
                  <Card key={categoryIndex}>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        {category.category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Accordion type="single" collapsible>
                        {category.questions.map((faq, faqIndex) => (
                          <AccordionItem
                            key={faqIndex}
                            value={`${categoryIndex}-${faqIndex}`}
                          >
                            <AccordionTrigger className="text-left">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                              {faq.answer}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Contact Support */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Need More Help?
                </CardTitle>
                <CardDescription>
                  Can't find what you're looking for?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/contact">
                  <Button className="w-full">
                    Contact Support
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  Live Chat
                  <MessageCircle className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Downloads */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Download className="mr-2 h-5 w-5" />
                  Downloads
                </CardTitle>
                <CardDescription>Guides and documentation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {downloads.map((download, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 rounded hover:bg-muted/50 cursor-pointer"
                  >
                    <div className="flex items-center space-x-2 flex-1">
                      <div className="text-blue-600">{download.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {download.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {download.description}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        {download.type}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {download.size}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">API Services</span>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-green-600">Operational</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Database</span>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-green-600">Operational</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Authentication</span>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-green-600">Operational</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-2">
                  View Full Status
                  <ExternalLink className="ml-2 h-3 w-3" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
