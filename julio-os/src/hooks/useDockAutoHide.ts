import { useSettingsStore } from "../stores/settingsStore";
import { useWindowStore } from "../stores/windowStore";
import { selectHasExpandedWindow } from "../stores/windowSelectors";

export function useDockAutoHide() {
  const enabled = useSettingsStore((state) => state.settings.autoHideDock);
  const expanded = useWindowStore(selectHasExpandedWindow);
  return enabled && expanded;
}
