import { ApprovalRounded, CheckCircleRounded, ChevronRightRounded } from '@mui/icons-material'
import type { ActivityItem, DashboardTask, StatMetric } from './types'

type StatsGridProps = { stats: StatMetric[] }
export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="stats-grid">
      {stats.map(({ label, value, icon: Icon, tone, footLead, footDetail, visual, status }) => (
        <article className="stat-card" key={label} onClick={() => console.log(`Clicked on ${label}`)}>
          <div className="stat-top"><span className="stat-label">{label}</span><span className={`stat-icon stat-icon--${tone}`}><Icon /></span></div>
          <div className={`stat-value${status ? ' stat-value--status' : ''}`}>{status && <span className="status-dot" />}{value}</div>
          <div className="stat-foot">{footLead && <span className={tone === 'green' || footLead.startsWith('↗') ? 'trend-up' : tone === 'amber' ? 'stat-neutral' : ''}>{footLead}</span>}{footDetail && <span>{footDetail}</span>}</div>
          {visual === 'sparkline' && <div className="sparkline"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>}
          {visual === 'avatars' && <div className="mini-avatars"><span>JL</span><span>SR</span><span>+3</span></div>}
          {visual === 'progress' && <div className="build-track"><span /></div>}
        </article>
      ))}
    </div>
  )
}

type OverviewGridProps = {
  activities: ActivityItem[]
  tasks: DashboardTask[]
  activitySubtitle: string
  taskSubtitle: string
  onNavigate: (item: string) => void
}

export function OverviewGrid({ activities, tasks, activitySubtitle, taskSubtitle, onNavigate }: OverviewGridProps) {
  return (
    <div className="overview-grid">
      <article className="panel activity-panel">
        <div className="panel-heading"><div><h3>Recent activity</h3><span className="panel-subtitle">{activitySubtitle}</span></div><button className="more-button" aria-label="More activity options">···</button></div>
        <div className="activity-list">
          {activities.map((activity) => <ActivityRow key={`${activity.initials}-${activity.time}-${activity.action}`} activity={activity} />)}
        </div>
        <button className="panel-footer-button">See all activity <ChevronRightRounded /></button>
      </article>

      <article className="panel tasks-panel">
        <div className="panel-heading"><div><h3>Needs your attention</h3><span className="panel-subtitle">{taskSubtitle}</span></div><span className="task-count">{tasks.length}</span></div>
        <div className="task-list">
          {tasks.map((task, index) => <button className="task-row" key={task.label} onClick={() => onNavigate(task.label)}><span className={`task-icon task-icon--${index % 3}`}><ApprovalRounded /></span><span className="task-copy"><strong>{task.label}</strong><span>{task.description}</span></span><span className="task-arrow"><ChevronRightRounded /></span></button>)}
          {!tasks.length && <div className="empty-tasks"><CheckCircleRounded /><span>You’re all caught up</span></div>}
        </div>
        <button className="panel-footer-button">Open my tasks <ChevronRightRounded /></button>
      </article>
    </div>
  )
}

function ActivityRow({ activity }: { activity: ActivityItem }) {
  return (
    <div className="activity-entry">
      <div className={`activity-avatar avatar--${activity.tone}`}>{activity.initials}</div>
      <div className="activity-body"><p><strong>{activity.actor}</strong> {activity.action}</p><span>{activity.detail}</span></div>
      <time>{activity.time}</time>
    </div>
  )
}
