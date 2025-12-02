import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getUser, clearAuth } from "@/lib/auth";
import { ChevronLeft, LogOut, Menu, User, Fingerprint } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { NotificationSystem } from "@/components/notifications/NotificationSystem";
import { MobileNav } from "@/components/layout/MobileNav";

interface HeaderProps {
  title?: string;
  onMenuClick?: () => void;
  showBackButton?: boolean;
  backTo?: string;
}

export function Header({
  title,
  onMenuClick,
  showBackButton = false,
  backTo = "/",
}: HeaderProps) {
  const user = getUser();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    clearAuth();
    navigate("/login");
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  const getPageTitle = () => {
    if (title) return title;

    // Extract title from route if not provided
    const path = location.pathname;
    if (path === "/") return "Dashboard";

    // Convert path like /admin-dashboard to "Admin Dashboard"
    return path
      .split("/")
      .filter(Boolean)
      .map((part) =>
        part
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" "),
      )
      .join(" / ");
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-primary px-4 md:px-6">
      <div className="flex flex-1 items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Mobile Navigation */}
          <MobileNav />

          {/* Desktop Menu Button */}
          {onMenuClick && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              className="hidden md:flex text-white hover:bg-primary-foreground/10"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          )}

          {showBackButton && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(backTo)}
              className="text-white hover:bg-primary-foreground/10"
            >
              <ChevronLeft className="h-6 w-6" />
              <span className="sr-only">Back</span>
            </Button>
          )}

          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <Fingerprint className="h-8 w-8 text-white" />
            <div>
              <h1 className="text-xl font-bold text-white">BEVS</h1>
              <p className="text-xs text-white/80 hidden md:block">
                {getPageTitle()}
              </p>
            </div>
          </div>
        </div>

        {/* Right side actions */}
        {user && (
          <div className="flex items-center gap-2">
            {/* Notification System */}
            <div className="hidden md:block">
              <NotificationSystem userId={user.id} />
            </div>

            {/* User Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full text-white hover:bg-primary-foreground/10"
                >
                  <Avatar className="h-8 w-8">
                    {user.profileImage ? (
                      <AvatarImage src={user.profileImage} alt={user.name} />
                    ) : null}
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground capitalize">
                      {user.role}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link
                    to="/profile"
                    className="flex w-full cursor-pointer items-center"
                  >
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
    </header>
  );
}
