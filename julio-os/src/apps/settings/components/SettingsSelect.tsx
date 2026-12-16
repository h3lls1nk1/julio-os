import { ChevronDown } from "lucide-react";

interface SelectOption<T extends string> {
    value: T;
    label: string;
}

interface SettingsSelectProps<T extends string> {
    value: T;
    options: readonly SelectOption<T>[];
    onChange: (value: T) => void;
    label: string;
    disabled?: boolean;
}

export default function SettingsSelect<T extends string>({
    value,
    options,
    onChange,
    label,
    disabled = false,
}: SettingsSelectProps<T>) {
    return (
        <div className="settings-select-wrapper">

            <select
                className="settings-select"
                value={value}
                disabled={disabled}
                aria-label={label}
                onChange={(event) => {
                    const selected = options.find(
                        (option) => option.value === event.target.value,
                    );

                    if (selected) {
                        onChange(selected.value);
                    }
                }}
            >
                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                    >
                        {option.label}
                    </option>
                ))}
            </select>

            <ChevronDown
                size={17}
                strokeWidth={1.7}
                aria-hidden="true"
            />

        </div>
    );
}