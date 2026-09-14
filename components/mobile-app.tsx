"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CalendarDays, Dumbbell, Moon, Rows3, Target, Timer } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ExerciseSheet, intensityColors } from "@/components/exercise-sheet";
import { Badge } from "@/components/ui/badge";
import {
  getTodayWeekday,
  getWorkout,
  offDay,
  shiftWeekday,
  weekOrder,
  type Weekday,
} from "@/lib/workout-data";
import { useHorizontalSwipe } from "@/lib/use-horizontal-swipe";
import { exerciseImages } from "@/lib/exercise-images";

type Tab = "today" | "week" | "workout";

const tabs: { id: Tab; label: string; icon: typeof CalendarDays }[] = [
  { id: "today", label: "Today", icon: CalendarDays },
  { id: "week", label: "Week", icon: Rows3 },
  { id: "workout", label: "Workout", icon: Dumbbell },
];

const enter =
  "animate-in fade-in slide-in-from-right-4 duration-300 motion-reduce:animate-none";

export function MobileApp() {
  const [tab, setTab] = useState<Tab>("today");
  const [today, setToday] = useState<Weekday | null>(null);
  const [selectedDay, setSelectedDay] = useState<Weekday>("Mon");
  const [exerciseIndex, setExerciseIndex] = useState<number | null>(null);
  const [slideFrom, setSlideFrom] = useState<"left" | "right">("right");

  useEffect(() => {
    const weekday = getTodayWeekday();
    setToday(weekday);
    setSelectedDay(weekday);
  }, []);

  function openWorkout(day: Weekday) {
    setSelectedDay(day);
    setExerciseIndex(null);
    setTab("workout");
  }

  const selectedWorkout = selectedDay === offDay ? undefined : getWorkout(selectedDay);
  const exercises = selectedWorkout?.exercises ?? [];
  const selectedExercise =
    exerciseIndex == null ? null : exercises[exerciseIndex] ?? null;
  const previousDay = shiftWeekday(selectedDay, -1);
  const nextDay = shiftWeekday(selectedDay, 1);

  function shiftExercise(direction: -1 | 1) {
    if (exerciseIndex == null) return;
    const next = exerciseIndex + direction;
    if (next < 0 || next >= exercises.length) return;
    setSlideFrom(direction === 1 ? "right" : "left");
    setExerciseIndex(next);
  }

  function shiftDay(direction: -1 | 1) {
    const next = shiftWeekday(selectedDay, direction);
    if (!next) return;
    setSlideFrom(direction === 1 ? "right" : "left");
    setSelectedDay(next);
    setExerciseIndex(null);
  }

  const tabIndex = tabs.findIndex((item) => item.id === tab);

  return (
    <div className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-white text-gray-900 md:hidden dark:bg-[#0a0a0f] dark:text-white">
      <header className="pt-safe shrink-0 border-b border-gray-200 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0a0f]/90">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <a
              href="https://mr-portfolio-developer.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-600 transition-colors active:scale-95 dark:bg-blue-500/15 dark:text-blue-400"
            >
              MR
            </a>
            <Dumbbell className="h-5 w-5 text-blue-500" />
            <h1 className="text-lg font-bold tracking-tight">
              {tabs[tabIndex]?.label}
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main
        className={`min-h-0 flex-1 overscroll-contain px-4 py-4 ${
          selectedExercise ? "overflow-hidden" : "overflow-y-auto"
        }`}
      >
        <div key={tab} className={enter}>
          {tab === "today" && (
            <TodayScreen today={today} onOpen={openWorkout} />
          )}
          {tab === "week" && (
            <WeekScreen today={today} selectedDay={selectedDay} onOpen={openWorkout} />
          )}
          {tab === "workout" && (
            <WorkoutScreen
              day={selectedDay}
              slideFrom={slideFrom}
              canSwipeLeft={nextDay != null}
              canSwipeRight={previousDay != null}
              onSwipeLeft={() => shiftDay(1)}
              onSwipeRight={() => shiftDay(-1)}
              onSelectExercise={(index) => {
                setSlideFrom("right");
                setExerciseIndex(index);
              }}
            />
          )}
        </div>
      </main>

      <nav className="pb-safe shrink-0 border-t border-gray-200 bg-white/95 px-2 pt-1 backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0a0f]/95">
        <div className="relative grid grid-cols-3">
          <div
            className="pointer-events-none absolute inset-y-1 left-0 w-1/3 rounded-2xl bg-blue-500/15 transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(${tabIndex * 100}%)` }}
          />
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`relative z-10 flex flex-col items-center gap-1 py-2 text-xs font-medium transition-colors active:scale-95 motion-reduce:transition-none ${
                  active
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      <ExerciseSheet
        exercise={selectedExercise}
        index={exerciseIndex ?? 0}
        total={exercises.length}
        slideFrom={slideFrom}
        onClose={() => setExerciseIndex(null)}
        onSwipeLeft={() => shiftExercise(1)}
        onSwipeRight={() => shiftExercise(-1)}
      />
    </div>
  );
}

function TodayScreen({
  today,
  onOpen,
}: {
  today: Weekday | null;
  onOpen: (day: Weekday) => void;
}) {
  if (!today) {
    return <div className="h-48 animate-pulse rounded-3xl bg-gray-100 dark:bg-white/5" />;
  }

  const workout = today === offDay ? undefined : getWorkout(today);
  const dateLabel = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500 dark:text-gray-400">{dateLabel}</p>

      {workout ? (
        <button
          type="button"
          onClick={() => onOpen(today)}
          className="relative block w-full overflow-hidden rounded-3xl text-left active:scale-[0.98] motion-reduce:transition-none"
        >
          <div className="relative aspect-[16/10]">
            <Image
              src={workout.image}
              alt={workout.label}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-xs font-semibold tracking-wide text-blue-200 uppercase">
                {today}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">{workout.label}</h2>
              <p className="mt-1 text-sm text-white/80">
                {workout.exercises.length} exercises · ~60 min
              </p>
            </div>
          </div>
        </button>
      ) : (
        <OffDayCard />
      )}

      <button
        type="button"
        onClick={() => onOpen(today)}
        className="flex h-12 w-full items-center justify-center rounded-2xl bg-blue-600 text-sm font-semibold text-white active:scale-[0.98] motion-reduce:transition-none"
      >
        {workout ? "Open workout" : "View off day"}
      </button>

      <div className="grid grid-cols-7 gap-1">
        {weekOrder.map((day) => (
          <button
            key={day}
            type="button"
            onClick={() => onOpen(day)}
            className={`rounded-xl py-2 text-[11px] font-bold active:scale-95 motion-reduce:transition-none ${
              day === today
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400"
            }`}
          >
            {day}
          </button>
        ))}
      </div>
    </div>
  );
}

function WeekScreen({
  today,
  selectedDay,
  onOpen,
}: {
  today: Weekday | null;
  selectedDay: Weekday;
  onOpen: (day: Weekday) => void;
}) {
  return (
    <div className="space-y-2">
      {weekOrder.map((weekday, index) => {
        const workout = weekday === offDay ? undefined : getWorkout(weekday);
        const selected = weekday === selectedDay;
        return (
          <button
            key={weekday}
            type="button"
            onClick={() => onOpen(weekday)}
            style={{ animationDelay: `${index * 40}ms`, animationFillMode: "backwards" }}
            className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left active:scale-[0.98] motion-reduce:animate-none motion-reduce:transition-none animate-in fade-in slide-in-from-bottom-2 duration-300 ${
              selected
                ? "border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-500/10"
                : "border-gray-200 bg-gray-50 dark:border-white/10 dark:bg-white/[0.03]"
            }`}
          >
            <span
              className={`inline-flex h-9 min-w-9 items-center justify-center rounded-xl px-1.5 text-xs font-bold ${
                workout
                  ? "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400"
                  : "bg-blue-200 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300"
              }`}
            >
              {weekday}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">
                {workout ? workout.label : "Off Day"}
              </span>
              <span className="mt-0.5 block text-xs text-gray-500 dark:text-gray-400">
                {workout ? `${workout.exercises.length} exercises` : "Rest"}
              </span>
            </span>
            {weekday === today && (
              <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                Today
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function WorkoutScreen({
  day,
  slideFrom,
  canSwipeLeft,
  canSwipeRight,
  onSwipeLeft,
  onSwipeRight,
  onSelectExercise,
}: {
  day: Weekday;
  slideFrom: "left" | "right";
  canSwipeLeft: boolean;
  canSwipeRight: boolean;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onSelectExercise: (index: number) => void;
}) {
  const workout = day === offDay ? undefined : getWorkout(day);
  const swipe = useHorizontalSwipe({
    canSwipeLeft,
    canSwipeRight,
    onSwipeLeft,
    onSwipeRight,
  });

  return (
    <div
      {...swipe.handlers}
      className="touch-pan-y"
      style={{
        transform: `translateX(${swipe.offset}px)`,
        transition: swipe.dragging ? "none" : "transform 200ms ease-out",
      }}
    >
      {!workout ? (
        <OffDayCard />
      ) : (
    <div
      key={day}
      className={`space-y-4 duration-300 motion-reduce:animate-none animate-in fade-in ${
        slideFrom === "left" ? "slide-in-from-left-8" : "slide-in-from-right-8"
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
        <Image
          src={workout.image}
          alt={workout.label}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-xs font-semibold tracking-wide text-blue-200 uppercase">{day}</p>
          <h2 className="mt-1 text-2xl font-bold text-white">{workout.label}</h2>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
        {workout.description}
      </p>
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <Timer className="h-3.5 w-3.5" />
          ~60 min
        </span>
        <span className="flex items-center gap-1">
          <Dumbbell className="h-3.5 w-3.5" />
          {workout.exercises.length} exercises
        </span>
      </div>

      <div className="space-y-2">
        {workout.exercises.map((exercise, index) => (
          <button
            key={exercise.name}
            type="button"
            onClick={() => onSelectExercise(index)}
            style={{ animationDelay: `${index * 40}ms`, animationFillMode: "backwards" }}
            className="flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-3 text-left active:scale-[0.98] motion-reduce:animate-none motion-reduce:transition-none animate-in fade-in slide-in-from-bottom-2 duration-300 dark:border-white/10 dark:bg-white/[0.03]"
          >
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-white/5">
              <Image
                src={exerciseImages[exercise.name]?.src || exercise.image || ""}
                alt={exerciseImages[exercise.name]?.alt || exercise.name}
                fill
                sizes="48px"
                className="object-contain p-1"
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">{exercise.name}</span>
              <span className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
                <Target className="h-3 w-3" />
                {exercise.sets}
              </span>
            </span>
            <Badge className={`${intensityColors[exercise.intensity]} shrink-0 border text-xs`}>
              {exercise.intensity}
            </Badge>
          </button>
        ))}
      </div>
    </div>
      )}
    </div>
  );
}

function OffDayCard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-blue-300 bg-blue-50/70 p-6 text-center dark:border-blue-500/30 dark:bg-blue-950/30">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-300 bg-blue-100 dark:border-blue-500/20 dark:bg-blue-500/10">
        <Moon className="h-7 w-7 text-blue-500 dark:text-blue-400" />
      </div>
      <h2 className="font-heading text-xl font-bold uppercase">Friday — Off Day</h2>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-gray-500 dark:text-gray-400">
        Your muscles grow during rest. Prioritize sleep, hydration, stretching, and nutrition.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <span className="rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs dark:border-white/10 dark:bg-white/5">
          💤 8+ hours sleep
        </span>
        <span className="rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs dark:border-white/10 dark:bg-white/5">
          💧 Stay hydrated
        </span>
        <span className="rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs dark:border-white/10 dark:bg-white/5">
          🧘 Stretch & mobilize
        </span>
      </div>
    </div>
  );
}
