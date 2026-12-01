import { AccessTimeRounded, AccountTreeRounded, AddRounded, ApprovalRounded, BuildRounded, HomeRounded, TaskAltRounded, type SvgIconComponent } from "@mui/icons-material";
import { useMediaQuery } from "@mui/material";

export const useIsMobileView = () => useMediaQuery('(max-width: 599.9px)');
export const useIsTabletView = () => useMediaQuery('(min-width: 600px) and (max-width: 899.9px)');
export const useIsDesktopView = () => useMediaQuery('(min-width: 900px)');

type NavItem = { label: string; icon: SvgIconComponent; badge?: string }
export const navigationByRole: Record<Role, NavItem[]> = {
  Admin: [
    { label: 'Home', icon: HomeRounded },
    { label: 'Attendance approvals', icon: AccessTimeRounded, badge: '8' },
    { label: 'Approve PRs', icon: ApprovalRounded, badge: '5' },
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
    { label: 'Approve PRs', icon: ApprovalRounded, badge: '5' },
  ],
  Lead: [
    { label: 'Home', icon: HomeRounded },
    { label: 'Attendance', icon: AccessTimeRounded },
    { label: 'Approvals', icon: ApprovalRounded, badge: '5' },
  ],
}
export type Role = 'Admin' | 'Developer' | 'Designer / BA' | 'Manager' | 'Lead'
export const getNavigationLabels = (role: Role) => navigationByRole[role].map(({ label }) => label)
