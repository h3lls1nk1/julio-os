export type SnapZone = "left" | "right" | "top" | null;

const SNAP_THRESHOLD = 20;

export function detectSnapZone(
  x: number,
  y: number,
  bounds: DOMRect,
): SnapZone {
  if (y <= bounds.top + SNAP_THRESHOLD) {
    return "top";
  }

  if (bounds.width < 700) {
    return null;
  }

  if (x <= bounds.left + SNAP_THRESHOLD) {
    return "left";
  }

  if (x >= bounds.right - SNAP_THRESHOLD) {
    return "right";
  }

  return null;
}
