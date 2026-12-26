import { Box, Button } from "@mui/material"

export default function Footer(){

    return(
        <div className="footer_container">
            <Box className="attendance_log_total_hrs_btns_box">
                <Button className="attendance_log_total_hrs_btn attendance_log_total_hrs_btn--login">
                    PROCEED
                </Button>
            </Box>
        </div>
    )
}