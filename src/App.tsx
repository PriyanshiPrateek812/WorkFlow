import DashboardPage from './common-components/components/dashboard'
import LoginPage from './LoginPage'
import { useAuth } from './common-components/state/useAuth'
import './App.css'
export default function App() {
  const { user, setUser } = useAuth()

  if (!user) return <LoginPage onLogin={setUser} />
  return <DashboardPage user={user} onLogout={() => setUser(null)} />
}
