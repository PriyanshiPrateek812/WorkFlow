import type { SvgIconComponent } from '@mui/icons-material'

export type StatMetric = {
  label: string
  value: string
  icon: SvgIconComponent
  tone: 'violet' | 'amber' | 'green'
  footLead: string
  footDetail: string
  visual: 'sparkline' | 'avatars' | 'progress' | 'none'
  status?: boolean
}

export type ActivityItem = {
  initials: string
  tone: 'blue' | 'pink' | 'orange' | 'green'
  actor: string
  action: string
  detail: string
  time: string
}

export type DashboardTask = { label: string; description: string }

export type RoleDashboardContent = {
  stats: StatMetric[]
  activities: ActivityItem[]
  tasks: DashboardTask[]
  activitySubtitle: string
  taskSubtitle: string
}
