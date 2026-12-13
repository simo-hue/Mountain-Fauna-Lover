"use client";

import { useRef, type ComponentPropsWithoutRef, type RefObject } from "react";

import { useSceneActive } from "./useSceneActive";

export function CinematicSection({
  sceneRef,
  ...props
}: ComponentPropsWithoutRef<"section"> & {
  sceneRef?: RefObject<HTMLElement | null>;
}) {
  const localRef = useRef<HTMLElement>(null);
  const ref = sceneRef ?? localRef;
  const active = useSceneActive(ref);

  return (
    <section
      ref={ref}
      data-ambient-paused={active === false ? "" : undefined}
      {...props}
    />
  );
}
