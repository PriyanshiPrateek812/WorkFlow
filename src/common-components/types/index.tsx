import type { Role } from "../utils/utils"

export type NavBarProps = {
  role: Role
  displayName: string
  mobileOpen: boolean
  onCloseMobile: () => void
}
