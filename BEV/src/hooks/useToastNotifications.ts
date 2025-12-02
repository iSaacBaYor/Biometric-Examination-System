import { useCallback } from "react";
import { useToast } from "@/hooks/use-toast";

export interface ToastNotificationData {
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  action?: {
    label: string;
    url: string;
  };
}

export function useToastNotifications() {
  // Completely disabled to prevent React child object errors
  const showNotification = useCallback(
    (notification: ToastNotificationData) => {
      console.log("🚫 Toast notification disabled:", {
        title: notification.title,
        message: notification.message,
        type: notification.type,
      });

      // Only use browser notifications as safe fallback
      try {
        if ("Notification" in window && Notification.permission === "granted") {
          const browserNotification = new Notification(notification.title, {
            body: notification.message,
            icon: "/favicon.ico",
            tag: `notification-${Date.now()}`,
          });

          if (notification.action) {
            browserNotification.onclick = () => {
              window.focus();
              window.location.href = notification.action!.url;
              browserNotification.close();
            };
          }

          setTimeout(() => {
            browserNotification.close();
          }, 8000);
        }
      } catch (error) {
        console.error("Browser notification failed:", error);
      }
    },
    [], // No dependencies to prevent any toast-related issues
  );

  const showSuccess = useCallback(
    (
      title: string,
      message: string,
      action?: { label: string; url: string },
    ) => {
      console.log("✅ SUCCESS:", title, message);
      showNotification({ title, message, type: "success", action });
    },
    [showNotification],
  );

  const showError = useCallback(
    (
      title: string,
      message: string,
      action?: { label: string; url: string },
    ) => {
      console.error("❌ ERROR:", title, message);
      showNotification({ title, message, type: "error", action });
    },
    [showNotification],
  );

  const showWarning = useCallback(
    (
      title: string,
      message: string,
      action?: { label: string; url: string },
    ) => {
      console.warn("⚠️  WARNING:", title, message);
      showNotification({ title, message, type: "warning", action });
    },
    [showNotification],
  );

  const showInfo = useCallback(
    (
      title: string,
      message: string,
      action?: { label: string; url: string },
    ) => {
      console.info("ℹ️  INFO:", title, message);
      showNotification({ title, message, type: "info", action });
    },
    [showNotification],
  );

  return {
    showNotification,
    showSuccess,
    showError,
    showWarning,
    showInfo,
  };
}
