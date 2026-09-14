"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Exercise } from "@/lib/workout-data";
import { exerciseImages } from "@/lib/exercise-images";
import { useHorizontalSwipe } from "@/lib/use-horizontal-swipe";

export const intensityColors: Record<string, string> = {
  Heavy: "bg-red-500/20 text-red-400 border-red-500/30",
  Moderate: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Light: "bg-green-500/20 text-green-400 border-green-500/30",
  Bodyweight: "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

export function ExerciseSheet({
  exercise,
  index,
  total,
  slideFrom,
  onClose,
  onSwipeLeft,
  onSwipeRight,
}: {
  exercise: Exercise | null;
  index: number;
  total: number;
  slideFrom: "left" | "right";
  onClose: () => void;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
}) {
  const canSwipeLeft = index < total - 1;
  const canSwipeRight = index > 0;
  const swipe = useHorizontalSwipe({
    canSwipeLeft,
    canSwipeRight,
    onSwipeLeft,
    onSwipeRight,
  });

  if (!exercise) return null;

  return (
    <div className="fixed inset-0 z-[100] md:hidden">
      <button
        type="button"
        aria-label="Close exercise"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 animate-in fade-in duration-200 motion-reduce:animate-none"
      />
      <div className="absolute inset-x-0 bottom-0 max-h-[94dvh] overflow-y-auto rounded-t-3xl border border-gray-200 bg-white pb-[max(1.25rem,env(safe-area-inset-bottom))] touch-pan-y animate-in slide-in-from-bottom duration-300 motion-reduce:animate-none dark:border-white/10 dark:bg-[#111118]">
        <div className="sticky top-0 z-10 flex justify-center bg-white/90 pt-3 pb-2 backdrop-blur-sm dark:bg-[#111118]/90">
          <div className="h-1.5 w-10 rounded-full bg-gray-300 dark:bg-white/20" />
        </div>
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-gray-900 transition active:scale-95 dark:bg-white/10 dark:text-white"
        >
          <X className="h-4 w-4" />
        </button>
        <div
          {...swipe.handlers}
          className="touch-pan-y"
          style={{
            transform: `translateX(${swipe.offset}px)`,
            transition: swipe.dragging ? "none" : "transform 200ms ease-out",
          }}
        >
          <div
            key={`${index}-${exercise.name}`}
            className={
              slideFrom === "right"
                ? "animate-in fade-in slide-in-from-left-8 duration-300 motion-reduce:animate-none"
                : "animate-in fade-in slide-in-from-right-8 duration-300 motion-reduce:animate-none"
            }
          >
            <div className="relative mx-3 h-[62vh] overflow-hidden rounded-2xl bg-gray-100 dark:bg-white/5">
              <Image
                src={exerciseImages[exercise.name]?.src || exercise.image || ""}
                alt={exerciseImages[exercise.name]?.alt || exercise.name}
                fill
                sizes="100vw"
                className="object-contain p-2"
              />
            </div>
            <div className="px-5 pt-5">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exercise.name}</h3>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-sm text-gray-500 dark:text-gray-400">{exercise.sets}</span>
                <Badge className={`${intensityColors[exercise.intensity]} border text-xs`}>
                  {exercise.intensity}
                </Badge>
                <span className="ml-auto text-xs text-gray-400">
                  {index + 1} / {total}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
