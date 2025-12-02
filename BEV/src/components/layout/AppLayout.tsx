import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { AuthGuard } from "./AuthGuard";
import { UserRole } from "@/types";

interface AppLayoutProps {
  allowedRoles?: UserRole[];
  requireAuth?: boolean;
  showSidebar?: boolean;
}

export function AppLayout({
  allowedRoles,
  requireAuth = true,
  showSidebar = true,
}: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar when route changes
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const pageContent = (
    <div className="flex min-h-screen flex-col">
      {showSidebar && <Sidebar isOpen={sidebarOpen} />}
      <div className={`flex flex-1 flex-col ${showSidebar ? "lg:pl-64" : ""}`}>
        <Header onMenuClick={showSidebar ? toggleSidebar : undefined} />
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
      {/* Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );

  // If authentication is required, wrap the content in AuthGuard
  if (requireAuth) {
    return <AuthGuard allowedRoles={allowedRoles}>{pageContent}</AuthGuard>;
  }

  // Otherwise, just render the content
  return pageContent;
}
