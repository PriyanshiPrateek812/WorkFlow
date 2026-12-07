import { Outlet, useLocation } from 'react-router-dom'
import NavBar from '../navBar'
import Header from '../../organisms/Header'
import type { User } from '../../state/AuthContextStore'
import { navigationByRole } from '../../utils/utils'
import { useState } from 'react'

type DashboardLayoutProps = { user: User; onLogout: () => void }

export default function DashboardLayout({ user, onLogout }: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const activeItem = navigationByRole[user.role].find((item) => item.path === location.pathname)?.label ?? 'Home'

  return (
    <div className="app-shell">
      <NavBar role={user.role} displayName={user.name} mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <main className="main-panel">
        <Header mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} activeItem={activeItem} name={user.name} logout={onLogout} />
        <section className="page-content"><Outlet /></section>
      </main>
    </div>
  )
}
