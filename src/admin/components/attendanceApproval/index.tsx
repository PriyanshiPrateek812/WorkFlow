import AttendancePageHeader from "../../../common-components/atoms/attendancePageHeader";
import AttendanceSummary from "../../../common-components/atoms/attendanceSummary";
import ApprovalTable from "../approvalTable";

export default function AttendanceApproval(){
    return(
        <div className="attendance_approval">
            <AttendancePageHeader/>
            <AttendanceSummary/>
            <ApprovalTable />
        </div>
    )
}