import { useState } from 'react'
import {
  AutoAwesomeRounded,
  ChevronLeftRounded,
  ChevronRightRounded,
  ExpandMoreRounded,
  SettingsRounded,
} from '@mui/icons-material'
import { WORKFLOW } from '../../constants/constant'
import type { NavBarProps } from '../../types'
import { navigationByRole } from '../../utils/utils'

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
