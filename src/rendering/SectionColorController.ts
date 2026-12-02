import { BufferAttribute, Color } from "three";

import type {
    ExcavationId,
    MineScheme,
    SectionId,
} from "../domain/model";

interface ColorLocation {
    attribute: BufferAttribute;
    offset: number;
}

export class SectionColorController {
    private readonly locations =
        new Map<SectionId, Set<ColorLocation>>();

    private readonly activeIds = new Set<SectionId>();
    private selectedIds = new Set<SectionId>();

    private readonly sectionIdsByExcavation =
        new Map<ExcavationId, readonly SectionId[]>();

    private readonly excavationIdsBySection =
        new Map<SectionId, Set<ExcavationId>>();

    private readonly hiddenExcavations = new Set<ExcavationId>();
    private readonly hiddenSections = new Set<SectionId>();

    private readonly normalColor =
        new Color("#67e8f9").toArray();

    private readonly activeColor =
        new Color("#4ade80").toArray();

    private readonly highlightColor =
        new Color("#fb923c").toArray();

    constructor(
        scheme: MineScheme,
        private readonly invalidate: () => void,
    ) {
        for (const horizon of scheme.horizons.values()) {
            if (horizon.active === true) {
                for (const id of horizon.sectionIds) {
                    this.activeIds.add(id);
                }
            }
        }

        for (const excavation of scheme.excavations.values()) {
            const sectionIds = Array.from(
                new Set(excavation.sectionIds),
            );

            this.sectionIdsByExcavation.set(
                excavation.id,
                sectionIds,
            );

            for (const sectionId of sectionIds) {
                let owners = this.excavationIdsBySection.get(sectionId);

                if (!owners) {
                    owners = new Set();
                    this.excavationIdsBySection.set(sectionId, owners);
                }

                owners.add(excavation.id);
            }
        }
    }

    private baseColor(id: SectionId): number[] {
        return this.activeIds.has(id)
            ? this.activeColor
            : this.normalColor;
    }

    isSectionVisible(id: SectionId): boolean {
        return !this.hiddenSections.has(id);
    }

    createColors(sectionIds: readonly SectionId[]): Float32Array {
        const colors = new Float32Array(sectionIds.length * 8);

        sectionIds.forEach((id, index) => {
            const offset = index * 8;

            const color = this.selectedIds.has(id)
                ? this.highlightColor
                : this.baseColor(id);

            const alpha = this.isSectionVisible(id) ? 1 : 0;

            colors.set(color, offset);
            colors[offset + 3] = alpha;

            colors.set(color, offset + 4);
            colors[offset + 7] = alpha;
        });

        return colors;
    }

    register(
        sectionIds: readonly SectionId[],
        attribute: BufferAttribute,
    ): () => void {
        const entries: Array<{
            id: SectionId;
            location: ColorLocation;
        }> = [];

        const dirty = new Set<BufferAttribute>();

        sectionIds.forEach((id, index) => {
            const location: ColorLocation = {
                attribute,
                offset: index * 8,
            };

            let locations = this.locations.get(id);

            if (!locations) {
                locations = new Set();
                this.locations.set(id, locations);
            }

            locations.add(location);
            entries.push({ id, location });

            // Применяем актуальное состояние при регистрации.
            this.writeColor(
                location,
                this.selectedIds.has(id)
                    ? this.highlightColor
                    : this.baseColor(id),
            );

            this.writeAlpha(
                location,
                this.isSectionVisible(id) ? 1 : 0,
            );

            dirty.add(attribute);
        });

        this.flush(dirty);

        return () => {
            for (const { id, location } of entries) {
                const locations = this.locations.get(id);

                locations?.delete(location);

                if (locations?.size === 0) {
                    this.locations.delete(id);
                }
            }
        };
    }

    applySelection(sectionIds: readonly SectionId[]): void {
        const next = new Set(sectionIds);
        const dirty = new Set<BufferAttribute>();

        for (const id of this.selectedIds) {
            if (!next.has(id)) {
                this.paintColor(id, this.baseColor(id), dirty);
            }
        }

        for (const id of next) {
            if (!this.selectedIds.has(id)) {
                this.paintColor(id, this.highlightColor, dirty);
            }
        }

        this.selectedIds = next;
        this.flush(dirty);
    }

    setExcavationVisible(
        id: ExcavationId,
        visible: boolean,
    ): void {
        const sectionIds = this.sectionIdsByExcavation.get(id);

        if (!sectionIds) return;

        const currentlyVisible = !this.hiddenExcavations.has(id);

        if (currentlyVisible === visible) return;

        if (visible) {
            this.hiddenExcavations.delete(id);
        } else {
            this.hiddenExcavations.add(id);
        }

        const dirty = new Set<BufferAttribute>();

        // Обрабатываем только секции изменённой выработки.
        for (const sectionId of sectionIds) {
            const owners = this.excavationIdsBySection.get(sectionId)!;

            let sectionVisible = false;

            for (const ownerId of owners) {
                if (!this.hiddenExcavations.has(ownerId)) {
                    sectionVisible = true;
                    break;
                }
            }

            if (this.isSectionVisible(sectionId) === sectionVisible) {
                continue;
            }

            if (sectionVisible) {
                this.hiddenSections.delete(sectionId);
            } else {
                this.hiddenSections.add(sectionId);
            }

            const locations = this.locations.get(sectionId);

            if (!locations) continue;

            for (const location of locations) {
                this.writeAlpha(location, sectionVisible ? 1 : 0);
                dirty.add(location.attribute);
            }
        }

        this.flush(dirty);
    }

    private paintColor(
        id: SectionId,
        color: number[],
        dirty: Set<BufferAttribute>,
    ): void {
        const locations = this.locations.get(id);

        if (!locations) return;

        for (const location of locations) {
            this.writeColor(location, color);
            dirty.add(location.attribute);
        }
    }

    private writeColor(
        { attribute, offset }: ColorLocation,
        color: number[],
    ): void {
        attribute.array.set(color, offset);
        attribute.array.set(color, offset + 4);

        attribute.addUpdateRange(offset, 3);
        attribute.addUpdateRange(offset + 4, 3);
    }

    private writeAlpha(
        { attribute, offset }: ColorLocation,
        alpha: number,
    ): void {
        attribute.array[offset + 3] = alpha;
        attribute.array[offset + 7] = alpha;

        attribute.addUpdateRange(offset + 3, 1);
        attribute.addUpdateRange(offset + 7, 1);
    }

    private flush(attributes: Set<BufferAttribute>): void {
        if (attributes.size === 0) return;

        for (const attribute of attributes) {
            attribute.needsUpdate = true;
        }

        this.invalidate();
    }
}