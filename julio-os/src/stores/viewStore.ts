import { create } from "zustand";

import type { ViewMode } from "../types/view";

interface ViewStore {
  currentView: ViewMode;

  setView: (view: ViewMode) => void;

  toggleView: () => void;

  syncFromUrl: () => void;
}

function getInitialView(): ViewMode {
  const params = new URLSearchParams(window.location.search);

  const view = params.get("view");

  if (view === "simple" || view === "desktop") {
    return view;
  }

  return window.matchMedia("(max-width: 768px)").matches ? "simple" : "desktop";
}

export const useViewStore = create<ViewStore>((set, get) => ({
  currentView: getInitialView(),

  setView: (view) => {
    if (get().currentView === view) return;

    const url = new URL(window.location.href);

    url.searchParams.set("view", view);

    url.hash = "";

    window.history.pushState(null, "", url.toString());

    set({
      currentView: view,
    });
  },

  toggleView: () => {
    const nextView = get().currentView === "desktop" ? "simple" : "desktop";

    get().setView(nextView);
  },

  syncFromUrl: () => {
    set({
      currentView: getInitialView(),
    });
  },
}));
