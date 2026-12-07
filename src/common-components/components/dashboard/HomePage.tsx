import { ChevronRightRounded, DashboardRounded } from '@mui/icons-material'
import WelcomeRow from '../../molecules/welcomeRow'
import { OverviewGrid, StatsGrid } from './sections'
import type { RoleDashboardContent } from './types'
import type { User } from '../../state/AuthContextStore'
import { getNavigationLabels, navigationByRole, type Role } from '../../utils/utils'
import { useNavigate } from 'react-router-dom'
import adminDashboard from '../../../admin/dashboard'
import developerDashboard from '../../../developer/dashboard'
import designerDashboard from '../../../designer/dashboard'
import managerDashboard from '../../../manager/dashboard'
import leadDashboard from '../../../techlead/dashboard'

const dashboardByRole: Record<Role, RoleDashboardContent> = {
  Admin: adminDashboard,
  Developer: developerDashboard,
  'Designer / BA': designerDashboard,
  Manager: managerDashboard,
  Lead: leadDashboard,
}

export default function HomePage({ user }: { user: User }) {
  const navigate = useNavigate()
  const dashboard = dashboardByRole[user.role]
  const availableNavigation = getNavigationLabels(user.role)
  const roleTasks = dashboard.tasks.filter((task) => availableNavigation.includes(task.label))

  return (
    <>
      <WelcomeRow name={user.name} />
      <StatsGrid stats={dashboard.stats} />
      <div className="section-heading">
        <div><h2>Your overview</h2><p>A quick look at the work that needs you.</p></div>
        <button className="text-button">View activity <ChevronRightRounded /></button>
      </div>
      <OverviewGrid activities={dashboard.activities} tasks={roleTasks} activitySubtitle={dashboard.activitySubtitle} taskSubtitle={dashboard.taskSubtitle} onNavigate={(label) => {
        const destination = navigationByRole[user.role].find((item) => item.label === label)
        if (destination) navigate(destination.path)
      }} />
      <footer className="page-footer"><span><DashboardRounded /> Your workspace</span></footer>
    </>
  )
}
