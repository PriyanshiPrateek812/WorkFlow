import { Box, Button, Typography } from "@mui/material";
import { useState } from "react";
import Date from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import ErrorComponent from "./../errorComponent";
import { calcTime } from "../../utils/utils";
Date.extend(utc);
Date.extend(timezone);

export default function AttendanceLogTotalHrs() {
    const [inTime, setInTime] = useState<null | string>(null);
    const [outTime, setOutTime] = useState<null | string>(null);
    const [open, setOpen] = useState(false);
    const [dialogContent, setDialogContent] = useState({ title: "", message: "" });
    const handleClick = (timeType: string) => {
        const now = Date().tz("Asia/Kolkata");
        const hourMin = now.format("HH:mm");
        if (timeType === "intime") {
            if(outTime!==null){
                setDialogContent({
                    title: "Error:",
                    message: "Log in before recording your log out time.",
                });
                setOpen(true);
                return;
            }
            setInTime(hourMin);
        } else {
            if (inTime === null) {
                setDialogContent({
                    title: "You need to log in first",
                    message: "Log in before recording your log out time.",
                });
                setOpen(true);
                return;
            }
            setOutTime(hourMin);
            const duration = calcTime({ inTime, outTime: hourMin });
            setDialogContent({
                title: "Attendance logged out",
                message: `Total time worked: ${duration}`,
            });
            setOpen(true);
        }
    }
    return(
        <>
        <ErrorComponent
            open={open}
            onClose={() => setOpen(false)}
            title={dialogContent.title}
            message={dialogContent.message}
            closeLabel="Got it"
        />
        <Box className="attendance_log_total_hrs_container">
            <Box className="attendance_log_total_hrs_btns_box">
                <Button className="attendance_log_total_hrs_btn attendance_log_total_hrs_btn--login" onClick={()=>handleClick("intime")}>Log In</Button>
                <Typography className="hrs_box">{inTime}</Typography>
            </Box>
            <Box className="attendance_log_total_hrs_btns_box">
                <Button className="attendance_log_total_hrs_btn attendance_log_total_hrs_btn--logout" onClick={()=>handleClick("outime")}>Log Out</Button>
                <Typography className="hrs_box">{outTime}</Typography>
            </Box>
            
        </Box>
    </>
        
    )
}
