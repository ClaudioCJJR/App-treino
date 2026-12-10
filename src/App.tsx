import { useEffect, useMemo, useState } from 'react'
import { SEED } from './seed'
import { loadState, saveState, lastMaxWeight, lastSetsFor, stravaSummary, volumeKg } from './store'
import type { AppState } from './store'
import type { LoggedSet, Routine, Session, Theme } from './types'
import './index.css'

type Tab = 'inicio' | 'historico' | 'evolucao' | 'biblioteca' | 'integrar'

const WEEKDAY_ROUTINE: Record<number, string> = { 1: 'Upper A', 2: 'Lower A', 4: 'Upper B', 5: 'Lower B' }
const UPPER_LOWER_ORDER = ['Upper A', 'Lower A', 'Upper B', 'Lower B']

function norm(s: string) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}
function fmtRest(sec: number) {
  return sec >= 60 ? `${Math.floor(sec / 60)}'${String(sec % 60).padStart(2, '0')}"` : `${sec}s`
}
function fmtClock(sec: number) {
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState())
  const [tab, setTab] = useState<Tab>('inicio')
  const [activeRoutine, setActiveRoutine] = useState<Routine | null>(null)
  const [activeSets, setActiveSets] = useState<LoggedSet[]>([])
  const [restLeft, setRestLeft] = useState<number | null>(null)
  const [finished, setFinished] = useState<Session | null>(null)
  const [copied, setCopied] = useState(false)
  const [search, setSearch] = useState('')
  const [groupFilter, setGroupFilter] = useState<string>('Todos')
  const [expandedProgram, setExpandedProgram] = useState<number | null>(null)
  const [expandedRoutine, setExpandedRoutine] = useState<number | null>(null)
  const [templatePreview, setTemplatePreview] = useState<string | null>(null)
  const [newExName, setNewExName] = useState('')
  const [newExGroup, setNewExGroup] = useState('Peito')
  const [evolutionEx, setEvolutionEx] = useState<string>('Supino inclinado com halteres')
  const [warning, setWarning] = useState<string | null>(null)

  useEffect(() => { saveState(state) }, [state])

  // Tema: auto segue o sistema; claro/escuro fixam.
  const resolvedTheme = state.theme === 'auto'
    ? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro')
    : state.theme

  useEffect(() => {
    if (restLeft === null) return
    if (restLeft <= 0) { setRestLeft(null); return }
    const t = setTimeout(() => setRestLeft((v) => (v === null ? null : v - 1)), 1000)
    return () => clearTimeout(t)
  }, [restLeft])

  const todayRoutine = useMemo(() => {
    const upperLower = state.routines.filter((r) => r.programId === 5)
    const today = WEEKDAY_ROUTINE[new Date().getDay()]
    if (today) return upperLower.find((r) => r.name === today) ?? upperLower[0]
    const idx = UPPER_LOWER_ORDER.findIndex((n) => n === (state.sessions[state.sessions.length - 1]?.routineName))
    return upperLower[(idx + 1) % upperLower.length] ?? upperLower[0]
  }, [state])

  const totalVolume = state.sessions.reduce((a, s) => a + volumeKg(s), 0)

  function startWorkout(routine: Routine) {
    const sets: LoggedSet[] = []
    for (const item of routine.items) {
      const last = lastSetsFor(state, item.exerciseName)
      item.sets.forEach((plan, i) => {
        const suggested = last[i] ?? last[last.length - 1]
        sets.push({
          exerciseName: item.exerciseName,
          reps: plan.reps,
          weightKg: suggested && !suggested.bodyweight ? suggested.weightKg : plan.weightKg,
          bodyweight: suggested ? suggested.bodyweight : plan.bodyweight,
          done: false,
        })
      })
    }
    setActiveRoutine(routine)
    setActiveSets(sets)
    setFinished(null)
    setWarning(null)
  }

  function updateSet(idx: number, patch: Partial<LoggedSet>) {
    setActiveSets((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)))
  }

  function validateSet(idx: number, restSeconds: number) {
    const s = activeSets[idx]
    const max = lastMaxWeight(state, s.exerciseName)
    if (!s.bodyweight && s.weightKg && max && s.weightKg > 1.8 * max) {
      setWarning(`Carga de ${s.weightKg} kg em ${s.exerciseName} está muito acima da última máxima (${max} kg). Confere se não é erro de digitação?`)
    } else {
      setWarning(null)
    }
    updateSet(idx, { done: true })
    setRestLeft(restSeconds)
  }

  function finishWorkout() {
    if (!activeRoutine) return
    const session: Session = {
      id: Date.now(),
      date: new Date().toISOString().slice(0, 10),
      routineName: activeRoutine.name,
      sets: activeSets.filter((s) => s.done),
    }
    setState((prev) => ({ ...prev, sessions: [...prev.sessions, session] }))
    setFinished(session)
    setActiveRoutine(null)
    setRestLeft(null)
  }

  function applyTemplate(templateId: string) {
    const tpl = SEED.templates.find((t) => t.id === templateId)
    if (!tpl) return
    const programId = Date.now()
    const routines: Routine[] = tpl.routines.map((tr, i) => ({
      id: programId + i + 1,
      name: tr.name,
      programId,
      weekdayLabel: tr.weekdayLabel,
      focus: tr.focus,
      items: tr.exercises.map((name) => {
        const cat = state.catalog.find((c) => c.name === name)
        return {
          exerciseName: name,
          muscleGroup: cat?.muscleGroup ?? 'Peito',
          kind: cat?.kind ?? 'compound',
          restSeconds: cat?.restSeconds ?? 90,
          sets: [{ reps: 12, weightKg: null, bodyweight: false }, { reps: 12, weightKg: null, bodyweight: false }, { reps: 12, weightKg: null, bodyweight: false }],
        }
      }),
    }))
    // Aditivo por padrão: nunca substitui os programas existentes.
    setState((prev) => ({ ...prev, programs: [...prev.programs, { id: programId, name: tpl.name }], routines: [...prev.routines, ...routines] }))
    setTemplatePreview(null)
  }

  function addExercise() {
    const name = newExName.trim()
    if (!name) return
    if (state.catalog.some((c) => norm(c.name) === norm(name))) return
    setState((prev) => ({ ...prev, catalog: [...prev.catalog, { name, muscleGroup: newExGroup as never, kind: 'isolation', restSeconds: 60 }] }))
    setNewExName('')
  }

  const filteredCatalog = state.catalog.filter((c) => {
    const okGroup = groupFilter === 'Todos' || c.muscleGroup === groupFilter
    const okSearch = !search || norm(c.name).includes(norm(search)) || norm(c.muscleGroup).includes(norm(search))
    return okGroup && okSearch
  })

  const historyByDay = useMemo(() => {
    const map = new Map<string, Session[]>()
    for (const s of [...state.sessions].sort((a, b) => b.date.localeCompare(a.date))) {
      map.set(s.date, [...(map.get(s.date) ?? []), s])
    }
    return [...map.entries()]
  }, [state.sessions])

  const evolution = useMemo(() => {
    const map = new Map<string, { reps: number; kg: number; max: number }>()
    for (const s of state.sessions) {
      for (const set of s.sets.filter((x) => x.exerciseName === evolutionEx)) {
        const cur = map.get(s.date) ?? { reps: 0, kg: 0, max: 0 }
        cur.reps += set.reps
        cur.kg += set.bodyweight ? 0 : (set.weightKg ?? 0) * set.reps
        cur.max = Math.max(cur.max, set.weightKg ?? 0)
        map.set(s.date, cur)
      }
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]))
  }, [state.sessions, evolutionEx])

  const setTheme = (t: Theme) => setState((prev) => ({ ...prev, theme: t }))

  return (
    <div className="app" data-theme={resolvedTheme}>
      <header className="topbar">
        <div>
          <h1>App de Treino</h1>
          <p className="muted">Hipertrofia · 4× por semana</p>
        </div>
        <div className="theme-chips" aria-label="Aparência">
          {(['auto', 'claro', 'escuro'] as Theme[]).map((t) => (
            <button key={t} className={state.theme === t ? 'chip active' : 'chip'} onClick={() => setTheme(t)}>
              {t === 'auto' ? 'Automático' : t === 'claro' ? 'Claro' : 'Escuro'}
            </button>
          ))}
        </div>
      </header>

      {activeRoutine ? (
        <main className="workout">
          <button className="link" onClick={() => setActiveRoutine(null)}>← Sair do treino</button>
          <h2>{activeRoutine.name}</h2>
          <p className="muted">{activeRoutine.focus ?? ''} · {activeSets.filter((s) => s.done).length}/{activeSets.length} séries feitas</p>
          {restLeft !== null && (
            <div className="rest-banner" role="timer">Descanso: {fmtClock(restLeft)} <button onClick={() => setRestLeft(null)}>Pular</button></div>
          )}
          {warning && <div className="warning">{warning}</div>}
          {activeRoutine.items.map((item) => {
            const idxs = activeSets.map((s, i) => (s.exerciseName === item.exerciseName ? i : -1)).filter((i) => i >= 0)
            return (
              <section key={item.exerciseName} className="card exercise">
                <h3>{item.exerciseName}</h3>
                <p className="muted">Objetivo {item.sets.length}× {item.sets[0]?.reps}–{item.sets[item.sets.length - 1]?.reps} reps · pausa {fmtRest(item.restSeconds)}</p>
                {idxs.map((idx, j) => {
                  const s = activeSets[idx]
                  return (
                    <div key={idx} className={s.done ? 'set-row done' : 'set-row'}>
                      <span className="set-num">Série {j + 1}</span>
                      <label>Reps <input type="number" min={0} value={s.reps} onChange={(e) => updateSet(idx, { reps: Number(e.target.value) })} /></label>
                      <label>Carga (kg) <input type="number" min={0} step={0.5} value={s.bodyweight ? '' : (s.weightKg ?? '')} disabled={s.bodyweight} onChange={(e) => updateSet(idx, { weightKg: Number(e.target.value) })} /></label>
                      <button className={s.bodyweight ? 'chip active' : 'chip'} onClick={() => updateSet(idx, { bodyweight: !s.bodyweight, weightKg: null })}>PC</button>
                      <button className="btn-primary" disabled={s.done} onClick={() => validateSet(idx, item.restSeconds)}>
                        {s.done ? '✓ Feita' : 'Validar série'}
                      </button>
                    </div>
                  )
                })}
              </section>
            )
          })}
          <button className="btn-primary big" onClick={finishWorkout}>Concluir treino</button>
        </main>
      ) : finished ? (
        <main>
          <section className="card">
            <h2>Treino concluído!</h2>
            <p className="muted">{finished.routineName} · {finished.date} · {finished.sets.length} séries</p>
            <pre className="strava">{stravaSummary(finished)}</pre>
            <button className="btn-primary" onClick={() => { navigator.clipboard?.writeText(stravaSummary(finished)); setCopied(true) }}>
              {copied ? 'Copiado!' : 'Copiar resumo pro Strava'}
            </button>
            <button className="link" onClick={() => { setFinished(null); setTab('inicio') }}>Voltar ao início</button>
          </section>
        </main>
      ) : tab === 'inicio' ? (
        <main>
          <section className="card today">
            <p className="muted">Treino de hoje</p>
            <h2>Começar treino de hoje: {todayRoutine?.name}</h2>
            <p className="muted">{todayRoutine?.focus ?? ''} · {todayRoutine?.items.length} exercícios · {todayRoutine?.items.reduce((a, i) => a + i.sets.length, 0)} séries</p>
            <button className="btn-primary big" onClick={() => todayRoutine && startWorkout(todayRoutine)}>Começar {todayRoutine?.name}</button>
          </section>

          <section className="stats">
            <div className="stat"><strong>{state.sessions.length}</strong><span>treinos feitos</span></div>
            <div className="stat"><strong>{(totalVolume / 1000).toFixed(1)} t</strong><span>volume total</span></div>
            <div className="stat"><strong>{state.catalog.length}</strong><span>exercícios</span></div>
          </section>

          <h2>Seus programas</h2>
          {state.programs.map((p) => (
            <section key={p.id} className="card">
              <button className="program-head" onClick={() => setExpandedProgram(expandedProgram === p.id ? null : p.id)}>
                <strong>{p.name}</strong>
                <span className="muted">{state.routines.filter((r) => r.programId === p.id).length} treinos</span>
              </button>
              {expandedProgram === p.id && state.routines.filter((r) => r.programId === p.id).map((r) => (
                <div key={r.id} className="routine-row">
                  <button className="routine-name" onClick={() => setExpandedRoutine(expandedRoutine === r.id ? null : r.id)}>
                    {r.name} {r.weekdayLabel ? `· ${r.weekdayLabel}` : ''} <span className="muted">— {r.items.length} exercícios, {r.items.reduce((a, i) => a + i.sets.length, 0)} séries</span>
                  </button>
                  <button className="btn-primary" onClick={() => startWorkout(r)}>Começar</button>
                  {expandedRoutine === r.id && (
                    <ul className="plan-list">
                      {r.items.map((it) => (
                        <li key={it.exerciseName}>
                          {it.exerciseName} — {it.sets.map((s) => (s.bodyweight ? `${s.reps}×PC` : `${s.reps}×${s.weightKg ?? '—'} kg`)).join(', ')}
                          <span className="muted"> · pausa {fmtRest(it.restSeconds)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          ))}

          <h2>Modelos prontos</h2>
          <p className="muted">Um toque cria o programa inteiro ao lado dos seus — nada é substituído.</p>
          {SEED.templates.map((tpl) => (
            <section key={tpl.id} className="card">
              <strong>{tpl.name}</strong>
              <p className="muted">{tpl.tagline} · {tpl.sessionsPerWeek}× por semana</p>
              <button className="link" onClick={() => setTemplatePreview(templatePreview === tpl.id ? null : tpl.id)}>
                {templatePreview === tpl.id ? 'Ocultar exercícios' : 'Ver exercícios do modelo'}
              </button>
              {templatePreview === tpl.id && (
                <ul className="plan-list">
                  {tpl.routines.map((tr) => (
                    <li key={tr.name}><strong>{tr.name}</strong> — {tr.exercises.join(', ')}</li>
                  ))}
                </ul>
              )}
              <button className="btn-primary" onClick={() => applyTemplate(tpl.id)}>Usar modelo</button>
            </section>
          ))}
        </main>
      ) : tab === 'historico' ? (
        <main>
          <h2>Histórico por dia</h2>
          {historyByDay.map(([date, sessions]) => (
            <section key={date} className="card">
              <h3>{date}</h3>
              {sessions.map((s) => (
                <div key={s.id}>
                  <strong>{s.routineName}</strong>
                  <span className="muted"> — {s.sets.length} séries · {(volumeKg(s) / 1000).toFixed(1)} t</span>
                  <ul className="plan-list">
                    {[...new Set(s.sets.map((x) => x.exerciseName))].map((name) => (
                      <li key={name}>{name}: {s.sets.filter((x) => x.exerciseName === name).map((x) => (x.bodyweight ? `${x.reps}×PC` : `${x.reps}×${x.weightKg ?? 0} kg`)).join(', ')}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </main>
      ) : tab === 'evolucao' ? (
        <main>
          <h2>Evolução por exercício</h2>
          <label>Exercício
            <select value={evolutionEx} onChange={(e) => setEvolutionEx(e.target.value)}>
              {[...new Set(state.sessions.flatMap((s) => s.sets.map((x) => x.exerciseName)))].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
          <section className="card">
            {evolution.length === 0 && <p className="muted">Sem registros para este exercício ainda.</p>}
            {evolution.map(([date, v]) => (
              <div key={date} className="evolution-row">
                <strong>{date}</strong>
                <span>{v.reps} reps · {(v.kg / 1000).toFixed(1)} t · máx. {v.max} kg</span>
              </div>
            ))}
          </section>
        </main>
      ) : tab === 'biblioteca' ? (
        <main>
          <h2>Biblioteca</h2>
          <input className="search" placeholder="Pesquisar exercício…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select value={groupFilter} onChange={(e) => setGroupFilter(e.target.value)}>
            <option>Todos</option>
            {SEED.muscleGroups.map((g) => (<option key={g}>{g}</option>))}
          </select>
          <ul className="catalog">
            {filteredCatalog.map((c) => (
              <li key={c.name} className="card"><strong>{c.name}</strong><span className="muted"> · {c.muscleGroup} · pausa {fmtRest(c.restSeconds)}</span></li>
            ))}
          </ul>
          {filteredCatalog.length === 0 && <p className="muted">Nenhum exercício encontrado.</p>}
          <section className="card">
            <h3>Incluir exercício próprio</h3>
            <input placeholder="Nome do exercício" value={newExName} onChange={(e) => setNewExName(e.target.value)} />
            <label>Grupo muscular
              <select value={newExGroup} onChange={(e) => setNewExGroup(e.target.value)}>
                {SEED.muscleGroups.map((g) => (<option key={g}>{g}</option>))}
              </select>
            </label>
            <button className="btn-primary" onClick={addExercise}>Adicionar à biblioteca</button>
          </section>
        </main>
      ) : (
        <main>
          <h2>Integrar</h2>
          <section className="card">
            <h3>Aparência</h3>
            <p className="muted">O padrão é Automático (segue o sistema). Escolha Claro ou Escuro para fixar.</p>
            <div className="theme-chips">
              {(['auto', 'claro', 'escuro'] as Theme[]).map((t) => (
                <button key={t} className={state.theme === t ? 'chip active' : 'chip'} onClick={() => setTheme(t)}>
                  {t === 'auto' ? 'Automático' : t === 'claro' ? 'Claro' : 'Escuro'}
                </button>
              ))}
            </div>
          </section>
          <section className="card">
            <h3>Strava</h3>
            <p className="muted">Ao concluir um treino, o app gera um resumo no formato WeightTraining (texto) pronto para colar como atividade manual no Strava. A sincronização automática ainda depende do OAuth do Strava.</p>
            {state.sessions.length > 0 && <pre className="strava">{stravaSummary(state.sessions[state.sessions.length - 1])}</pre>}
          </section>
          <section className="card">
            <h3>Muse</h3>
            <p className="muted">O registro pelo chat usa os mesmos dados: o Muse passa as séries exercício por exercício e o treino aparece aqui no histórico.</p>
          </section>
          <button className="link" onClick={() => { if (confirm('Restaurar os dados iniciais (Upper/Lower e sessões de 07/12 a 10/12)?')) { localStorage.clear(); window.location.reload() } }}>
            Restaurar dados iniciais
          </button>
        </main>
      )}

      <nav className="bottomnav">
        {(['inicio', 'historico', 'evolucao', 'biblioteca', 'integrar'] as Tab[]).map((t) => (
          <button key={t} className={tab === t && !activeRoutine ? 'active' : ''} onClick={() => { setTab(t); setFinished(null) }}>
            {t === 'inicio' ? 'Início' : t === 'historico' ? 'Histórico' : t === 'evolucao' ? 'Evolução' : t === 'biblioteca' ? 'Biblioteca' : 'Integrar'}
          </button>
        ))}
      </nav>
    </div>
  )
}
