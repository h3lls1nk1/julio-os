import { create } from "zustand";

import type {
  SystemNotification,
  NotificationOptions,
} from "../types/notification";

interface NotificationStore {
  notifications: SystemNotification[];
  history: SystemNotification[];

  doNotDisturb: boolean;

  notify: (options: NotificationOptions) => void;

  dismissNotification: (id: string) => void;

  clearHistory: () => void;

  markAllAsRead: () => void;

  toggleDoNotDisturb: () => void;
}

const MAX_VISIBLE = 4;
const MAX_HISTORY = 50;
const DEFAULT_DURATION = 4500;

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [],
  history: [],

  doNotDisturb: false,

  notify: (options) => {
    const notification: SystemNotification = {
      id: crypto.randomUUID(),
      type: options.type ?? "info",
      title: options.title,
      message: options.message,
      application: options.application,
      createdAt: Date.now(),
      duration: options.duration ?? DEFAULT_DURATION,
      read: false,
    };

    set((state) => ({
      notifications: state.doNotDisturb
        ? state.notifications
        : [notification, ...state.notifications].slice(0, MAX_VISIBLE),

      history: [notification, ...state.history].slice(0, MAX_HISTORY),
    }));
  },

  dismissNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter(
        (notification) => notification.id !== id,
      ),
    }));
  },

  clearHistory: () => {
    set({
      history: [],
      notifications: [],
    });
  },

  markAllAsRead: () => {
    set((state) => ({
      history: state.history.map((notification) => ({
        ...notification,
        read: true,
      })),
    }));
  },

  toggleDoNotDisturb: () => {
    set((state) => ({
      doNotDisturb: !state.doNotDisturb,

      notifications: state.doNotDisturb ? state.notifications : [],
    }));
  },
}));
