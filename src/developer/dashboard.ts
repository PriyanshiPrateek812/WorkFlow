import { AccessTimeRounded, AccountTreeRounded, TaskAltRounded } from '@mui/icons-material'
import type { RoleDashboardContent } from '../common-components/components/dashboard/types'

const dashboard: RoleDashboardContent = {
  stats: [
    { label: 'My open pull requests', value: '4', icon: AccountTreeRounded, tone: 'violet', footLead: '2 ready to merge', footDetail: 'across 3 repos', visual: 'sparkline' },
    { label: 'Review comments', value: '9', icon: TaskAltRounded, tone: 'amber', footLead: '3 new', footDetail: 'since yesterday', visual: 'avatars' },
    { label: 'Attendance this week', value: '4 / 5 days', icon: AccessTimeRounded, tone: 'green', footLead: 'On track', footDetail: '1 day remaining', visual: 'progress' },
  ],
  activities: [
    { initials: 'AM', tone: 'blue', actor: 'Alex Morgan', action: 'requested your review', detail: 'API rate limit handling · #318', time: '18m' },
    { initials: 'CP', tone: 'green', actor: 'Casey Patel', action: 'commented on your PR', detail: 'Improve cache invalidation · #314', time: '44m' },
    { initials: 'JL', tone: 'pink', actor: 'Your build', action: 'passed', detail: 'feature/search-filters · Build #1084', time: '1h' },
    { initials: 'SR', tone: 'orange', actor: 'Sam Rivera', action: 'merged a pull request', detail: 'Update shared components · #309', time: '3h' },
  ],
  tasks: [
    { label: 'My pull requests', description: '2 are ready for review' },
    { label: 'Attendance', description: 'Remember to check out today' },
  ],
  activitySubtitle: 'Recent engineering updates',
  taskSubtitle: 'Your development work',
}

export default dashboard
