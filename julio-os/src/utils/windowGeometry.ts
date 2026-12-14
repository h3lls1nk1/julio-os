import type { WindowState } from "../types/window";
import type { WorkspaceSize } from "../hooks/useWorkspaceSize";
import { getWindowBounds } from "./windowBounds";

export function getWindowGeometry(
  windowData: WindowState,
  workspace: WorkspaceSize,
) {
  const { isMaximized, snapped } = windowData;

  if (isMaximized) {
    return {
      size: {
        width: workspace.width,
        height: workspace.height,
      },
      position: {
        x: 0,
        y: 0,
      },
    };
  }

  if (snapped) {
    return {
      size: {
        width: workspace.width / 2,
        height: workspace.height,
      },
      position: {
        x: snapped === "right" ? workspace.width / 2 : 0,
        y: 0,
      },
    };
  }

  return getWindowBounds(windowData, workspace);
}
