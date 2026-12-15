import { useEffect, useState } from "react";

import {
    CircleCheck,
    Info,
    TriangleAlert,
    CircleX,
    X,
} from "lucide-react";

import type {
    SystemNotification,
} from "../../types/notification";

import { useNotificationStore } from "../../stores/notificationStore";

const notificationIcons = {
    success: CircleCheck,
    info: Info,
    warning: TriangleAlert,
    error: CircleX,
};

interface NotificationItemProps {
    notification: SystemNotification;
}

export default function NotificationItem({
    notification,
}: NotificationItemProps) {
    const dismissNotification = useNotificationStore(
        (state) => state.dismissNotification,
    );

    const [closing, setClosing] = useState(false);

    const [paused, setPaused] = useState(false);

    const Icon = notificationIcons[notification.type];

    useEffect(() => {
        if (paused || closing || notification.duration <= 0) {
            return;
        }

        const timer = window.setTimeout(() => {
            setClosing(true);
        }, notification.duration);

        return () => window.clearTimeout(timer);
    }, [notification.duration, paused, closing]);

    useEffect(() => {
        if (!closing) return;

        const timer = window.setTimeout(() => {
            dismissNotification(notification.id);
        }, 220);

        return () => window.clearTimeout(timer);
    }, [closing, dismissNotification, notification.id]);

    return (
        <article
            className={[
                "notification-item",
                `notification-${notification.type}`,
                closing ? "notification-closing" : "",
            ].join(" ")}
            role={
                notification.type === "error"
                    ? "alert"
                    : "status"
            }
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            <div className="notification-icon">
                <Icon size={22} strokeWidth={1.8} />
            </div>

            <div className="notification-content">
                {notification.application && (
                    <span className="notification-application">
                        {notification.application}
                    </span>
                )}

                <h3>{notification.title}</h3>

                {notification.message && (
                    <p>{notification.message}</p>
                )}
            </div>

            <button
                type="button"
                className="notification-close"
                aria-label="Cerrar notificación"
                onClick={() => setClosing(true)}
            >
                <X size={17} />
            </button>
        </article>
    );
}