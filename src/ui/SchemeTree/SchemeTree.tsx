import { useId, useMemo, useState } from "react";
import { observer } from "mobx-react-lite";

import type { AppStore } from "../../application/stores/AppStore";
import { HorizonBranch } from "./HorizonBranch";
import { ExcavationList } from "./ExcavationList";

import "./SchemeTree.css";

interface SchemeTreeProps {
  store: AppStore;
}

export const SchemeTree = observer(function SchemeTree({
  store,
}: SchemeTreeProps) {
  const [query, setQuery] = useState("");
  const [unassignedExpanded, setUnassignedExpanded] =
    useState(false);

  const searchId = useId();
  const { scheme, index } = store.schemeStore;

  const normalizedQuery = query.trim().toLocaleLowerCase("ru");

  const matchingIds = useMemo(() => {
    if (!scheme || !normalizedQuery) return [];

    return Array.from(scheme.excavations.values())
      .filter(excavation =>
        excavation.name
          .toLocaleLowerCase("ru")
          .includes(normalizedQuery),
      )
      .map(excavation => excavation.id);
  }, [scheme, normalizedQuery]);

  if (!scheme || !index) return null;

  const unassignedIds = index.excavationIdsWithoutHorizon;

  return (
    <nav className="scheme-tree" aria-label="Схема шахты">
      <div className="tree-heading">
        <h2>Схема шахты</h2>
        <span>{scheme.excavations.size} выработок</span>
      </div>

      <div className="tree-search">
        <label htmlFor={searchId}>Поиск выработок</label>

        <input
          id={searchId}
          type="search"
          placeholder="Введите название…"
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
      </div>

      {normalizedQuery ? (
        <>
          <p className="tree-result-count" role="status">
            Найдено: {matchingIds.length}
          </p>

          {matchingIds.length > 0 ? (
            <ExcavationList
              ids={matchingIds}
              scheme={scheme}
              sceneStore={store.sceneStore}
            />
          ) : (
            <p className="tree-empty">
              Выработки с таким названием не найдены.
            </p>
          )}
        </>
      ) : (
        <ul className="tree-list">
          {Array.from(scheme.horizons.values()).map(horizon => (
            <HorizonBranch
              key={horizon.id}
              horizon={horizon}
              ids={
                index.excavationIdsByHorizon.get(horizon.id) ?? []
              }
              scheme={scheme}
              sceneStore={store.sceneStore}
            />
          ))}

          {unassignedIds.length > 0 && (
            <li>
              <details
                onToggle={event =>
                  setUnassignedExpanded(event.currentTarget.open)
                }
              >
                <summary className="tree-row">
                  <span className="tree-chevron" aria-hidden="true">
                    ›
                  </span>

                  <span className="tree-group-name">
                    Без горизонта
                  </span>

                  <span className="tree-count">
                    {unassignedIds.length}
                  </span>
                </summary>

                {unassignedExpanded && (
                  <ExcavationList
                    ids={unassignedIds}
                    scheme={scheme}
                    sceneStore={store.sceneStore}
                  />
                )}
              </details>
            </li>
          )}
        </ul>
      )}
    </nav>
  );
});