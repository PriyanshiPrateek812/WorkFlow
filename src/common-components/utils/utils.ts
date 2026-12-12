import { AccessTimeRounded, AccountTreeRounded, AddRounded, ApprovalRounded, BuildRounded, HomeRounded, TaskAltRounded, type SvgIconComponent } from "@mui/icons-material";
import { useMediaQuery } from "@mui/material";

export const useIsMobileView = () => useMediaQuery('(max-width: 599.9px)');
export const useIsTabletView = () => useMediaQuery('(min-width: 600px) and (max-width: 899.9px)');
export const useIsDesktopView = () => useMediaQuery('(min-width: 900px)');

export type NavItem = { label: string; path: string; icon: SvgIconComponent; badge?: string }
export const navigationByRole: Record<Role, NavItem[]> = {
  Admin: [
    { label: 'Home', path: '/', icon: HomeRounded },
    { label: 'Attendance approvals', path: '/attendance-approvals', icon: AccessTimeRounded, badge: '8' },
    { label: 'Approve PRs', path: '/approve-prs', icon: ApprovalRounded, badge: '5' },
    { label: 'Build pipeline', path: '/build-pipeline', icon: BuildRounded },
    { label: 'Story approvals', path: '/story-approvals', icon: TaskAltRounded, badge: '3' },
  ],
  Developer: [
    { label: 'Home', path: '/', icon: HomeRounded },
    { label: 'My pull requests', path: '/my-pull-requests', icon: AccountTreeRounded, badge: '4' },
    { label: 'Attendance', path: '/attendance', icon: AccessTimeRounded },
  ],
  'Designer / BA': [
    { label: 'Home', path: '/', icon: HomeRounded },
    { label: 'Attendance', path: '/attendance', icon: AccessTimeRounded },
    { label: 'Create a CR', path: '/create-cr', icon: AddRounded },
    { label: 'User stories', path: '/user-stories', icon: TaskAltRounded },
  ],
  Manager: [
    { label: 'Home', path: '/', icon: HomeRounded },
    { label: 'Attendance', path: '/attendance', icon: AccessTimeRounded },
    { label: 'Approve PRs', path: '/approve-prs', icon: ApprovalRounded, badge: '5' },
  ],
  Lead: [
    { label: 'Home', path: '/', icon: HomeRounded },
    { label: 'Attendance', path: '/attendance', icon: AccessTimeRounded },
    { label: 'Approvals', path: '/approvals', icon: ApprovalRounded, badge: '5' },
  ],
}
export type Role = 'Admin' | 'Developer' | 'Designer / BA' | 'Manager' | 'Lead'
export const getNavigationLabels = (role: Role) => navigationByRole[role].map(({ label }) => label)

export const calcTime = ({
  inTime,
  outTime
}: {
  inTime: string;
  outTime: string;
}) => {
  const [inHour, inMin] = inTime.split(":").map(Number);
  const [outHour, outMin] = outTime.split(":").map(Number);

  const start = inHour * 60 + inMin;
  const end = outHour * 60 + outMin;

  const diff = end - start;

  const hours = Math.floor(diff / 60);
  const minutes = diff % 60;

  return `${hours} : ${minutes}`;
};
