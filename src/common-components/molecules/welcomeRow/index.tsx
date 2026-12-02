// import { AddRounded } from "@mui/icons-material";
import Date from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";

Date.extend(utc);
Date.extend(timezone);

export default function WelcomeRow({ name }: { name: string }) {
    const now = Date().tz("Asia/Kolkata");
    const today = now.format("dddd, MMMM D, YYYY");
    const hour = now.hour();

    const greeting =
        hour < 12
            ? "Good morning"
            : hour === 12
              ? "Good noon"
              : hour < 18
                ? "Good afternoon"
                : "Good evening";

    return (
        <div className="welcome-row">
            <div>
                <div className="eyebrow">
                    <span className="eyebrow-dot" /> {today}
                </div>
                <h1>
                    {greeting}, {name.split(" ")[0]} <span className="wave">✦</span>
                </h1>
                <p>Here's what's happening across your workspace today.</p>
            </div>
            {/* <button className="primary-button" onClick={() => setActiveItem(role === 'Designer / BA' ? 'Create a CR' : navigation[1] ?? 'Home')}><AddRounded />{role === 'Designer / BA' ? 'Create a CR' : 'New update'}</button> */}
        </div>
    );
}
