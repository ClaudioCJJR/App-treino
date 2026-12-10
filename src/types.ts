export type MuscleGroup =
  | 'Peito' | 'Costas' | 'Ombros' | 'Trapézio' | 'Bíceps' | 'Tríceps'
  | 'Antebraços' | 'Quadríceps' | 'Posteriores' | 'Glúteos' | 'Panturrilha'
  | 'Lombar' | 'Abdômen'

export interface PlanSet { reps: number; weightKg: number | null; bodyweight: boolean }
export interface CatalogExercise { name: string; muscleGroup: MuscleGroup; kind: 'compound' | 'isolation'; restSeconds: number }
export interface RoutineItem { exerciseName: string; muscleGroup: MuscleGroup; kind: 'compound' | 'isolation'; restSeconds: number; sets: PlanSet[] }
export interface Routine { id: number; name: string; programId: number; slug?: string; weekdayLabel?: string; focus?: string; items: RoutineItem[] }
export interface Program { id: number; name: string }
export interface LoggedSet { exerciseName: string; reps: number; weightKg: number | null; bodyweight: boolean; done: boolean }
export interface Session { id: number; date: string; routineName: string; sets: LoggedSet[] }
export type Theme = 'auto' | 'claro' | 'escuro'
