import { ChevronRightRounded, DarkModeRounded, LightModeRounded, MenuRounded, NotificationsNoneRounded } from "@mui/icons-material";
import { useTheme } from "../../state/useTheme";

export default function Header(props:{mobileOpen: boolean; setMobileOpen: (open: boolean) => void; activeItem: string;  name: string ; logout: () => void}) {
    const {mobileOpen, setMobileOpen, activeItem, name, logout} = props;
    const { theme, toggleTheme } = useTheme();
    function initials(name: string) { 
        return name.split(' ').map((part) => part[0])
                    .slice(0, 2).join('').toUpperCase()
    }
    return (
        <header className="topbar">
            <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileOpen(!mobileOpen)}><MenuRounded /></button>
            <div className="breadcrumbs">
                <span>Workspace</span>
                <ChevronRightRounded />
                <strong>{activeItem}</strong>
            </div>
            <div className="topbar-actions">
            <span className="date-label">Monday, June 16</span>
            <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} aria-pressed={theme === 'dark'} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
                {theme === 'light' ? <DarkModeRounded /> : <LightModeRounded />}
            </button>
            <button className="icon-button notification-button" aria-label="Notifications"><NotificationsNoneRounded /><i /></button>
            <div className="topbar-divider" />
            <div className="signed-in-user"><div className="user-avatar user-avatar--small">{initials(name)}</div><span>{name.split(' ')[0]}</span><button className="logout-button" onClick={logout}>Log out</button></div>
            </div>
        </header>
    )
}
