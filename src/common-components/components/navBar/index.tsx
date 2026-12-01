import { useState } from 'react'
import {
  AccessTimeRounded,
  AccountTreeRounded,
  AddRounded,
  ApprovalRounded,
  AutoAwesomeRounded,
  BuildRounded,
  ChevronLeftRounded,
  ChevronRightRounded,
  ExpandMoreRounded,
  HomeRounded,
  SettingsRounded,
  TaskAltRounded,
} from '@mui/icons-material'
import type { SvgIconComponent } from '@mui/icons-material'
import { WORKFLOW } from '../../constants/constant'

export type Role = 'Admin' | 'Developer' | 'Designer / BA' | 'Manager' | 'Lead'

type NavItem = { label: string; icon: SvgIconComponent; badge?: string }

const navigationByRole: Record<Role, NavItem[]> = {
  Admin: [
    { label: 'Home', icon: HomeRounded },
    { label: 'Attendance approvals', icon: AccessTimeRounded, badge: '8' },
    { label: 'PR approvals', icon: ApprovalRounded, badge: '5' },
    { label: 'Build pipeline', icon: BuildRounded },
    { label: 'Story approvals', icon: TaskAltRounded, badge: '3' },
  ],
  Developer: [
    { label: 'Home', icon: HomeRounded },
    { label: 'My pull requests', icon: AccountTreeRounded, badge: '4' },
    { label: 'Attendance', icon: AccessTimeRounded },
  ],
  'Designer / BA': [
    { label: 'Home', icon: HomeRounded },
    { label: 'Attendance', icon: AccessTimeRounded },
    { label: 'Create a CR', icon: AddRounded },
    { label: 'User stories', icon: TaskAltRounded },
  ],
  Manager: [
    { label: 'Home', icon: HomeRounded },
    { label: 'Attendance', icon: AccessTimeRounded },
    { label: 'PR approvals', icon: ApprovalRounded, badge: '5' },
  ],
  Lead: [
    { label: 'Home', icon: HomeRounded },
    { label: 'Attendance', icon: AccessTimeRounded },
    { label: 'Approvals', icon: ApprovalRounded, badge: '5' },
  ],
}

export const getNavigationLabels = (role: Role) => navigationByRole[role].map(({ label }) => label)

type NavBarProps = {
  role: Role
  displayName: string
  activeItem: string
  mobileOpen: boolean
  onNavigate: (item: string) => void
  onCloseMobile: () => void
}

export default function NavBar({ role, displayName, activeItem, mobileOpen, onNavigate, onCloseMobile }: NavBarProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''} ${mobileOpen ? 'sidebar--mobile-open' : ''}`}>
      <div className="brand-row">
        <div className="brand-mark"><AutoAwesomeRounded /></div>
        {!collapsed && <span className="brand-name">{WORKFLOW}</span>}
        <button className="icon-button collapse-button" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ChevronRightRounded /> : <ChevronLeftRounded />}
        </button>
      </div>

      {!collapsed && <div className="workspace-select"><div className="workspace-avatar">N</div><div className="workspace-copy"><strong>Northstar Studio</strong><span>{role} workspace</span></div><ExpandMoreRounded className="workspace-chevron" /></div>}

      <nav className="navigation" aria-label="Main navigation">
        <div className="nav-caption">{!collapsed && 'WORKSPACE'}</div>
        {navigationByRole[role].map(({ label, icon: Icon, badge }) => (
          <button key={label} className={`nav-item ${activeItem === label ? 'nav-item--active' : ''}`} onClick={() => { onNavigate(label); onCloseMobile() }} title={collapsed ? label : undefined}>
            <Icon className="nav-icon" /><span className="nav-label">{!collapsed && label}</span>
            {!collapsed && badge && <span className="nav-badge">{badge}</span>}
            {collapsed && badge && <span className="collapsed-dot" />}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-divider" />
        <div className="profile-row">
          <div className="user-avatar">{displayName.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</div>
          {!collapsed && <div className="profile-copy"><strong>{displayName}</strong><span>{role}</span></div>}
          {!collapsed && <SettingsRounded className="profile-more" />}
        </div>
      </div>
    </aside>
  )
}
