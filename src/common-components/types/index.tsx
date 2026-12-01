import type { Role } from "../utils/utils"

export type NavBarProps = {
  role: Role
  displayName: string
  activeItem: string
  mobileOpen: boolean
  onNavigate: (item: string) => void
  onCloseMobile: () => void
}