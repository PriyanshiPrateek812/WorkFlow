import { ApprovalRounded, BuildRounded, TaskAltRounded } from '@mui/icons-material'
import type { RoleDashboardContent } from '../common-components/components/dashboard/types'

const dashboard: RoleDashboardContent = {
  stats: [
    { label: 'Open items', value: '12', icon: TaskAltRounded, tone: 'violet', footLead: '↗ 8.2%', footDetail: 'vs. last week', visual: 'sparkline' },
    { label: 'Awaiting your review', value: '16', icon: ApprovalRounded, tone: 'amber', footLead: 'Needs attention', footDetail: 'across 3 projects', visual: 'avatars' },
    { label: 'Build health', value: 'All systems go', icon: BuildRounded, tone: 'green', footLead: 'Last build', footDetail: '12 min ago', visual: 'progress', status: true },
  ],
  activities: [
    { initials: 'JL', tone: 'blue', actor: 'Jordan Lee', action: 'opened a pull request', detail: 'feat: update dashboard filters · #248', time: '12m' },
    { initials: 'TK', tone: 'pink', actor: 'Taylor Kim', action: 'submitted a story for review', detail: 'Onboarding flow refinements · Product', time: '38m' },
    { initials: 'SR', tone: 'orange', actor: 'Sam Rivera', action: 'submitted attendance', detail: 'Engineering team · Today', time: '1h' },
    { initials: 'CP', tone: 'green', actor: 'Casey Patel', action: 'triggered a new build', detail: 'main · Build #1084 passed', time: '2h' },
  ],
  tasks: [
    { label: 'Attendance approvals', description: '8 requests waiting for review' },
    { label: 'Approve PRs', description: '5 pull requests need a decision' },
    { label: 'Story approvals', description: '3 stories ready for review' },
  ],
  activitySubtitle: 'Across your workspace',
  taskSubtitle: 'Items assigned to you',
}

export default dashboard
