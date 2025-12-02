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
  Users,
  Clock,
  Fingerprint,
  GraduationCap,
  Building,
  CheckCircle,
  ArrowRight,
  Github,
  Mail,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  const features = [
    {
      icon: <Fingerprint className="h-6 w-6 text-blue-600" />,
      title: "Biometric Verification",
      description:
        "Advanced facial recognition technology ensures accurate student identity verification during examinations.",
    },
    {
      icon: <Shield className="h-6 w-6 text-green-600" />,
      title: "Secure Authentication",
      description:
        "JWT-based authentication with role-based access control ensures system security and data protection.",
    },
    {
      icon: <Users className="h-6 w-6 text-purple-600" />,
      title: "Multi-Role Support",
      description:
        "Comprehensive support for administrators, invigilators, and students with tailored interfaces.",
    },
    {
      icon: <Clock className="h-6 w-6 text-orange-600" />,
      title: "Real-time Monitoring",
      description:
        "Live monitoring of examination processes with instant verification results and activity tracking.",
    },
    {
      icon: <GraduationCap className="h-6 w-6 text-indigo-600" />,
      title: "Academic Integration",
      description:
        "Seamless integration with academic systems, supporting multiple academic years and trimesters.",
    },
    {
      icon: <Building className="h-6 w-6 text-red-600" />,
      title: "Enterprise Ready",
      description:
        "Scalable architecture designed for educational institutions of all sizes with comprehensive admin tools.",
    },
  ];

  const stats = [
    { label: "Universities Served", value: "50+" },
    { label: "Students Verified", value: "100K+" },
    { label: "Exams Monitored", value: "25K+" },
    { label: "Accuracy Rate", value: "99.8%" },
  ];

  const team = [
    {
      name: "Security & Authentication",
      description:
        "JWT-based authentication, role-based access control, audit logging",
      technologies: ["JWT", "bcrypt", "Role-based Access", "Audit Logs"],
    },
    {
      name: "Biometric Processing",
      description:
        "Facial recognition, enrollment management, verification algorithms",
      technologies: [
        "OpenCV",
        "Face Recognition",
        "ML Algorithms",
        "Image Processing",
      ],
    },
    {
      name: "Data Management",
      description: "Database design, API development, system integration",
      technologies: ["PostgreSQL", "FastAPI", "SQLAlchemy", "RESTful APIs"],
    },
    {
      name: "User Experience",
      description:
        "Responsive design, accessibility, user interface optimization",
      technologies: ["React", "TypeScript", "TailwindCSS", "shadcn/ui"],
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
              <Link to="/about" className="text-foreground font-medium">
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

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4">
            About BEVS
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Revolutionizing
            <span className="text-blue-600"> Examination Security</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            BEVS (Biometric Examination Verification System) is a cutting-edge
            platform that uses advanced facial recognition technology to ensure
            the integrity of academic examinations while providing comprehensive
            administrative tools for educational institutions.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Comprehensive Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our platform provides everything educational institutions need for
              secure, efficient, and reliable examination management.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="h-full">
                <CardHeader>
                  <div className="mb-4">{feature.icon}</div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Technology Excellence
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built with modern technologies and best practices to ensure
              reliability, security, and scalability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {team.map((area, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-xl">{area.name}</CardTitle>
                  <CardDescription>{area.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {area.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our Mission
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <CheckCircle className="h-8 w-8 text-green-600 mb-2" />
                  <CardTitle>Integrity</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Ensuring the highest standards of academic integrity through
                    reliable biometric verification technology.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CheckCircle className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle>Innovation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Continuously advancing examination security through
                    cutting-edge technology and user-centered design.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CheckCircle className="h-8 w-8 text-purple-600 mb-2" />
                  <CardTitle>Accessibility</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Making advanced examination security accessible to
                    educational institutions of all sizes and budgets.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of educational institutions worldwide who trust BEVS
            for their examination security needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login">
              <Button size="lg" className="w-full sm:w-auto">
                Access System
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/20 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Fingerprint className="h-6 w-6 text-blue-600" />
                <span className="text-lg font-bold">BEVS</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Revolutionizing examination security through advanced biometric
                technology.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link to="/about" className="hover:text-foreground">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/help" className="hover:text-foreground">
                    Help
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link to="/privacy" className="hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm">
                  <Github className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Mail className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Globe className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="text-center text-sm text-muted-foreground">
            © 2024 BEVS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
