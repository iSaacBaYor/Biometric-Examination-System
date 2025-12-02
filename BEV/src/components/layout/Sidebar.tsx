import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link, useLocation } from "react-router-dom";
import { getUser } from "@/lib/auth";
import {
  BarChart3,
  BookOpen,
  Users,
  UserPlus,
  FileText,
  Settings,
  User,
  Activity,
  CheckSquare,
  Calendar,
  Shield,
  LogOut,
  TrendingUp,
  Server,
  Home as HomeIcon,
  Fingerprint,
  UserCircle,
} from "lucide-react";

interface SidebarProps {
  className?: string;
  isOpen?: boolean;
}

export function Sidebar({ className, isOpen = false }: SidebarProps) {
  const location = useLocation();
  const user = getUser();
  const role = user?.role || "student";

  // Define navigation items based on user role
  const navigationItems = {
    admin: [
      { name: "Dashboard", href: "/admin/dashboard", icon: HomeIcon },
      { name: "Manage Exams", href: "/admin/exams", icon: Calendar },
      { name: "Verification Logs", href: "/admin/logs", icon: FileText },
      { name: "Students", href: "/admin/students", icon: Users },
      { name: "User Management", href: "/admin/users", icon: UserPlus },
      { name: "Reports", href: "/admin/reports", icon: BarChart3 },
      { name: "Settings", href: "/admin/settings", icon: Settings },
    ],
    invigilator: [
      { name: "Dashboard", href: "/invigilator/dashboard", icon: HomeIcon },
      {
        name: "Verify Students",
        href: "/invigilator/verify",
        icon: Fingerprint,
      },
      { name: "Exam Schedule", href: "/invigilator/schedule", icon: Calendar },
      { name: "Verification Logs", href: "/invigilator/logs", icon: FileText },
    ],
    student: [
      { name: "Dashboard", href: "/student/dashboard", icon: HomeIcon },
      {
        name: "Course Registration",
        href: "/student/register",
        icon: BookOpen,
      },
      { name: "My Exams", href: "/student/exams", icon: Calendar },
      {
        name: "Biometric Setup",
        href: "/student/biometrics",
        icon: Fingerprint,
      },
      { name: "Profile", href: "/student/profile", icon: UserCircle },
    ],
  };

  const items = navigationItems[role] || navigationItems.student;

  return (
    <div
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-background transition-transform lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full",
        className,
      )}
    >
      <div className="flex h-16 items-center border-b px-6">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <Fingerprint className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold">BEVS</span>
        </Link>
      </div>
      <ScrollArea className="flex-1 pt-3">
        <nav className="grid gap-1 px-2">
          {items.map((item) => (
            <Button
              key={item.name}
              variant={location.pathname === item.href ? "secondary" : "ghost"}
              className={cn(
                "flex h-10 items-center justify-start gap-2 px-4",
                location.pathname === item.href
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground",
              )}
              asChild
            >
              <Link to={item.href}>
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            </Button>
          ))}
        </nav>
      </ScrollArea>
      <div className="mt-auto border-t p-4">
        <Link to="/login" onClick={() => localStorage.clear()}>
          <Button variant="outline" className="w-full justify-start gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </Link>
      </div>
    </div>
  );
}
