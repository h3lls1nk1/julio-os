import type { WindowState } from "../types/window";
import type { WorkspaceSize } from "../hooks/useWorkspaceSize";

export function getWindowBounds(
  windowData: WindowState,
  workspace: WorkspaceSize,
) {
  const width = Math.min(windowData.size.width, workspace.width);

  const height = Math.min(windowData.size.height, workspace.height);

  const x = Math.max(
    0,
    Math.min(windowData.position.x, workspace.width - width),
  );

  const y = Math.max(
    0,
    Math.min(windowData.position.y, workspace.height - height),
  );

  return {
    size: { width, height },
    position: { x, y },
  };
}
