import type {
    ExcavationId,
    HorizonId,
    MineScheme,
    SectionId,
} from "./model";

export interface SchemeIndex {
    readonly horizonIdsBySection: ReadonlyMap<
        SectionId,
        readonly HorizonId[]
    >;

    readonly excavationIdsByHorizon: ReadonlyMap<
        HorizonId,
        readonly ExcavationId[]
    >;

    readonly excavationIdsWithoutHorizon: readonly ExcavationId[];
}

export function buildSchemeIndex(
    scheme: MineScheme,
): SchemeIndex {
    const horizonIdsBySection =
        new Map<SectionId, Set<HorizonId>>();

    const excavationIdsByHorizon =
        new Map<HorizonId, Set<ExcavationId>>();

    const excavationIdsWithoutHorizon: ExcavationId[] = [];

    //Сначала узнаём, к каким горизонтам относится каждая секция.
    for (const horizon of scheme.horizons.values()) {
        excavationIdsByHorizon.set(horizon.id, new Set());

        for (const sectionId of horizon.sectionIds) {
            let horizonIds = horizonIdsBySection.get(sectionId);

            if (!horizonIds) {
                horizonIds = new Set();
                horizonIdsBySection.set(sectionId, horizonIds);
            }

            horizonIds.add(horizon.id);
        }
    }

    //Затем находим горизонты каждой выработки через её секции.
    for (const excavation of scheme.excavations.values()) {
        const relatedHorizonIds = new Set<HorizonId>();

        for (const sectionId of excavation.sectionIds) {
            const horizonIds = horizonIdsBySection.get(sectionId);

            if (horizonIds) {
                for (const horizonId of horizonIds) {
                    relatedHorizonIds.add(horizonId);
                }
            }
        }

        if (relatedHorizonIds.size === 0) {
            excavationIdsWithoutHorizon.push(excavation.id);
        }

        for (const horizonId of relatedHorizonIds) {
            excavationIdsByHorizon.get(horizonId)!.add(excavation.id);
        }
    }

    return {
        horizonIdsBySection: new Map(
            Array.from(horizonIdsBySection, ([sectionId, horizonIds]) => [
                sectionId,
                Array.from(horizonIds),
            ]),
        ),

        excavationIdsByHorizon: new Map(
            Array.from(
                excavationIdsByHorizon,
                ([horizonId, excavationIds]) => [
                    horizonId,
                    Array.from(excavationIds),
                ],
            ),
        ),

        excavationIdsWithoutHorizon,
    };
}