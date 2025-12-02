import React, { useEffect, useState, useCallback } from "react";
import { notificationService, NotificationData } from "@/services/websocket";
import { useToastNotifications } from "@/hooks/useToastNotifications";

export interface NotificationState {
  notifications: NotificationData[];
  unreadCount: number;
  isConnected: boolean;
}

export function useNotifications(userId?: string) {
  const { showNotification } = useToastNotifications();
  const [isMounted, setIsMounted] = useState(false);
  const [state, setState] = useState<NotificationState>({
    notifications: [],
    unreadCount: 0,
    isConnected: false,
  });

  // Track component mounting
  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  const addNotification = useCallback(
    (notification: NotificationData) => {
      setState((prev) => ({
        ...prev,
        notifications: [notification, ...prev.notifications].slice(0, 50), // Keep last 50
        unreadCount: prev.unreadCount + 1,
      }));

      // Only show toast if component is mounted and React is ready
      if (!isMounted) {
        console.log("Skipping toast - component not mounted yet");
        return;
      }

      // Temporarily disable toast notifications to prevent React child errors
      console.log("📱 Notification (disabled):", {
        title: notification.title,
        message: notification.message,
        type: notification.type,
      });

      // Only show browser notifications if available
      try {
        if (
          "Notification" in window &&
          Notification.permission === "granted" &&
          document.hidden
        ) {
          new Notification(notification.title, {
            body: notification.message,
            icon: "/favicon.ico",
          });
        }
      } catch (error) {
        console.error("Failed to show browser notification:", error);
      }

      // Show browser notification if permission granted
      if (
        "Notification" in window &&
        Notification.permission === "granted" &&
        document.hidden
      ) {
        new Notification(notification.title, {
          body: notification.message,
          icon: "/favicon.ico",
          tag: notification.id,
        });
      }
    },
    [showNotification, isMounted],
  );

  const markAsRead = useCallback((notificationId: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notificationId ? { ...n, read: true } : n,
      ),
      unreadCount: Math.max(0, prev.unreadCount - 1),
    }));
  }, []);

  const markAllAsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    }));
  }, []);

  const clearNotifications = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: [],
      unreadCount: 0,
    }));
  }, []);

  const requestNotificationPermission = useCallback(async () => {
    if ("Notification" in window && Notification.permission === "default") {
      const permission = await Notification.requestPermission();
      return permission === "granted";
    }
    return Notification.permission === "granted";
  }, []);

  useEffect(() => {
    // Connect to notification service
    notificationService.connect(userId);

    // Set up event listeners
    const handleNotification = (notification: NotificationData) => {
      addNotification(notification);
    };

    const handleConnectionStatus = (status: { connected: boolean }) => {
      setState((prev) => ({
        ...prev,
        isConnected: status.connected,
      }));
    };

    notificationService.on("notification", handleNotification);
    notificationService.on("connection_status", handleConnectionStatus);

    // Request notification permission on first load
    requestNotificationPermission();

    return () => {
      notificationService.off("notification", handleNotification);
      notificationService.off("connection_status", handleConnectionStatus);
    };
  }, [userId, addNotification, requestNotificationPermission]);

  // Join role-specific rooms
  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    if (userRole && notificationService.isConnected) {
      notificationService.joinRoom(`role_${userRole}`);
      if (userId) {
        notificationService.joinRoom(`user_${userId}`);
      }
    }
  }, [userId, state.isConnected]);

  return {
    ...state,
    markAsRead,
    markAllAsRead,
    clearNotifications,
    requestNotificationPermission,
  };
}

// Hook for system events
export function useSystemEvents() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    const handleSystemEvent = (event: any) => {
      setEvents((prev) => [event, ...prev].slice(0, 100));
    };

    notificationService.on("system_event", handleSystemEvent);

    return () => {
      notificationService.off("system_event", handleSystemEvent);
    };
  }, []);

  return events;
}

// Hook for real-time data updates
export function useRealTimeUpdates() {
  const [examUpdates, setExamUpdates] = useState<any[]>([]);
  const [verificationUpdates, setVerificationUpdates] = useState<any[]>([]);
  const [userActivity, setUserActivity] = useState<any[]>([]);

  useEffect(() => {
    const handleExamUpdate = (data: any) => {
      setExamUpdates((prev) => [data, ...prev].slice(0, 50));
    };

    const handleVerificationUpdate = (data: any) => {
      setVerificationUpdates((prev) => [data, ...prev].slice(0, 50));
    };

    const handleUserActivity = (data: any) => {
      setUserActivity((prev) => [data, ...prev].slice(0, 100));
    };

    notificationService.on("exam_update", handleExamUpdate);
    notificationService.on("verification_update", handleVerificationUpdate);
    notificationService.on("user_activity", handleUserActivity);

    return () => {
      notificationService.off("exam_update", handleExamUpdate);
      notificationService.off("verification_update", handleVerificationUpdate);
      notificationService.off("user_activity", handleUserActivity);
    };
  }, []);

  return {
    examUpdates,
    verificationUpdates,
    userActivity,
  };
}
