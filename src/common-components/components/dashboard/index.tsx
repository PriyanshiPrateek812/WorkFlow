import { useState } from 'react'
import { AddRounded, ApprovalRounded, BuildRounded, CheckCircleRounded, ChevronRightRounded, DashboardRounded, PersonRounded, TaskAltRounded } from '@mui/icons-material'
import NavBar from '../navBar'
import Header from '../../organisms/Header'
import type { User } from '../../state/AuthContextStore'
import { getNavigationLabels } from '../../utils/utils'

type DashboardPageProps = { user: User; onLogout: () => void }

function DashboardPage({ user, onLogout }: DashboardPageProps) {
  const [activeItem, setActiveItem] = useState('Home')
  const [mobileOpen, setMobileOpen] = useState(false)

  const role = user.role
  const navigation = getNavigationLabels(role)
  const reviewItems = navigation.filter((item) => /approval|pull request|story|cr/i.test(item))

  return (
    <div className="app-shell">
      <NavBar role={role} displayName={user.name} activeItem={activeItem} mobileOpen={mobileOpen} onNavigate={setActiveItem} onCloseMobile={() => setMobileOpen(false)} />
      <main className="main-panel">
        <Header mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} activeItem={activeItem} name={user.name} logout={onLogout}/>

        <section className="page-content">
          <div className="welcome-row">
            <div><div className="eyebrow"><span className="eyebrow-dot" /> MONDAY, JUNE 16, 2025</div><h1>Good morning, {user.name.split(' ')[0]} <span className="wave">✦</span></h1><p>Here’s what’s happening across your workspace today.</p></div>
            <button className="primary-button" onClick={() => setActiveItem(role === 'Designer / BA' ? 'Create a CR' : navigation[1] ?? 'Home')}><AddRounded />{role === 'Designer / BA' ? 'Create a CR' : 'New update'}</button>
          </div>

          <div className="role-context"><span className="context-icon"><PersonRounded /></span><span>Signed in as <strong>{role}</strong></span><span className="context-divider" /><span className="context-team">{user.team}</span></div>

          <div className="stats-grid">
            <article className="stat-card"><div className="stat-top"><span className="stat-label">Open items</span><span className="stat-icon stat-icon--violet"><TaskAltRounded /></span></div><div className="stat-value">12</div><div className="stat-foot"><span className="trend-up">↗ 8.2%</span><span>vs. last week</span></div><div className="sparkline"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></article>
            <article className="stat-card"><div className="stat-top"><span className="stat-label">Awaiting your review</span><span className="stat-icon stat-icon--amber"><ApprovalRounded /></span></div><div className="stat-value">{role === 'Admin' ? '16' : role === 'Developer' ? '4' : '5'}</div><div className="stat-foot"><span className="stat-neutral">Needs attention</span><span>across 3 projects</span></div><div className="mini-avatars"><span>JL</span><span>SR</span><span>+3</span></div></article>
            <article className="stat-card"><div className="stat-top"><span className="stat-label">Build health</span><span className="stat-icon stat-icon--green"><BuildRounded /></span></div><div className="stat-value stat-value--status"><span className="status-dot" />All systems go</div><div className="stat-foot"><span>Last build</span><strong>12 min ago</strong></div><div className="build-track"><span /></div></article>
          </div>

          <div className="section-heading"><div><h2>Your overview</h2><p>A quick look at the work that needs you.</p></div><button className="text-button">View activity <ChevronRightRounded /></button></div>
          <div className="overview-grid">
            <article className="panel activity-panel"><div className="panel-heading"><div><h3>Recent activity</h3><span className="panel-subtitle">Across your workspace</span></div><button className="more-button" aria-label="More activity options">···</button></div><div className="activity-list">
              <div className="activity-entry"><div className="activity-avatar avatar--blue">JL</div><div className="activity-body"><p><strong>Jordan Lee</strong> opened a pull request</p><span>feat: update dashboard filters <b>·</b> #248</span></div><time>12m</time></div>
              <div className="activity-entry"><div className="activity-avatar avatar--pink">TK</div><div className="activity-body"><p><strong>Taylor Kim</strong> submitted a story for review</p><span>Onboarding flow refinements <b>·</b> Product</span></div><time>38m</time></div>
              <div className="activity-entry"><div className="activity-avatar avatar--orange">SR</div><div className="activity-body"><p><strong>Sam Rivera</strong> approved attendance</p><span>Engineering team <b>·</b> Today</span></div><time>1h</time></div>
              <div className="activity-entry"><div className="activity-avatar avatar--green">CP</div><div className="activity-body"><p><strong>Casey Patel</strong> triggered a new build</p><span>main <b>·</b> Build #1084 passed</span></div><time>2h</time></div>
            </div><button className="panel-footer-button">See all activity <ChevronRightRounded /></button></article>

            <article className="panel tasks-panel"><div className="panel-heading"><div><h3>Needs your attention</h3><span className="panel-subtitle">Items assigned to you</span></div><span className="task-count">{reviewItems.length}</span></div><div className="task-list">
              {reviewItems.map((item, index) => <button className="task-row" key={item} onClick={() => setActiveItem(item)}><span className={`task-icon task-icon--${index % 3}`}><ApprovalRounded /></span><span className="task-copy"><strong>{item}</strong><span>{index === 0 ? 'Waiting for your review' : index === 1 ? 'Due today · Platform' : 'Recently updated'}</span></span><span className="task-arrow"><ChevronRightRounded /></span></button>)}
              {!reviewItems.length && <div className="empty-tasks"><CheckCircleRounded /><span>You’re all caught up</span></div>}
            </div><button className="panel-footer-button">Open my tasks <ChevronRightRounded /></button></article>
          </div>
          <footer className="page-footer"><span><DashboardRounded /> Northstar workspace</span><span>All changes saved just now</span></footer>
        </section>
      </main>
      {/* {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />} */}
    </div>
  )
}

export default DashboardPage
