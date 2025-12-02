import { io, Socket } from "socket.io-client";

export interface NotificationData {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: Date;
  userId?: string;
  action?: {
    label: string;
    url: string;
  };
}

export interface SystemEvent {
  type:
    | "user_login"
    | "exam_started"
    | "verification_completed"
    | "system_alert";
  data: any;
  timestamp: Date;
}

class WebSocketService {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private listeners: Map<string, Function[]> = new Map();

  connect(userId?: string) {
    if (this.socket?.connected) {
      return;
    }

    // In production, this would be your actual WebSocket server URL
    const wsUrl = import.meta.env.VITE_WS_URL || "ws://localhost:8000";

    this.socket = io(wsUrl, {
      auth: {
        userId,
        token: localStorage.getItem("token"),
      },
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: this.maxReconnectAttempts,
      reconnectionDelay: this.reconnectDelay,
    });

    this.setupEventListeners();
  }

  private setupEventListeners() {
    if (!this.socket) return;

    this.socket.on("connect", () => {
      console.log("✅ WebSocket connected");
      this.reconnectAttempts = 0;
      this.emit("connection_status", { connected: true });
    });

    this.socket.on("disconnect", (reason) => {
      console.log("❌ WebSocket disconnected:", reason);
      this.emit("connection_status", { connected: false, reason });
    });

    this.socket.on("connect_error", (error) => {
      console.error("WebSocket connection error:", error);
      this.reconnectAttempts++;

      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        this.emit("connection_failed", {
          error: "Max reconnection attempts reached",
        });
      }
    });

    // Real-time notifications
    this.socket.on("notification", (data: NotificationData) => {
      this.emit("notification", data);
    });

    // System events
    this.socket.on("system_event", (data: SystemEvent) => {
      this.emit("system_event", data);
    });

    // Exam updates
    this.socket.on("exam_update", (data: any) => {
      this.emit("exam_update", data);
    });

    // Verification status updates
    this.socket.on("verification_update", (data: any) => {
      this.emit("verification_update", data);
    });

    // User activity updates
    this.socket.on("user_activity", (data: any) => {
      this.emit("user_activity", data);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
    this.listeners.clear();
  }

  // Send a message to the server
  send(event: string, data: any) {
    if (this.socket?.connected) {
      this.socket.emit(event, data);
    } else {
      console.warn("WebSocket not connected. Message not sent:", {
        event,
        data,
      });
    }
  }

  // Subscribe to events
  on(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  // Unsubscribe from events
  off(event: string, callback?: Function) {
    if (!callback) {
      this.listeners.delete(event);
      return;
    }

    const callbacks = this.listeners.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  // Emit events to subscribers
  private emit(event: string, data: any) {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach((callback) => callback(data));
    }
  }

  // Get connection status
  get isConnected(): boolean {
    return this.socket?.connected || false;
  }

  // Join a room (for role-based notifications)
  joinRoom(room: string) {
    this.send("join_room", { room });
  }

  // Leave a room
  leaveRoom(room: string) {
    this.send("leave_room", { room });
  }
}

// Singleton instance
export const wsService = new WebSocketService();

// Mock WebSocket for development/testing
class MockWebSocketService {
  private listeners: Map<string, Function[]> = new Map();
  private connected = false;

  connect(userId?: string) {
    setTimeout(() => {
      this.connected = true;
      this.emit("connection_status", { connected: true });

      // Simulate some notifications
      this.simulateNotifications();
    }, 1000);
  }

  disconnect() {
    this.connected = false;
    this.listeners.clear();
  }

  send(event: string, data: any) {
    console.log("Mock WebSocket send:", { event, data });
  }

  on(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  off(event: string, callback?: Function) {
    if (!callback) {
      this.listeners.delete(event);
      return;
    }

    const callbacks = this.listeners.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  private emit(event: string, data: any) {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach((callback) => callback(data));
    }
  }

  get isConnected(): boolean {
    return this.connected;
  }

  joinRoom(room: string) {
    console.log("Mock join room:", room);
  }

  leaveRoom(room: string) {
    console.log("Mock leave room:", room);
  }

  private simulateNotifications() {
    // Temporarily disable mock notifications to prevent React child object errors
    // This will be re-enabled once the toast action issue is fully resolved
    console.log(
      "Mock notifications disabled to prevent React child object errors",
    );

    // Uncomment below when toast actions are fixed:
    /*
    const notifications: NotificationData[] = [
      {
        id: "1",
        title: "New Exam Scheduled",
        message: "Physics Midterm has been scheduled for tomorrow at 9:00 AM",
        type: "info",
        timestamp: new Date(),
        // Remove action temporarily
        // action: { label: "View Details", url: "/admin/exams" },
      },
      {
        id: "2",
        title: "Verification Complete",
        message: "Student ID 12345 has completed biometric verification",
        type: "success",
        timestamp: new Date(),
      },
      {
        id: "3",
        title: "System Update",
        message: "System maintenance scheduled for tonight at 2:00 AM",
        type: "warning",
        timestamp: new Date(),
      },
    ];

    setTimeout(() => {
      notifications.forEach((notification, index) => {
        setTimeout(
          () => {
            this.emit("notification", notification);
          },
          (index + 1) * 5000,
        );
      });
    }, 5000);
    */
  }
}

// Use mock service in development
export const notificationService = import.meta.env.DEV
  ? new MockWebSocketService()
  : wsService;
