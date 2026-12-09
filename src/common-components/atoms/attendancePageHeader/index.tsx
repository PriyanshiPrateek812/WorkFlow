import { Paper, Typography } from "@mui/material";
function AttendanceCount(){
    return (
        <div className="attendance_page_header__count">
            <div>
                <Typography>3301 total entries</Typography>
            </div>
            <div>
                <Typography>3301 approved</Typography>
            </div>
        </div>
    )
}
export default function AttendancePageHeader() {
  return (
    <Paper className="attendance_page_header" variant="outlined">
        <div className="attendance_page_header__header">
            <Typography variant="h5" component="h1" className="attendance_page_header__title">
                Attendance Dashboard
            </Typography>
            <AttendanceCount />
        </div>      
        <Typography variant="h6" component="h2" className="attendance_page_header__subtitle">
            Track attendance records, review approvals, and keep your team's time log organized.
        </Typography>
    </Paper>
  )
}