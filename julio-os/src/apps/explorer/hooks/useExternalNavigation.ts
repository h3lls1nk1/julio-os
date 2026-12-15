import { useEffect } from "react";

import { useExplorerStore } from "../../../stores/explorerStore";

export function useExternalNavigation(
  windowId: string,
  onNavigate: (path: string) => void,
) {
  useEffect(() => {
    const processRequest = () => {
      const { requests, clearRequest } = useExplorerStore.getState();

      const request = requests[windowId];

      if (!request) return;

      clearRequest(windowId, request.id);

      onNavigate(request.path);
    };

    const unsubscribe = useExplorerStore.subscribe(processRequest);

    processRequest();

    return unsubscribe;
  }, [windowId, onNavigate]);
}
