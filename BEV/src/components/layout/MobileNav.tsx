import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Menu,
  Home,
  User,
  Calendar,
  Shield,
  BarChart3,
  Settings,
  LogOut,
  Fingerprint,
  Users,
  BookOpen,
  Clock,
  AlertCircle,
} from "lucide-react";
import { getUser, clearAuth } from "@/lib/auth";
import { useNotifications } from "@/hooks/useNotifications";
import { ConnectionStatus } from "@/components/notifications/NotificationSystem";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const user = getUser();
  const { unreadCount } = useNotifications();
  const location = useLocation();
  const navigate = useNavigate();

  const getNavigationItems = () => {
    const role = user?.role || "student";

    const commonItems = [
      { icon: Home, label: "Dashboard", path: `/${role}/dashboard` },
      { icon: User, label: "Profile", path: "/profile" },
    ];

    const roleSpecificItems: Record<string, any[]> = {
      admin: [
        { icon: Users, label: "Students", path: "/admin/students" },
        { icon: BookOpen, label: "Exams", path: "/admin/exams" },
        { icon: BarChart3, label: "Reports", path: "/admin/reports" },
        {
          icon: BarChart3,
          label: "Analytics",
          path: "/admin/advanced-analytics",
        },
        { icon: Settings, label: "Settings", path: "/admin/settings" },
        { icon: Clock, label: "Logs", path: "/admin/logs" },
        { icon: AlertCircle, label: "System Status", path: "/admin/status" },
      ],
      student: [
        {
          icon: BookOpen,
          label: "Course Registration",
          path: "/student/registration",
        },
        { icon: Calendar, label: "Exams", path: "/student/exams" },
        {
          icon: Fingerprint,
          label: "Biometric Setup",
          path: "/student/biometric",
        },
      ],
      invigilator: [
        { icon: Shield, label: "Verify Student", path: "/invigilator/verify" },
        { icon: Calendar, label: "Schedule", path: "/invigilator/schedule" },
        { icon: Clock, label: "Logs", path: "/invigilator/logs" },
      ],
    };

    return [...commonItems, ...(roleSpecificItems[role] || [])];
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  const handleLogout = () => {
    clearAuth();
    navigate("/login");
    setIsOpen(false);
  };

  const navigationItems = getNavigationItems();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden relative">
          <Menu className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs"
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="w-80">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Fingerprint className="h-6 w-6 text-primary" />
            BEVS
          </SheetTitle>
          <SheetDescription>
            SDD UBIDS Biometric Examination Verification System
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-4">
          {/* User Info */}
          <div className="rounded-lg bg-muted p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{user?.name || "User"}</p>
                <p className="text-sm text-muted-foreground capitalize">
                  {user?.role || "Student"}
                </p>
              </div>
              {user?.role === "admin" && (
                <Badge variant="secondary" className="text-xs">
                  Admin
                </Badge>
              )}
            </div>
          </div>

          {/* Connection Status */}
          <div className="flex items-center justify-between p-2">
            <span className="text-sm text-muted-foreground">Status</span>
            <ConnectionStatus />
          </div>

          <Separator />

          {/* Navigation Items */}
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Button
                  key={item.path}
                  variant={isActive ? "secondary" : "ghost"}
                  className="w-full justify-start gap-3"
                  onClick={() => handleNavigation(item.path)}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                  {item.path === "/admin/advanced-analytics" && (
                    <Badge variant="outline" className="ml-auto text-xs">
                      New
                    </Badge>
                  )}
                </Button>
              );
            })}
          </nav>

          <Separator />

          {/* Quick Actions */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-muted-foreground">
              Quick Actions
            </h4>
            {user?.role === "student" && (
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
                onClick={() => handleNavigation("/verify/biometric")}
              >
                <Fingerprint className="h-4 w-4" />
                Biometric Verification
              </Button>
            )}
            {user?.role === "admin" && (
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
                onClick={() => handleNavigation("/admin/advanced-analytics")}
              >
                <BarChart3 className="h-4 w-4" />
                View Analytics
              </Button>
            )}
          </div>

          <Separator />

          {/* Logout */}
          <Button
            variant="outline"
            className="w-full justify-start gap-3 text-red-600 hover:text-red-700 hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>

        {/* App Info */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="text-center text-xs text-muted-foreground">
            <p>BEVS Mobile v1.0.0</p>
            <p>© 2024 SDD UBIDS</p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// Mobile-optimized dashboard widget
export function MobileDashboardWidget({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "primary",
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: any;
  color?: "primary" | "success" | "warning" | "destructive";
}) {
  const colorClasses = {
    primary: "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400",
    success: "bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400",
    warning:
      "bg-yellow-50 text-yellow-600 dark:bg-yellow-950 dark:text-yellow-400",
    destructive: "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400",
  };

  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div className={`rounded-full p-3 ${colorClasses[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

// Mobile-optimized quick action button
export function MobileQuickAction({
  title,
  description,
  icon: Icon,
  onClick,
  disabled = false,
}: {
  title: string;
  description: string;
  icon: any;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <Button
      variant="outline"
      className="h-auto p-4 flex flex-col items-start gap-2 text-left"
      onClick={onClick}
      disabled={disabled}
    >
      <div className="flex items-center gap-3 w-full">
        <div className="rounded-full bg-primary/10 p-2">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <p className="font-medium">{title}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </Button>
  );
}
