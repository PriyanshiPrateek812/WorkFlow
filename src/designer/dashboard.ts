import { AccessTimeRounded, AddRounded, TaskAltRounded } from '@mui/icons-material'
import type { RoleDashboardContent } from '../common-components/components/dashboard/types'

const dashboard: RoleDashboardContent = {
  stats: [
    { label: 'Stories in progress', value: '7', icon: TaskAltRounded, tone: 'violet', footLead: '3 updated today', footDetail: 'across 2 projects', visual: 'sparkline' },
    { label: 'Change requests', value: '3', icon: AddRounded, tone: 'amber', footLead: '1 draft', footDetail: '2 in review', visual: 'avatars' },
    { label: 'Attendance this week', value: '4 / 5 days', icon: AccessTimeRounded, tone: 'green', footLead: 'On track', footDetail: '1 day remaining', visual: 'progress' },
  ],
  activities: [
    { initials: 'PM', tone: 'pink', actor: 'Priya', action: 'shared feedback on your story', detail: 'Checkout accessibility · Web app', time: '20m' },
    { initials: 'AM', tone: 'blue', actor: 'Alex Morgan', action: 'approved a user story', detail: 'Saved payment methods · Checkout', time: '1h' },
    { initials: 'JL', tone: 'green', actor: 'Jordan Lee', action: 'linked a pull request', detail: 'Responsive checkout updates · #321', time: '2h' },
    { initials: 'SR', tone: 'orange', actor: 'Sam Rivera', action: 'commented on a CR', detail: 'Update account recovery flow', time: '4h' },
  ],
  tasks: [
    { label: 'Create a CR', description: 'Capture a change request for review' },
    { label: 'User stories', description: '2 stories need your input' },
    { label: 'Attendance', description: 'Remember to check out today' },
  ],
  activitySubtitle: 'Stories and changes in your projects',
  taskSubtitle: 'Your product design work',
}

export default dashboard
