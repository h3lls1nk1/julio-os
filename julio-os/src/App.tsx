import { lazy, Suspense, useEffect } from "react";

import { useViewStore } from "./stores/viewStore";

import NotificationContainer from "./components/notifications/NotificationContainer";

const Desktop = lazy(
  () => import("./components/desktop/Desktop"),
);

const SimpleView = lazy(
  () => import("./views/simple/SimpleView"),
);

export default function App() {
  const currentView = useViewStore(
    (state) => state.currentView,
  );

  const syncFromUrl = useViewStore(
    (state) => state.syncFromUrl,
  );

  useEffect(() => {
    window.addEventListener("popstate", syncFromUrl);

    return () => {
      window.removeEventListener(
        "popstate",
        syncFromUrl,
      );
    };
  }, [syncFromUrl]);

  return (
    <>
      <Suspense
        fallback={
          <div
            className="flex h-screen items-center justify-center bg-[#fff9eb] text-[#294d15]"
            role="status"
          >
            Cargando JulioOS...
          </div>
        }
      >
        {currentView === "desktop" ? (
          <Desktop />
        ) : (
          <SimpleView />
        )}
      </Suspense>

      {currentView === "simple" && <NotificationContainer />}
    </>
  );
}