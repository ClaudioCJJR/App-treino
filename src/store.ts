import { SEED } from './seed'
import type { CatalogExercise, Program, Routine, Session, Theme } from './types'

const KEY = 'app-treino-v1'

export interface AppState {
  programs: Program[]
  routines: Routine[]
  catalog: CatalogExercise[]
  sessions: Session[]
  theme: Theme
}

function seedState(): AppState {
  return {
    programs: SEED.programs.map((p) => ({ id: p.id, name: p.name })),
    routines: SEED.routines.map((r) => ({
      id: r.id,
      name: r.name,
      programId: r.programId,
      slug: r.slug,
      weekdayLabel: r.weekdayLabel,
      focus: r.focus,
      items: r.items.map((it) => ({
        exerciseName: it.exerciseName,
        muscleGroup: it.muscleGroup,
        kind: it.kind,
        restSeconds: it.restSeconds,
        sets: it.sets.map((s) => ({ reps: s.reps, weightKg: s.weightKg, bodyweight: s.bodyweight })),
      })),
    })),
    catalog: SEED.catalog.map((c) => ({ ...c })),
    sessions: SEED.sessions.map((s) => ({
      id: s.id,
      date: s.date,
      routineName: s.routineName,
      sets: s.sets.map((x) => ({ ...x, done: true })),
    })),
    theme: 'auto',
  }
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return seedState()
    const parsed = JSON.parse(raw) as AppState
    if (!parsed.programs?.length || !parsed.routines?.length) return seedState()
    return parsed
  } catch {
    return seedState()
  }
}

export function saveState(state: AppState) {
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function resetState(): AppState {
  const s = seedState()
  saveState(s)
  return s
}

/** Última carga registrada de um exercício (para sugestão e alerta de anomalia). */
export function lastSetsFor(state: AppState, exerciseName: string) {
  for (let i = state.sessions.length - 1; i >= 0; i--) {
    const sets = state.sessions[i].sets.filter((s) => s.exerciseName === exerciseName)
    if (sets.length) return sets
  }
  return []
}

export function lastMaxWeight(state: AppState, exerciseName: string): number | null {
  const sets = lastSetsFor(state, exerciseName)
  const weights = sets.map((s) => s.weightKg ?? 0).filter((w) => w > 0)
  return weights.length ? Math.max(...weights) : null
}

export function stravaSummary(session: Session): string {
  const byExercise = new Map<string, string[]>()
  for (const s of session.sets) {
    const label = s.bodyweight ? `${s.reps}×PC` : `${s.reps}×${s.weightKg ?? 0} kg`
    const list = byExercise.get(s.exerciseName) ?? []
    list.push(label)
    byExercise.set(s.exerciseName, list)
  }
  const lines = [`${session.routineName} — ${session.date}`]
  for (const [name, sets] of byExercise) lines.push(`${name}: ${sets.join(', ')}`)
  return lines.join('\n')
}

export function volumeKg(session: Session): number {
  return session.sets.reduce((acc, s) => acc + (s.bodyweight ? 0 : (s.weightKg ?? 0) * s.reps), 0)
}
