import { useWindowStore } from "../stores/windowStore";
import { detectSnapZone } from "../utils/windowSnap";

export function useWindowSnap(windowId: string) {
  const setSnapZone = useWindowStore((state) => state.setSnapZone);
  const snapWindow = useWindowStore((state) => state.snapWindow);
  const toggleMaximize = useWindowStore((state) => state.toggleMaximize);

  const updateSnapPreview = (x: number, y: number) => {
    const workspace = document.querySelector(".window-manager");

    if (!workspace) return;

    const bounds = workspace.getBoundingClientRect();
    const zone = detectSnapZone(x, y, bounds);

    setSnapZone(zone);
  };

  const clearSnapPreview = () => {
    setSnapZone(null);
  };

  const applySnap = (): boolean => {
    const zone = useWindowStore.getState().snapZone;

    if (!zone) return false;

    if (zone === "top") {
      toggleMaximize(windowId);
    } else {
      snapWindow(windowId, zone);
    }

    return true;
  };

  return {
    updateSnapPreview,
    clearSnapPreview,
    applySnap,
  };
}
