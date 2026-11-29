import { useEffect, useState } from "react";

import { AppStore } from "./application/stores/AppStore";
import { loadScheme } from "./application/loadScheme";
import { MineViewer } from "./ui/MineViewer";

type LoadingState =
  | { status: "loading" }
  | { status: "ready" }
  | { status: "error"; message: string };

export default function App() {
  const [store] = useState(() => new AppStore());
  const [attempt, setAttempt] = useState(0);

  const [loadingState, setLoadingState] =
    useState<LoadingState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load(): Promise<void> {
      setLoadingState({ status: "loading" });

      try {
        const result = await loadScheme(
          "/samples/MIM_Scheme.xml",
          controller.signal,
        );

        if (controller.signal.aborted) {
          return;
        }

        store.openScheme(
          result.scheme,
          result.initialHorizonVisibility,
        );

        setLoadingState({ status: "ready" });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        console.error(error);

        setLoadingState({
          status: "error",
          message:
            "Не удалось открыть схему"
        });
      }
    }

    void load();

    return () => controller.abort();
  }, [store, attempt]);

  if (loadingState.status === "loading") {
    return <p role="status">Загрузка схемы…</p>;
  }

  if (loadingState.status === "error") {
    return (
      <main>
        <p role="alert">{loadingState.message}</p>

        <button
          type="button"
          onClick={() => setAttempt(value => value + 1)}
        >
          Повторить загрузку
        </button>
      </main>
    );
  }

  return <MineViewer store={store} />;
}