import { useState } from "react";
import { RotateCcw, Power } from "lucide-react";
import { useSettingsStore } from "../../../stores/settingsStore";
import SettingsGroup from "../components/SettingsGroup";
import SettingsRow from "../components/SettingsRow";

export default function SystemSettings() {
  const reset = useSettingsStore((state) => state.resetSettings);
  const [message, setMessage] = useState("");

  function restore() {
    if (!window.confirm("¿Restablecer la apariencia, el escritorio y la accesibilidad? Las ventanas seguirán abiertas.")) return;
    reset();
    setMessage("Se han restaurado las preferencias originales.");
  }

  function restart() {
    if (!window.confirm("Se cerrarán las ventanas y las sesiones de terminal. ¿Reiniciar JulioOS?")) return;
    const url = new URL(window.location.href);
    url.searchParams.set("view", "desktop");
    url.hash = "";
    if (url.href === window.location.href) window.location.reload();
    else window.location.replace(url.href);
  }

  return (
    <>
      <SettingsGroup title="Preferencias locales"
        description="JulioOS guarda las preferencias en este navegador. No se sincronizan entre dispositivos.">
        <SettingsRow icon={RotateCcw} title="Restablecer preferencias"
          description="Recupera el tema claro, el acento verde y los ajustes iniciales.">
          <button type="button" className="settings-action" onClick={restore}>Restablecer</button>
        </SettingsRow>
        <SettingsRow icon={Power} title="Reiniciar JulioOS"
          description="Recarga el escritorio y conserva las preferencias guardadas.">
          <button type="button" className="settings-action" onClick={restart}>Reiniciar</button>
        </SettingsRow>
      </SettingsGroup>
      <p role="status">{message}</p>
    </>
  );
}
