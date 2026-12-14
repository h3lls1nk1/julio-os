import type { WindowState } from "../types/window";

interface WindowSelectorState {
  windows: WindowState[];
  activeWindowId: string | null;
}

export const selectHasExpandedWindow = (state: WindowSelectorState) => {
  return state.windows.some(
    (window) =>
      (window.isMaximized || window.snapped !== null) && !window.isMinimized,
  );
};

export const selectActiveWindow = (state: WindowSelectorState) => {
  return state.windows.find((window) => window.id === state.activeWindowId);
};
