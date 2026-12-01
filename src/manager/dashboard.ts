import { AccessTimeRounded, ApprovalRounded, TaskAltRounded } from '@mui/icons-material'
import type { RoleDashboardContent } from '../common-components/components/dashboard/types'

const dashboard: RoleDashboardContent = {
  stats: [
    { label: 'PRs awaiting approval', value: '5', icon: ApprovalRounded, tone: 'violet', footLead: '2 need attention', footDetail: 'across 3 teams', visual: 'sparkline' },
    { label: 'Team attendance', value: '92%', icon: AccessTimeRounded, tone: 'amber', footLead: '4 updates', footDetail: 'need review', visual: 'avatars' },
    { label: 'Team delivery', value: 'On track', icon: TaskAltRounded, tone: 'green', footLead: 'Sprint 12', footDetail: 'ends Friday', visual: 'progress', status: true },
  ],
  activities: [
    { initials: 'JL', tone: 'blue', actor: 'Jordan Lee', action: 'requested PR approval', detail: 'Improve search filters · #318', time: '15m' },
    { initials: 'TK', tone: 'pink', actor: 'Taylor Kim', action: 'updated a project story', detail: 'Checkout improvements · Product', time: '52m' },
    { initials: 'CP', tone: 'green', actor: 'Casey Patel', action: 'completed attendance', detail: 'Platform team · Today', time: '1h' },
    { initials: 'AM', tone: 'orange', actor: 'Alex Morgan', action: 'posted a team update', detail: 'Release readiness · Sprint 12', time: '3h' },
  ],
  tasks: [
    { label: 'Approve PRs', description: '5 pull requests are waiting' },
    { label: 'Attendance', description: '4 team updates need review' },
  ],
  activitySubtitle: 'Updates from your teams',
  taskSubtitle: 'Reviews for your team',
}

export default dashboard
