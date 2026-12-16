import { Shell } from "lucide-react";
import { system } from "../../../config/system";
import { profile } from "../../../data/profile";
import { useSettingsStore } from "../../../stores/settingsStore";
import { accentColors, themeOptions } from "../../../config/themes";
import SettingsGroup from "../components/SettingsGroup";
import SettingsRow from "../components/SettingsRow";

export default function AboutSettings() {
  const { theme, accentColor } = useSettingsStore((state) => state.settings);
  const themeName = themeOptions.find((option) => option.id === theme)?.label;
  return (
    <>
      <div className="settings-signature">
        <Shell size={46} strokeWidth={1.4} aria-hidden="true" />
        <div>
          <strong>{system.name}</strong>
          <p>Un escritorio web creado en Galicia por {profile.fullName}.</p>
        </div>
      </div>
      <SettingsGroup title="JulioOS">
        <SettingsRow title="Versión">{system.version}</SettingsRow>
        <SettingsRow title="Gestor de ventanas">{system.windowManager}</SettingsRow>
        <SettingsRow title="Terminal">{system.shell}</SettingsRow>
        <SettingsRow title="Apariencia">
          {themeName} · {accentColors[accentColor]?.label}
        </SettingsRow>
      </SettingsGroup>
      <SettingsGroup title="Desarrollo">
        <SettingsRow title="Tecnologías" description="React, TypeScript, Vite, Zustand y React Rnd">
          <a className="settings-action" href={profile.github}
            target="_blank" rel="noopener noreferrer">Perfil de GitHub</a>
        </SettingsRow>
      </SettingsGroup>
    </>
  );
}
