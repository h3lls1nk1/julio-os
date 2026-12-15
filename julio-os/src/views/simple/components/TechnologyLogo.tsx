import type { CSSProperties } from "react";

import { FaCode } from "react-icons/fa6";

import { technologyIcons } from "../../../config/technologyIcons";

interface TechnologyLogoProps {
    name: string;
    size?: number;
}

export default function TechnologyLogo({
    name,
    size = 28,
}: TechnologyLogoProps) {
    const config = technologyIcons[name];

    const Icon = config?.icon ?? FaCode;

    const style = {
        "--technology-color": config?.color ?? "#527634",
    } as CSSProperties;

    return (
        <span
            className="simple-technology-logo"
            style={style}
        >
            <Icon
                size={size}
                aria-hidden="true"
            />

            <span>{name}</span>
        </span>
    );
}