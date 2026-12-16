import { AppWindow, PanelsTopLeft, Sparkles } from "lucide-react";
import { useSettingsStore } from "../../../stores/settingsStore";
import SettingsGroup from "../components/SettingsGroup";
import SettingsRow from "../components/SettingsRow";
import SettingsSwitch from "../components/SettingsSwitch";

export default function DesktopSettings() {
  const { settings, updateSetting } = useSettingsStore();

  return (
    <>
      <SettingsGroup title="Inicio">
        <SettingsRow icon={PanelsTopLeft} title="Mostrar Bienvenida al iniciar"
          description="Se aplicará la próxima vez que entres en el escritorio.">
          <SettingsSwitch label="Mostrar Bienvenida al iniciar"
            checked={settings.showWelcomeOnStartup}
            onChange={(value) => updateSetting("showWelcomeOnStartup", value)} />
        </SettingsRow>
      </SettingsGroup>
      <SettingsGroup title="Dock y ventanas">
        <SettingsRow icon={AppWindow} title="Ocultar el dock automáticamente"
          description="Al maximizar o ajustar una ventana, acerca el puntero al borde inferior para ver el dock.">
          <SettingsSwitch label="Ocultar el dock automáticamente"
            checked={settings.autoHideDock}
            onChange={(value) => updateSetting("autoHideDock", value)} />
        </SettingsRow>
        <SettingsRow icon={Sparkles} title="Animar la apertura de ventanas"
          disabled={settings.reducedMotion}
          description={settings.reducedMotion
            ? "Desactiva Reducir movimiento en Accesibilidad para cambiar esta opción."
            : "Se respetará también la preferencia de movimiento del dispositivo."}>
          <SettingsSwitch label="Animar la apertura de ventanas"
            disabled={settings.reducedMotion}
            checked={settings.windowAnimations && !settings.reducedMotion}
            onChange={(value) => updateSetting("windowAnimations", value)} />
        </SettingsRow>
      </SettingsGroup>
    </>
  );
}
