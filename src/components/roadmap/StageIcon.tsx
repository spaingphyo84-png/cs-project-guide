import { Lightbulb, Map, Code2, Bug, Rocket } from 'lucide-react'
import type { Stage } from '../../types/content'

const icons = {
  Lightbulb,
  Map,
  Code2,
  Bug,
  Rocket,
}

export function StageIcon({ icon, size = 20 }: { icon: Stage['icon']; size?: number }) {
  const Icon = icons[icon]
  return <Icon size={size} />
}
