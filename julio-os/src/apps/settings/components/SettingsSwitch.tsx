interface SettingsSwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
    disabled?: boolean;
}

export default function SettingsSwitch({
    checked,
    onChange,
    label,
    disabled = false,
}: SettingsSwitchProps) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-label={label}
            disabled={disabled}
            className={`settings-switch ${checked ? "settings-switch-active" : ""
                }`}
            onClick={() => onChange(!checked)}
        >
            <span className="settings-switch-thumb" />
        </button>
    );
}