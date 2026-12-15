import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import "./Badge.css";

type BadgeVariant =
    | "default"
    | "success"
    | "warning"
    | "danger"
    | "info";

type BadgeSize = "small" | "medium";

interface BadgeProps {
    children: ReactNode;
    variant?: BadgeVariant;
    size?: BadgeSize;
    icon?: LucideIcon;
    dot?: boolean;
    rounded?: boolean;
}

export default function Badge({
    children,
    variant = "default",
    size = "medium",
    icon: Icon,
    dot = false,
    rounded = false,
}: BadgeProps) {
    return (
        <span
            className={[
                "ui-badge",
                `ui-badge-${variant}`,
                `ui-badge-${size}`,
                rounded ? "ui-badge-rounded" : "",
            ]
                .filter(Boolean)
                .join(" ")}
        >
            {dot && (
                <span
                    className="ui-badge-dot"
                    aria-hidden="true"
                />
            )}

            {Icon && (
                <Icon
                    size={size === "small" ? 13 : 15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
            )}

            {children}
        </span>
    );
}