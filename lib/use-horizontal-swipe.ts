"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent, type MouseEvent as ReactMouseEvent } from "react";

const AXIS_LOCK = 10;
const THRESHOLD = 64;

type Options = {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  canSwipeLeft: boolean;
  canSwipeRight: boolean;
};

export function useHorizontalSwipe({
  onSwipeLeft,
  onSwipeRight,
  canSwipeLeft,
  canSwipeRight,
}: Options) {
  const options = useRef({ onSwipeLeft, onSwipeRight, canSwipeLeft, canSwipeRight });
  options.current = { onSwipeLeft, onSwipeRight, canSwipeLeft, canSwipeRight };

  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const axis = useRef<"x" | "y" | null>(null);
  const suppressClick = useRef(false);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);

  function onPointerDown(event: ReactPointerEvent<HTMLElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    start.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    axis.current = null;
    setDragging(true);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLElement>) {
    if (!start.current || start.current.id !== event.pointerId) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;

    if (!axis.current) {
      if (Math.abs(dx) < AXIS_LOCK && Math.abs(dy) < AXIS_LOCK) return;
      axis.current = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (axis.current === "x") {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }

    if (axis.current !== "x") return;

    const blocked =
      (dx < 0 && !options.current.canSwipeLeft) ||
      (dx > 0 && !options.current.canSwipeRight);
    setOffset(blocked ? dx * 0.18 : dx);
  }

  function end(event: ReactPointerEvent<HTMLElement>) {
    if (!start.current || start.current.id !== event.pointerId) return;
    const dx = event.clientX - start.current.x;
    const horizontal = axis.current === "x";
    start.current = null;
    axis.current = null;
    setDragging(false);
    setOffset(0);

    if (!horizontal || Math.abs(dx) < AXIS_LOCK) return;
    suppressClick.current = true;

    if (Math.abs(dx) < THRESHOLD) return;
    if (dx < 0 && options.current.canSwipeLeft) options.current.onSwipeLeft?.();
    if (dx > 0 && options.current.canSwipeRight) options.current.onSwipeRight?.();
  }

  function onClickCapture(event: ReactMouseEvent<HTMLElement>) {
    if (!suppressClick.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick.current = false;
  }

  return {
    offset,
    dragging,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: end,
      onPointerCancel: end,
      onClickCapture,
    },
  };
}
