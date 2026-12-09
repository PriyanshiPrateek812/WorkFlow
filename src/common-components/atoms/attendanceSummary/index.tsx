import { Card, CardContent, CardHeader, Typography } from "@mui/material";
function AttendanceCountBox({ title, count }: { title: string; count: number }) {
    const status = title.toLowerCase();

    return(
        <Card className={`attendance_summary_item attendance_summary_item--${status}`}>
            <CardContent className="attendance_summary_item_content">
                <Typography className="attendance_summary_item_title" component="div">
                    {title}
                </Typography>
                <Typography className="attendance_summary_item_count" component="div">
                    {count}
                </Typography>
            </CardContent>
        </Card>
    )
}
export default function AttendanceSummary() {
    const obj={
        "Total": 20,
        "Approved": 15,
        "Pending": 3,
        "Rejected": 2,
    }                                                                                                               
    return(
        <Card className="attendance_summary_card">
            <CardHeader className="attendance_summary_header" title="Attendance Summary" />
            <CardContent className="attendance_summary_content">
                {Object.entries(obj).map(([title, count]) => (
                    <AttendanceCountBox key={title} title={title} count={count} />
                ))}
            </CardContent>
        </Card>
    )
}
