import type { MuscleGroup, Workout, CreateWorkoutInput } from "../types";

const LS_KEYS = {
  workouts: "ft_workouts_v1",
} as const;

// lista
const DEFAULT_GROUPS: MuscleGroup[] = [
  { id: "abs", name: "Brzuch" },
  { id: "chest", name: "Klatka" },
  { id: "back", name: "Plecy" },
  { id: "legs", name: "Nogi" },
  { id: "arms", name: "Ramiona" },
  { id: "shoulders", name: "Barki" },
];

// pobranie treningow
function readWorkouts(): Workout[] {
  const raw = localStorage.getItem(LS_KEYS.workouts);
  if (!raw) return [];
  try {
    const data = JSON.parse(raw) as Workout[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// pobranie + posortowanie treningow
export async function getAllWorkouts(): Promise<Workout[]> {
  const all = readWorkouts();
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}


function writeWorkouts(workouts: Workout[]) {
  localStorage.setItem(LS_KEYS.workouts, JSON.stringify(workouts));
}

// generator ID
function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  // fallback
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}


 // API: grupy (kafelki) - pobranie grup
 
export async function getMuscleGroups(): Promise<MuscleGroup[]> {
  return DEFAULT_GROUPS;
}

// API: treningi wg. grupy treningu
export async function getWorkoutsByGroup(groupId: string): Promise<Workout[]> {
  const all = readWorkouts();
  return all
    .filter((w) => w.groupId === groupId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt)); 
}


// API: dodanie treningu

export async function createWorkout(
  groupId: string,
  input: CreateWorkoutInput
): Promise<Workout> {
  const title = input.title.trim();
  if (!title) {
    throw new Error("Podaj nazwę treningu.");
  }

  const workout: Workout = {
    id: newId(),
    groupId,
    title,
    createdAt: new Date().toISOString(),
    type: input.type || "siłowy",
    bpm: input.bpm || 0,
    duration: input.duration || 0,
  };

  const all = readWorkouts();
  all.push(workout);
  writeWorkouts(all);

  return workout;
}

// * API: usunięcie treningu 

export async function deleteWorkout(workoutId: string): Promise<void> {
  const all = readWorkouts();
  const next = all.filter((w) => w.id !== workoutId);
  writeWorkouts(next);
}

