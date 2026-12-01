import { AccessTimeRounded, ApprovalRounded, TaskAltRounded } from '@mui/icons-material'
import type { RoleDashboardContent } from '../common-components/components/dashboard/types'

const dashboard: RoleDashboardContent = {
  stats: [
    { label: 'Approvals in queue', value: '6', icon: ApprovalRounded, tone: 'violet', footLead: '2 high priority', footDetail: 'across your team', visual: 'sparkline' },
    { label: 'Team attendance', value: '96%', icon: AccessTimeRounded, tone: 'amber', footLead: '1 update', footDetail: 'needs follow-up', visual: 'avatars' },
    { label: 'Sprint progress', value: '78%', icon: TaskAltRounded, tone: 'green', footLead: 'Sprint 12', footDetail: '5 days left', visual: 'progress' },
  ],
  activities: [
    { initials: 'JL', tone: 'blue', actor: 'Jordan Lee', action: 'requested a review', detail: 'API pagination changes · #327', time: '9m' },
    { initials: 'SR', tone: 'orange', actor: 'Sam Rivera', action: 'marked a story complete', detail: 'Service health dashboard · Sprint 12', time: '36m' },
    { initials: 'TK', tone: 'pink', actor: 'Taylor Kim', action: 'shared a design update', detail: 'Navigation refresh · Product', time: '1h' },
    { initials: 'CP', tone: 'green', actor: 'Casey Patel', action: 'updated attendance', detail: 'Platform team · Today', time: '2h' },
  ],
  tasks: [
    { label: 'Approvals', description: '6 team items need your decision' },
    { label: 'Attendance', description: '1 team update needs follow-up' },
  ],
  activitySubtitle: 'Recent updates from your team',
  taskSubtitle: 'Your lead responsibilities',
}

export default dashboard
