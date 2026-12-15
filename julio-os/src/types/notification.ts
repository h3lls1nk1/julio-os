export type NotificationType = "success" | "info" | "warning" | "error";

export interface SystemNotification {
  id: string;
  type: NotificationType;
  title: string;
  message?: string;
  application?: string;
  createdAt: number;
  duration: number;
  read: boolean;
}

export interface NotificationOptions {
  type?: NotificationType;
  title: string;
  message?: string;
  application?: string;
  duration?: number;
}
