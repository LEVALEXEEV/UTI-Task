import { useState } from "react";
import { observer } from "mobx-react-lite";

import type { AppStore } from "../../application/stores/AppStore";
import { HorizonBranch } from "./HorizonBranch";
import { ExcavationList } from "./ExcavationList";

interface SchemeTreeProps {
    store: AppStore;
}

export const SchemeTree = observer(function SchemeTree({
    store,
}: SchemeTreeProps) {
    const [unassignedExpanded, setUnassignedExpanded] =
        useState(false);

    const { scheme, index } = store.schemeStore;

    if (!scheme || !index) {
        return null;
    }

    const unassignedIds = index.excavationIdsWithoutHorizon;

    return (
        <nav aria-label="Схема шахты">
            <h2>Горизонты и выработки</h2>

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
                <details
                    onToggle={
                        event => setUnassignedExpanded(event.currentTarget.open)
                    }
                >
                    <summary>Без горизонта</summary>
                    {unassignedExpanded &&
                        <ExcavationList
                            ids={unassignedIds}
                            scheme={scheme}
                            sceneStore={store.sceneStore}
                        />
                    }

                </details>
            )}
        </nav >
    );
});