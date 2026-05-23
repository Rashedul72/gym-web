"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Dumbbell,
  Flame,
  Target,
  Calendar,
  Moon,
  ChevronRight,
  Zap,
  Trophy,
  Timer,
  X,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { workoutDays, type Exercise } from "@/lib/workout-data";
import { exerciseImages } from "@/lib/exercise-images";
import { ThemeToggle } from "@/components/theme-toggle";

const intensityColors: Record<string, string> = {
  Heavy: "bg-red-500/20 text-red-400 border-red-500/30",
  Moderate: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Light: "bg-green-500/20 text-green-400 border-green-500/30",
  Bodyweight: "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

export default function Home() {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0f] text-gray-900 dark:text-white overflow-x-hidden">
      {/* Exercise Modal */}
      {selectedExercise && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 dark:bg-black/80 backdrop-blur-sm p-4"
          onClick={() => { setSelectedExercise(null); setIsZoomed(false); }}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#111118] overflow-hidden max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => { setSelectedExercise(null); setIsZoomed(false); }}
              className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 dark:bg-black/60 text-gray-900 dark:text-white backdrop-blur-sm transition hover:bg-gray-300 dark:hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
            <div
              className={`relative w-full bg-gray-100 dark:bg-white/5 cursor-zoom-in transition-all duration-300 ${isZoomed ? "aspect-auto min-h-[60vh] cursor-zoom-out" : "aspect-[4/3]"}`}
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <Image
                src={exerciseImages[selectedExercise.name]?.src || selectedExercise.image || ""}
                alt={exerciseImages[selectedExercise.name]?.alt || selectedExercise.name}
                fill
                sizes="(max-width: 672px) 100vw, 672px"
                className={`object-contain p-4 transition-transform duration-300 ${isZoomed ? "scale-150" : "scale-100"}`}
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{selectedExercise.name}</h3>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-sm text-gray-500 dark:text-gray-400">{selectedExercise.sets}</span>
                <Badge
                  className={`${intensityColors[selectedExercise.intensity]} border text-xs`}
                >
                  {selectedExercise.intensity}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 dark:border-white/5 bg-white/80 dark:bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <a
              href="https://mr-portfolio-developer.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-500/15 text-sm font-bold text-blue-600 dark:text-blue-400 transition-colors hover:bg-blue-200 dark:hover:bg-blue-500/25"
            >
              MR
            </a>
            <Dumbbell className="h-5 w-5 sm:h-6 sm:w-6 text-blue-500" />
            <span className="text-base sm:text-lg font-bold tracking-tight">
              iWeekly Split
            </span>
          </div>
          <div className="hidden items-center gap-6 text-sm text-gray-500 dark:text-gray-400 md:flex">
            <a href="#overview" className="transition hover:text-gray-900 dark:hover:text-white">
              Overview
            </a>
            <a href="#workouts" className="transition hover:text-gray-900 dark:hover:text-white">
              Workouts
            </a>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-14 sm:pt-16">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-blue-50/50 dark:bg-blue-950/20" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-blue-300/20 dark:bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-200/20 dark:bg-blue-600/5 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2">
            <div className="space-y-6 sm:space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm text-blue-600 dark:text-blue-400">
                <Flame className="h-4 w-4" />
                Structured Training Program
              </div>

              <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight uppercase sm:text-5xl md:text-6xl lg:text-7xl">
                <span className="text-gray-900 dark:text-white">
                  iWeekly
                </span>
                <br />
                <span className="text-blue-600 dark:text-blue-400">
                  Split
                </span>
              </h1>

              <p className="max-w-lg text-base sm:text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                A structured 6-day workout plan for strength, muscle growth, and
                consistency. Built for those who take training seriously.
              </p>

              {/* Stat Cards */}
              <div className="flex flex-wrap gap-2 sm:gap-3 pt-4">
                <div className="flex items-center gap-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-3 py-1.5 sm:px-4 sm:py-2 backdrop-blur-sm">
                  <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-500 dark:text-blue-400" />
                  <span className="text-xs sm:text-sm font-medium">6 Training Days</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-3 py-1.5 sm:px-4 sm:py-2 backdrop-blur-sm">
                  <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-500 dark:text-blue-400" />
                  <span className="text-xs sm:text-sm font-medium">1 Rest Day</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-3 py-1.5 sm:px-4 sm:py-2 backdrop-blur-sm">
                  <Target className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-500 dark:text-blue-400" />
                  <span className="text-xs sm:text-sm font-medium">
                    Strength + Hypertrophy
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative hidden lg:block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 shadow-2xl shadow-blue-500/10">
                <Image
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80"
                  alt="Gym workout"
                  fill
                  sizes="(max-width: 1024px) 0px, 50vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 dark:from-[#0a0a0f]/90 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-black/60 p-4 backdrop-blur-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Weekly Volume</p>
                        <p className="text-lg font-bold">6 Days</p>
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600">
                        <Zap className="h-5 w-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Overview */}
      <section id="overview" className="relative py-12 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-16 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight uppercase sm:text-4xl">
              Weekly Overview
            </h2>
            <p className="mt-4 text-gray-500 dark:text-gray-400">
              Your complete 7-day training schedule at a glance
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {workoutDays.map((day) => (
              <div
                key={day.id}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4 sm:p-5 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-50 dark:hover:bg-blue-500/[0.06] hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-500/15 text-xs font-bold text-blue-600 dark:text-blue-400">
                    {day.day}
                  </span>
                  <Dumbbell className="h-3.5 w-3.5 text-gray-300 dark:text-white/20 transition-colors group-hover:text-blue-500 dark:group-hover:text-blue-400" />
                </div>
                <div className="text-sm font-bold leading-tight text-gray-900 dark:text-white">
                  {day.label}
                </div>
                <div className="mt-2 flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                  <Target className="h-3 w-3" />
                  {day.exercises.length} exercises
                </div>
                <div className="absolute -bottom-6 -right-6 h-20 w-20 rounded-full bg-blue-500/0 transition-all duration-300 group-hover:bg-blue-500/10" />
              </div>
            ))}
            {/* Rest Day */}
            <div className="group relative overflow-hidden rounded-2xl border-2 border-dashed border-blue-300 dark:border-blue-500/30 bg-blue-50/50 dark:bg-blue-500/[0.04] p-4 sm:p-5 transition-all duration-300 hover:border-blue-400 dark:hover:border-blue-400/50 hover:bg-blue-100/50 dark:hover:bg-blue-500/[0.08] hover:-translate-y-1">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-200 dark:bg-blue-500/20 text-xs font-bold text-blue-600 dark:text-blue-300">
                  7
                </span>
                <Moon className="h-3.5 w-3.5 text-blue-400 dark:text-blue-400/60" />
              </div>
              <div className="text-sm font-bold leading-tight text-blue-600 dark:text-blue-300">
                Rest Day
              </div>
              <div className="mt-2 text-xs text-blue-400/80 dark:text-blue-400/50">
                Recovery
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workout Tabs Section */}
      <section id="workouts" className="relative py-12 sm:py-24">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-blue-200/30 dark:bg-blue-600/5 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-16 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight uppercase sm:text-4xl">
              Training Program
            </h2>
            <p className="mt-4 text-gray-500 dark:text-gray-400">
              Select a workout day to see the full exercise breakdown
            </p>
          </div>

          <Tabs defaultValue={0}>
            <div className="mx-auto mb-6 sm:mb-10 max-w-4xl">
              <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6 gap-1 h-auto bg-blue-100 dark:bg-blue-950/40 p-1">
                {workoutDays.map((day, index) => (
                  <TabsTrigger key={day.id} value={index}>
                    <span className="sm:hidden">Day {day.day}</span>
                    <span className="hidden sm:inline">{day.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {workoutDays.map((day, index) => (
              <TabsContent key={day.id} value={index}>
                <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_1.5fr]">
                  {/* Workout Image & Description */}
                  <div className="space-y-6">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10">
                      <Image
                        src={day.image}
                        alt={day.label}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <Badge className="mb-2 bg-blue-500/20 text-blue-300 border border-blue-500/30">
                          Day {day.day}
                        </Badge>
                        <h3 className="text-xl font-bold">{day.label}</h3>
                      </div>
                    </div>
                    <Card className="border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.02] backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="text-base text-gray-900 dark:text-white">
                          Workout Focus
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                          {day.description}
                        </p>
                        <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Timer className="h-3.5 w-3.5" />
                            ~60 min
                          </div>
                          <div className="flex items-center gap-1">
                            <Dumbbell className="h-3.5 w-3.5" />
                            {day.exercises.length} exercises
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Exercises List */}
                  <div className="space-y-2 sm:space-y-3">
                    {day.exercises.map((exercise, i) => (
                      <div
                        key={i}
                        onClick={() => setSelectedExercise(exercise)}
                        className="group flex cursor-pointer items-center gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border border-gray-200 dark:border-white/5 bg-gray-50 dark:bg-white/[0.02] p-3 sm:p-4 transition-all hover:border-gray-300 dark:hover:border-white/10 hover:bg-gray-100 dark:hover:bg-white/[0.04] active:scale-[0.98]"
                      >
                        <div className="relative h-10 w-10 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-lg sm:rounded-xl bg-gray-100 dark:bg-white/5">
                          <Image
                            src={exerciseImages[exercise.name]?.src || exercise.image || ""}
                            alt={exerciseImages[exercise.name]?.alt || exercise.name}
                            fill
                            sizes="48px"
                            className="object-contain p-1"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white truncate">
                            {exercise.name}
                          </h4>
                          <p className="mt-0.5 text-sm text-gray-500">
                            {exercise.sets}
                          </p>
                        </div>
                        <Badge
                          className={`${intensityColors[exercise.intensity]} border text-xs shrink-0`}
                        >
                          {exercise.intensity}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Rest Day Card */}
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-blue-300 dark:border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/20 p-6 sm:p-8 md:p-12">
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-blue-500/10 blur-[80px]" />
            <div className="relative z-10 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-500/10 border border-blue-300 dark:border-blue-500/20">
                <Moon className="h-8 w-8 text-blue-500 dark:text-blue-400" />
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold uppercase">Day 7 — Rest & Recovery</h3>
              <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
                Your muscles grow during rest. Prioritize sleep, hydration,
                stretching, and nutrition. Come back stronger tomorrow.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-4 py-2 text-sm">
                  💤 8+ hours sleep
                </div>
                <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-4 py-2 text-sm">
                  💧 Stay hydrated
                </div>
                <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-4 py-2 text-sm">
                  🧘 Stretch & mobilize
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="cta" className="relative py-12 sm:py-24">
        <div className="absolute inset-0 bg-blue-50/30 dark:bg-blue-950/10" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Trophy className="mx-auto mb-4 sm:mb-6 h-10 w-10 sm:h-12 sm:w-12 text-yellow-500" />
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight uppercase md:text-4xl lg:text-5xl">
            Train smarter. Stay consistent.
            <br />
            <span className="text-blue-600 dark:text-blue-400">
              Build your best physique.
            </span>
          </h2>
          <p className="mt-6 text-lg text-gray-500 dark:text-gray-400">
            Start the iWeekly Split today and transform your training routine.
          </p>
       
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-white/5 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2">
            <Dumbbell className="h-4 w-4 text-blue-500" />
            <span className="font-semibold text-gray-900 dark:text-white">iWeekly Split</span>
          </div>
          <div className="mt-4 flex items-center justify-center gap-3">
            <a
              href="https://mr-portfolio-developer.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-500 transition-colors"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-500/15 text-sm font-bold text-blue-600 dark:text-blue-400">
                MR
              </span>
              <span className="text-base font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Rashed</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
