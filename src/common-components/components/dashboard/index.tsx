import { useState } from 'react'
import NavBar from '../navBar'
import Header from '../../organisms/Header'
import type { User } from '../../state/AuthContextStore'
import { getNavigationLabels, type Role } from '../../utils/utils'
import { ChevronRightRounded, DashboardRounded } from '@mui/icons-material'
import WelcomeRow from '../../molecules/welcomeRow'
import { OverviewGrid, StatsGrid } from './sections'
import type { RoleDashboardContent } from './types'
import adminDashboard from '../../../admin/dashboard'
import developerDashboard from '../../../developer/dashboard'
import designerDashboard from '../../../designer/dashboard'
import managerDashboard from '../../../manager/dashboard'
import leadDashboard from '../../../techlead/dashboard'

type DashboardPageProps = { user: User; onLogout: () => void }

const dashboardByRole: Record<Role, RoleDashboardContent> = {
  Admin: adminDashboard,
  Developer: developerDashboard,
  'Designer / BA': designerDashboard,
  Manager: managerDashboard,
  Lead: leadDashboard,
}

function DashboardPage({ user, onLogout }: DashboardPageProps) {
  const [activeItem, setActiveItem] = useState('Home')
  const [mobileOpen, setMobileOpen] = useState(false)

  const role = user.role
  const dashboard = dashboardByRole[role]
  const availableNavigation = getNavigationLabels(role)
  const roleTasks = dashboard.tasks.filter((task) => availableNavigation.includes(task.label))

  return (
    <div className="app-shell">
      <NavBar role={role} displayName={user.name} activeItem={activeItem} mobileOpen={mobileOpen} onNavigate={setActiveItem} onCloseMobile={() => setMobileOpen(false)} />
      <main className="main-panel">
        <Header mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} activeItem={activeItem} name={user.name} logout={onLogout} />

        <section className="page-content">
          <WelcomeRow name={user.name} />

          <StatsGrid stats={dashboard.stats} />

          <div className="section-heading">
            <div><h2>Your overview</h2><p>A quick look at the work that needs you.</p></div>
            <button className="text-button">View activity <ChevronRightRounded /></button>
          </div>

          <OverviewGrid activities={dashboard.activities} tasks={roleTasks} activitySubtitle={dashboard.activitySubtitle} taskSubtitle={dashboard.taskSubtitle} onNavigate={setActiveItem} />

          <footer className="page-footer"><span><DashboardRounded /> Your workspace</span></footer>
        </section>
      </main>
    </div>
  )
}

export default DashboardPage
