import { useNotificationStore } from "../../stores/notificationStore";

import NotificationItem from "./NotificationItem";

import "./Notifications.css";

export default function NotificationContainer() {
    const notifications = useNotificationStore(
        (state) => state.notifications,
    );

    return (
        <div
            className="notification-container"
            aria-label="Notificaciones"
        >
            {notifications.map((notification) => (
                <NotificationItem
                    key={notification.id}
                    notification={notification}
                />
            ))}
        </div>
    );
}