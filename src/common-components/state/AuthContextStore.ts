import { createContext } from 'react'
import type { Role } from '../components/navBar'

export type User = { username: string; role: Role; name: string; team: string }
export type AuthContextValue = { user: User | null; setUser: (user: User | null) => void }
export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
