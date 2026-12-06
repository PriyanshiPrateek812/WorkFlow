import DashboardPage from './common-components/components/dashboard'
import LoginPage from './LoginPage'
import { useAuth } from './common-components/state/useAuth'
import './App.css'
import {Route, Routes} from "react-router-dom";
import NotFound from "./common-components/components/NotFound";
export default function App() {
  const { user, setUser } = useAuth()

  // if (!user) return <LoginPage onLogin={setUser} />
  // return <DashboardPage user={user} onLogout={() => setUser(null)} />
  return(
    <Routes>
      <Route path="/" element={user ? <DashboardPage user={user} onLogout={() => setUser(null)} /> : <LoginPage onLogin={setUser} />} />
      <Route path="*" element={<NotFound />} />
      <Route path="/login" element={<LoginPage onLogin={setUser} />} /> 
    </Routes>
  )
}
