import React, { useState, useCallback } from "react";
import SafeNotification, { SafeNotificationData } from "./SafeNotification";

interface SafeNotificationManagerProps {
  children: React.ReactNode;
}

interface NotificationContextType {
  showNotification: (notification: Omit<SafeNotificationData, "id">) => void;
  showSuccess: (title: string, message: string) => void;
  showError: (title: string, message: string) => void;
  showWarning: (title: string, message: string) => void;
  showInfo: (title: string, message: string) => void;
}

export const SafeNotificationContext = React.createContext<
  NotificationContextType | undefined
>(undefined);

export const SafeNotificationManager: React.FC<
  SafeNotificationManagerProps
> = ({ children }) => {
  const [notifications, setNotifications] = useState<SafeNotificationData[]>(
    [],
  );

  const showNotification = useCallback(
    (notification: Omit<SafeNotificationData, "id">) => {
      const id = `notification-${Date.now()}-${Math.random()}`;
      const newNotification: SafeNotificationData = {
        ...notification,
        id,
      };

      setNotifications((prev) => [...prev, newNotification]);

      // Auto-remove after duration
      setTimeout(() => {
        setNotifications((prev) =>
          prev.filter((n) => n.id !== newNotification.id),
        );
      }, notification.duration || 5000);
    },
    [],
  );

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const showSuccess = useCallback(
    (title: string, message: string) => {
      showNotification({ title, message, type: "success" });
    },
    [showNotification],
  );

  const showError = useCallback(
    (title: string, message: string) => {
      showNotification({ title, message, type: "error", duration: 8000 });
    },
    [showNotification],
  );

  const showWarning = useCallback(
    (title: string, message: string) => {
      showNotification({ title, message, type: "warning" });
    },
    [showNotification],
  );

  const showInfo = useCallback(
    (title: string, message: string) => {
      showNotification({ title, message, type: "info" });
    },
    [showNotification],
  );

  const contextValue: NotificationContextType = {
    showNotification,
    showSuccess,
    showError,
    showWarning,
    showInfo,
  };

  return (
    <SafeNotificationContext.Provider value={contextValue}>
      {children}
      {/* Render notifications */}
      <div className="fixed top-0 right-0 z-50 space-y-2 p-4">
        {notifications.map((notification, index) => (
          <div
            key={notification.id}
            style={{ transform: `translateY(${index * 80}px)` }}
          >
            <SafeNotification
              notification={notification}
              onClose={() => removeNotification(notification.id)}
            />
          </div>
        ))}
      </div>
    </SafeNotificationContext.Provider>
  );
};

export const useSafeNotifications = () => {
  const context = React.useContext(SafeNotificationContext);
  if (context === undefined) {
    // Fallback when context is not available
    return {
      showNotification: (notification: any) =>
        console.log("📱 Safe notification:", notification),
      showSuccess: (title: string, message: string) =>
        console.log("✅ SUCCESS:", title, message),
      showError: (title: string, message: string) =>
        console.error("❌ ERROR:", title, message),
      showWarning: (title: string, message: string) =>
        console.warn("⚠️ WARNING:", title, message),
      showInfo: (title: string, message: string) =>
        console.info("ℹ️ INFO:", title, message),
    };
  }
  return context;
};
