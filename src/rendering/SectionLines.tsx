import {
    memo,
    useLayoutEffect,
    useMemo,
    useRef,
} from "react";

import { reaction } from "mobx";

import {
    BufferAttribute,
    DynamicDrawUsage,
    LineSegments,
} from "three";
import type { Intersection } from "three";

import {
    useThree,
    type ThreeEvent,
} from "@react-three/fiber";

import type {
    HorizonId,
    MineScheme,
    SectionId,
} from "../domain/model";

import type { SceneStore } from "../application/stores/SceneStore";
import type { SectionColorController } from "./SectionColorController";

import { buildSectionPositions } from "./geometry/buildSectionPositions";

interface SectionLinesProps {
    scheme: MineScheme;
    sectionIds: readonly SectionId[];
    horizonId?: HorizonId;
    sceneStore: SceneStore;
    colorController: SectionColorController;
    onSectionClick: (id: SectionId) => void;
}

export const SectionLines = memo(function SectionLines({
    scheme,
    sectionIds,
    horizonId,
    sceneStore,
    colorController,
    onSectionClick,
}: SectionLinesProps) {
    const objectRef = useRef<LineSegments>(null);

    const invalidate = useThree(state => state.invalidate);

    const positions = useMemo(
        () => buildSectionPositions(scheme, sectionIds),
        [scheme, sectionIds],
    );

    const colorAttribute = useMemo(
        () =>
            new BufferAttribute(
                colorController.createColors(sectionIds),
                4,
            ).setUsage(DynamicDrawUsage),
        [colorController, sectionIds],
    );

    useLayoutEffect(
        () => colorController.register(sectionIds, colorAttribute),
        [colorController, sectionIds, colorAttribute],
    );

    useLayoutEffect(() => {
        const object = objectRef.current;

        if (!object) return;

        const originalRaycast = object.raycast;
        const hits: Intersection[] = [];

        object.raycast = (raycaster, intersections) => {
            if (!object.visible) return;

            hits.length = 0;

            originalRaycast.call(object, raycaster, hits);

            for (const hit of hits) {
                if (hit.index === undefined) continue;

                const sectionId =
                    sectionIds[Math.floor(hit.index / 2)];

                if (
                    sectionId !== undefined &&
                    colorController.isSectionVisible(sectionId)
                ) {
                    intersections.push(hit);
                }
            }
        };

        const stop = reaction(
            () =>
                horizonId === undefined ||
                sceneStore.isHorizonVisible(horizonId),
            visible => {
                object.visible = visible;
                invalidate();
            },
            { fireImmediately: true },
        );

        return () => {
            stop();
            object.raycast = originalRaycast;
        };
    }, [
        horizonId,
        sectionIds,
        sceneStore,
        colorController,
        invalidate,
    ]);


    function handleClick(event: ThreeEvent<MouseEvent>): void {
        if (event.button !== 0 || event.delta > 3) return;

        event.stopPropagation();

        if (event.index === undefined) return;

        const id = sectionIds[Math.floor(event.index / 2)];

        if (id !== undefined) {
            onSectionClick(id);
        }
    }

    if (positions.length === 0) return null;

    return (
        <lineSegments ref={objectRef} onClick={handleClick}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />

                <primitive
                    attach="attributes-color"
                    object={colorAttribute}
                />
            </bufferGeometry>

            <lineBasicMaterial
                vertexColors
                transparent
                opacity={1}
                depthWrite={false}
            />
        </lineSegments>
    );
});