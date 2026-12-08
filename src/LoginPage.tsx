import { useState, type ChangeEvent } from 'react'
import { ChevronRightRounded } from '@mui/icons-material'
import type { User } from './common-components/state/AuthContextStore'
import './Login.css'

type LoginPageProps = { onLogin: (user: User) => void }
type DemoAccount = User & { password: string }

const DEMO_ACCOUNTS: DemoAccount[] = [
  { username: 'admin', password: '123', role: 'Admin', name: 'Alex Morgan', team: 'Workspace admin' },
  { username: 'dev', password: '123', role: 'Developer', name: 'Jordan Lee', team: 'Platform team' },
  { username: 'designer', password: '123', role: 'Designer / BA', name: 'Taylor Kim', team: 'Product design' },
  { username: 'manager', password: '123', role: 'Manager', name: 'Sam Rivera', team: 'Engineering' },
  { username: 'lead', password: '123', role: 'Lead', name: 'Casey Patel', team: 'Platform team' },
]

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('123')
  const [error, setError] = useState('')

  function handleSubmit(event: ChangeEvent<HTMLFormElement>) {
    event.preventDefault()
    const enteredUsername = username.trim().toLowerCase()
    const account = DEMO_ACCOUNTS.find((candidate) => (
      (candidate.username === enteredUsername || (candidate.role === 'Designer / BA' && enteredUsername === 'ba'))
      && candidate.password === password
    ))

    if (!account) {
      setError('That username and password do not match. Please try again.')
      return
    }

    setError('')
    onLogin({ username: account.username, role: account.role, name: account.name, team: account.team })
  }

  function selectDemoAccount(account: DemoAccount) {
    setUsername(account.username)
    setPassword(account.password)
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand"><span className="login-brand-mark">✦</span><span>WorkFlow</span></div>
        <div className="login-heading"><span className="login-eyebrow">WELCOME BACK</span><h1>Sign in to your workspace</h1><p>Enter your account details to continue.</p></div>
        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label><input id="username" name="username" autoComplete="username" placeholder="Enter your username" value={username} onChange={(event) => setUsername(event.target.value)} required />
          <div className="password-label-row"><label htmlFor="password">Password</label><span>Demo password: 123</span></div><input id="password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          {error && <p className="login-error" role="alert">{error}</p>}
          <button className="login-submit" type="submit">Sign in <ChevronRightRounded /></button>
        </form>
        <div className="demo-accounts"><div className="demo-heading"><span>DEMO ACCOUNTS</span><span>password: 123</span></div><div className="demo-grid">{DEMO_ACCOUNTS.map((account) => <button type="button" key={account.role} onClick={() => selectDemoAccount(account)}><span className="demo-role">{account.role}</span><span className="demo-username">{account.username}</span></button>)}</div></div>
        <div className="login-footer">Secure access to your team workspace</div>
      </section>
      <div className="login-decoration login-decoration--one" /><div className="login-decoration login-decoration--two" />
    </main>
  )
}
