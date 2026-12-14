import { useState } from "react";

import {
  HOME_PATH,
  getDirectoryByPath,
  getParentPath,
  normalizePath,
} from "../../../utils/filesystem";

interface NavigationState {
  history: string[];
  index: number;
}

export function useExplorerNavigation() {
  const [navigation, setNavigation] = useState<NavigationState>({
    history: [HOME_PATH],
    index: 0,
  });

  const currentPath = navigation.history[navigation.index];

  const canGoBack = navigation.index > 0;

  const canGoForward = navigation.index < navigation.history.length - 1;

  const canGoUp = currentPath !== HOME_PATH;

  const navigate = (path: string) => {
    const normalizedPath = normalizePath(path);

    if (!getDirectoryByPath(normalizedPath)) return;

    setNavigation((previous) => {
      if (previous.history[previous.index] === normalizedPath) {
        return previous;
      }

      const history = previous.history.slice(0, previous.index + 1);

      history.push(normalizedPath);

      return {
        history,
        index: history.length - 1,
      };
    });
  };

  const goBack = () => {
    setNavigation((previous) => ({
      ...previous,
      index: Math.max(0, previous.index - 1),
    }));
  };

  const goForward = () => {
    setNavigation((previous) => ({
      ...previous,
      index: Math.min(previous.history.length - 1, previous.index + 1),
    }));
  };

  const goUp = () => {
    navigate(getParentPath(currentPath));
  };

  return {
    currentPath,
    navigate,
    goBack,
    goForward,
    goUp,
    canGoBack,
    canGoForward,
    canGoUp,
  };
}
