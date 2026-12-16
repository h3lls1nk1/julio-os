import { useState } from "react";

import { Building2 } from "lucide-react";

import type { LucideIcon } from "lucide-react";

import "./OrganizationLogo.css";

interface OrganizationLogoProps {
    logo?: string;
    fallback?: LucideIcon;
}

export default function OrganizationLogo({
    logo,
    fallback: Fallback = Building2,
}: OrganizationLogoProps) {
    const [failedLogo, setFailedLogo] =
        useState<string | null>(null);

    if (!logo || failedLogo === logo) {
        return (
            <span className="organization-logo-fallback">
                <Fallback
                    size={22}
                    strokeWidth={1.6}
                    aria-hidden="true"
                />
            </span>
        );
    }

    return (
        <span className="organization-logo">
            <img
                src={`${import.meta.env.BASE_URL}${logo}`}
                alt=""
                loading="lazy"
                draggable={false}
                onError={() => setFailedLogo(logo)}
            />
        </span>
    );
}