import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { stages } from '../data/stages'

interface ProgressContextValue {
  completedSteps: string[]
  toggleStep: (id: string) => void
  isStepDone: (id: string) => boolean
  totalSteps: number
  completedCount: number
  progressPercent: number
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

const allStepIds = stages.flatMap((s) => s.steps.map((st) => st.id))

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completedSteps, setCompletedSteps] = useLocalStorage<string[]>('cpg_completed_steps', [])

  const value = useMemo(() => {
    const safe = completedSteps.filter((id) => allStepIds.includes(id))
    const totalSteps = allStepIds.length
    const completedCount = safe.length
    return {
      completedSteps: safe,
      toggleStep: (id: string) => {
        setCompletedSteps((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
      },
      isStepDone: (id: string) => safe.includes(id),
      totalSteps,
      completedCount,
      progressPercent: totalSteps === 0 ? 0 : Math.round((completedCount / totalSteps) * 100),
    }
  }, [completedSteps, setCompletedSteps])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
