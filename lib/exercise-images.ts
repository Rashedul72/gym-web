/**
 * Exercise image mapping
 * Images should be anatomical fitness illustrations with:
 * - White or transparent background
 * - Exercise pose clearly shown
 * - Target muscle highlighted in red/orange
 * - Consistent style across all exercises
 *
 * Place PNG files in: public/images/workouts/
 */

export const exerciseImages: Record<string, { src: string; alt: string }> = {
  // Day 1: Chest + Triceps
  "Bench Press": {
    src: "/images/workouts/bench-press.png",
    alt: "Person lying on bench pressing barbell upward, chest muscles highlighted",
  },
  "Incline Dumbbell Press": {
    src: "/images/workouts/incline-dumbbell-press.png",
    alt: "Person on incline bench pressing dumbbells, upper chest highlighted",
  },
  "Chest Fly Machine/Dumbbell": {
    src: "/images/workouts/chest-fly.png",
    alt: "Person performing dumbbell fly with arms extended, pectoral muscles highlighted",
  },
  "Dips": {
    src: "/images/workouts/dips.png",
    alt: "Person on parallel bars performing dips, triceps and lower chest highlighted",
  },
  "Triceps Pushdown": {
    src: "/images/workouts/triceps-pushdown.png",
    alt: "Person pushing cable bar downward, triceps highlighted",
  },
  "Overhead Triceps Extension": {
    src: "/images/workouts/overhead-triceps-extension.png",
    alt: "Person extending dumbbell overhead behind head, triceps highlighted",
  },

  // Day 2: Back + Biceps
  "Lat Pulldown": {
    src: "/images/workouts/lat-pulldown.png",
    alt: "Person pulling bar down to chest on pulldown machine, lats highlighted",
  },
  "Barbell Row": {
    src: "/images/workouts/barbell-row.png",
    alt: "Person bent over rowing barbell to torso, back muscles highlighted",
  },
  "Seated Cable Row": {
    src: "/images/workouts/seated-cable-row.png",
    alt: "Person seated pulling cable handle to midsection, mid-back highlighted",
  },
  "Deadlift": {
    src: "/images/workouts/deadlift.png",
    alt: "Person lifting barbell from floor with straight back, posterior chain highlighted",
  },
  "Barbell Curl": {
    src: "/images/workouts/barbell-curl.png",
    alt: "Person standing curling barbell upward, biceps highlighted",
  },
  "Hammer Curl": {
    src: "/images/workouts/hammer-curl.png",
    alt: "Person curling dumbbells with neutral grip, brachialis and biceps highlighted",
  },

  // Day 3: Shoulders + Abs
  "Shoulder Press Machine/Dumbbell": {
    src: "/images/workouts/shoulder-press.png",
    alt: "Person pressing dumbbells overhead, deltoid muscles highlighted",
  },
  "Lateral Raise": {
    src: "/images/workouts/lateral-raise.png",
    alt: "Person raising dumbbells to sides, lateral deltoids highlighted",
  },
  "Front Raise": {
    src: "/images/workouts/front-raise.png",
    alt: "Person raising dumbbells forward, anterior deltoids highlighted",
  },
  "Rear Delt Fly": {
    src: "/images/workouts/rear-delt-fly.png",
    alt: "Person bent over performing reverse fly, rear deltoids highlighted",
  },
  "Shrugs": {
    src: "/images/workouts/shrugs.png",
    alt: "Person shrugging heavy dumbbells upward, trapezius muscles highlighted",
  },
  "Hanging Leg Raise": {
    src: "/images/workouts/hanging-leg-raise.png",
    alt: "Person hanging from bar raising legs, lower abs highlighted",
  },
  "Plank": {
    src: "/images/workouts/plank.png",
    alt: "Person in plank position on forearms, core muscles highlighted",
  },

  // Day 4: Legs
  "Squat": {
    src: "/images/workouts/squat.png",
    alt: "Person performing barbell back squat, quadriceps and glutes highlighted",
  },
  "Leg Press": {
    src: "/images/workouts/leg-press.png",
    alt: "Person pushing plate on leg press machine, quadriceps highlighted",
  },
  "Leg Extension": {
    src: "/images/workouts/leg-extension.png",
    alt: "Person extending legs on machine, quadriceps highlighted",
  },
  "Leg Curl": {
    src: "/images/workouts/leg-curl.png",
    alt: "Person curling legs on machine, hamstrings highlighted",
  },
  "Calf Raise": {
    src: "/images/workouts/calf-raise.png",
    alt: "Person raising heels on platform, calf muscles highlighted",
  },

  // Day 5: Chest + Back Heavy
  "Incline Bench Press": {
    src: "/images/workouts/incline-bench-press.png",
    alt: "Person pressing barbell on incline bench, upper chest highlighted",
  },
  "Pull-up": {
    src: "/images/workouts/pull-up.png",
    alt: "Person pulling body up on bar, lats and biceps highlighted",
  },
  "Dumbbell Press": {
    src: "/images/workouts/dumbbell-press.png",
    alt: "Person pressing dumbbells on flat bench, chest muscles highlighted",
  },
  "T-Bar Row": {
    src: "/images/workouts/t-bar-row.png",
    alt: "Person rowing T-bar to chest, mid-back muscles highlighted",
  },
  "Cable Crossover": {
    src: "/images/workouts/cable-crossover.png",
    alt: "Person pulling cables inward crossing at center, inner chest highlighted",
  },

  // Day 6: Arms + Abs
  "Preacher Curl": {
    src: "/images/workouts/preacher-curl.png",
    alt: "Person curling barbell on preacher bench, biceps highlighted",
  },
  "Triceps Dips": {
    src: "/images/workouts/triceps-dips.png",
    alt: "Person performing dips on parallel bars, triceps highlighted",
  },
  "Skull Crusher": {
    src: "/images/workouts/skull-crusher.png",
    alt: "Person lying on bench lowering barbell to forehead, triceps highlighted",
  },
  "Cable Curl": {
    src: "/images/workouts/cable-curl.png",
    alt: "Person curling cable bar upward, biceps highlighted",
  },
  "Abs: Crunch + Leg Raise": {
    src: "/images/workouts/crunch-leg-raise.png",
    alt: "Person performing crunch and leg raise, abdominal muscles highlighted",
  },
};
