import { useRef } from "react";
import type { PointerEvent } from "react";
import type { WindowState } from "../types/window";
import { useWindowStore } from "../stores/windowStore";
import { useWindowSnap } from "./useWindowSnap";

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  ratioX: number;
  offsetY: number;
  dragging: boolean;
}

const DRAG_THRESHOLD = 6;

export function useWindowDrag(windowData: WindowState) {
  const moveWindow = useWindowStore((state) => state.moveWindow);
  const snapWindow = useWindowStore((state) => state.snapWindow);
  const toggleMaximize = useWindowStore((state) => state.toggleMaximize);

  const { updateSnapPreview, clearSnapPreview, applySnap } = useWindowSnap(
    windowData.id,
  );

  const dragStart = useRef<DragState | null>(null);

  const { isMaximized, snapped } = windowData;

  const isAdjusted = isMaximized || snapped !== null;

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (!isAdjusted || event.button !== 0) return;

    if (!event.isPrimary) return;

    if ((event.target as HTMLElement).closest(".window-controls")) return;

    const rect = event.currentTarget.getBoundingClientRect();

    dragStart.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      ratioX: (event.clientX - rect.left) / rect.width,
      offsetY: event.clientY - rect.top,
      dragging: false,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const drag = dragStart.current;

    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;

    if (!drag.dragging) {
      if (Math.hypot(deltaX, deltaY) < DRAG_THRESHOLD) return;

      drag.dragging = true;

      if (isMaximized) {
        toggleMaximize(windowData.id);
      } else {
        snapWindow(windowData.id, null);
      }
    }

    const workspace = event.currentTarget.closest(".window-manager");

    if (!workspace) return;

    const bounds = workspace.getBoundingClientRect();

    const width = Math.min(windowData.size.width, bounds.width);
    const height = Math.min(windowData.size.height, bounds.height);

    const x = event.clientX - bounds.left - width * drag.ratioX;
    const y = event.clientY - bounds.top - drag.offsetY;

    const constrainedX = Math.max(0, Math.min(x, bounds.width - width));

    const constrainedY = Math.max(0, Math.min(y, bounds.height - height));

    moveWindow(windowData.id, constrainedX, constrainedY);

    updateSnapPreview(event.clientX, event.clientY);
  };

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    const drag = dragStart.current;

    if (!drag || drag.pointerId !== event.pointerId) return;

    if (drag.dragging && event.type === "pointerup") {
      applySnap();
    }

    clearSnapPreview();
    dragStart.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleLostPointerCapture = (event: PointerEvent<HTMLElement>) => {
    if (dragStart.current?.pointerId !== event.pointerId) return;

    dragStart.current = null;
    clearSnapPreview();
  };

  return {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleLostPointerCapture,
  };
}
