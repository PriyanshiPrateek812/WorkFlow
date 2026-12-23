import AttendanceLogTotalHrs from "../../atoms/attendanceLogTotalHRs";
import "../../../common-components/styles/attendance_common_components.scss";
import AttendanceTable from "../../organisms/AttendanceTable";
export default function AttendanceLogHrs() {
    return(
        <div>
            <AttendanceLogTotalHrs />
            <AttendanceTable records={[
                {
                date: "2026-12-23",
                startTime: "09:00",
                endTime: "17:30",
                totalTime: "8h 30m",
                },
            ]}/>
        </div>
    )
}