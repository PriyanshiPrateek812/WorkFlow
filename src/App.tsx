import type { ComponentType } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from './LoginPage'
import NotFound from './common-components/components/NotFound'
import DashboardLayout from './common-components/components/dashboard'
import RequireAuth from './common-components/components/RequireAuth'
import HomePage from './common-components/components/dashboard/HomePage'
import { useAuth } from './common-components/state/useAuth'
import { navigationByRole, type Role } from './common-components/utils/utils'
import AdminAttendanceApprovals from './admin/pages/AttendanceApprovalsPage'
import AdminApprovePrs from './admin/pages/ApprovePrsPage'
import AdminBuildPipeline from './admin/pages/BuildPipelinePage'
import AdminStoryApprovals from './admin/pages/StoryApprovalsPage'
import DeveloperPullRequests from './developer/pages/MyPullRequestsPage'
// import DeveloperAttendance from './developer/pages/AttendancePage'
import AttendanceLogHrs from './common-components/components/attendanceLogHrs'
import DesignerAttendance from './designer/pages/AttendancePage'
import DesignerCreateCr from './designer/pages/CreateCrPage'
import DesignerUserStories from './designer/pages/UserStoriesPage'
import ManagerAttendance from './manager/pages/AttendancePage'
import ManagerApprovePrs from './manager/pages/ApprovePrsPage'
import LeadAttendance from './techlead/pages/AttendancePage'
import LeadApprovals from './techlead/pages/ApprovalsPage'
import './App.css'

const pageByRoleAndPath: Record<Role, Record<string, ComponentType>> = {
  Admin: {
    '/attendance-approvals': AdminAttendanceApprovals,
    '/approve-prs': AdminApprovePrs,
    '/build-pipeline': AdminBuildPipeline,
    '/story-approvals': AdminStoryApprovals,
  },
  Developer: {
    '/my-pull-requests': DeveloperPullRequests,
    '/attendance': AttendanceLogHrs,
  },
  'Designer / BA': {
    '/attendance': DesignerAttendance,
    '/create-cr': DesignerCreateCr,
    '/user-stories': DesignerUserStories,
  },
  Manager: {
    '/attendance': ManagerAttendance,
    '/approve-prs': ManagerApprovePrs,
  },
  Lead: {
    '/attendance': LeadAttendance,
    '/approvals': LeadApprovals,
  },
}

const protectedPaths = Array.from(new Set(
  (Object.keys(navigationByRole) as Role[])
    .flatMap((role) => navigationByRole[role].map((item) => item.path))
    .filter((path) => path !== '/'),
))

export default function App() {
  const { user, setUser } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage onLogin={setUser} />} />
      <Route element={<RequireAuth user={user} />}>
        <Route element={<DashboardLayout user={user!} onLogout={() => setUser(null)} />}>
          <Route index element={<HomePage user={user!} />} />
          {protectedPaths.map((path) => {
            const Page = user ? pageByRoleAndPath[user.role][path] : undefined
            return (
              <Route
                key={path}
                path={path.slice(1)}
                element={Page ? <Page /> : <Navigate to="/" replace />}
              />
            )
          })}
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
