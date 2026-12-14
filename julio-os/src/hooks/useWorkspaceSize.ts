import { useLayoutEffect, useRef, useState } from "react";

export interface WorkspaceSize {
  width: number;
  height: number;
}

export function useWorkspaceSize() {
  const workspaceRef = useRef<HTMLDivElement>(null);

  const [size, setSize] = useState<WorkspaceSize>({
    width: 0,
    height: 0,
  });

  useLayoutEffect(() => {
    const element = workspaceRef.current;

    if (!element) return;

    const updateSize = () => {
      setSize({
        width: element.clientWidth,
        height: element.clientHeight,
      });
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return { workspaceRef, size };
}
