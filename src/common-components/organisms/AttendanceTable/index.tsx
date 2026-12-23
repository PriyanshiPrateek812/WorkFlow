import { useMemo, useState } from "react";
import dayjs, { type Dayjs } from "dayjs";
import { Button } from "@mui/material";
import "../../../common-components/styles/attendance_common_components.scss";

export type AttendanceRecord = {
  date: string;
  startTime?: string;
  endTime?: string;
  totalTime?: string;
};

type AttendanceTableProps = {
  records?: AttendanceRecord[];
};

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function AttendanceTable({ records = [] }: AttendanceTableProps) {
  const [visibleMonth, setVisibleMonth] = useState(() => dayjs().startOf("month"));
  const today = dayjs();

  const calendarDays = useMemo(() => {
    const firstDay = visibleMonth.startOf("month");
    const gridStart = firstDay.startOf("week");
    const gridEnd = visibleMonth.endOf("month").endOf("week");
    const days: Dayjs[] = [];

    for (let date = gridStart; date.isBefore(gridEnd) || date.isSame(gridEnd, "day"); date = date.add(1, "day")) {
      days.push(date);
    }

    return days;
  }, [visibleMonth]);

  const recordsByDate = useMemo(
    () => new Map(records.map((record) => [dayjs(record.date).format("YYYY-MM-DD"), record])),
    [records],
  );

  return (
    <section className="attendance_calendar" aria-label="Attendance calendar">
      <header className="attendance_calendar_header">
        <div>
          <h2 className="attendance_calendar_title">Attendance</h2>
          <p className="attendance_calendar_subtitle">Daily hours recorded this month</p>
        </div>
        <div className="attendance_calendar_navigation">
          <Button
            className="attendance_calendar_nav_button"
            aria-label="Previous month"
            onClick={() => setVisibleMonth((month) => month.subtract(1, "month"))}
          >
            ‹
          </Button>
          <span className="attendance_calendar_month" aria-live="polite">{visibleMonth.format("MMMM YYYY")}</span>
          <Button
            className="attendance_calendar_nav_button"
            aria-label="Next month"
            disabled={visibleMonth.isSame(today, "month") || visibleMonth.isAfter(today, "month")}
            onClick={() => setVisibleMonth((month) => month.add(1, "month"))}
          >
            ›
          </Button>
        </div>
      </header>

      <div className="attendance_calendar_grid" role="grid" aria-label={visibleMonth.format("MMMM YYYY")}>
        {weekdays.map((weekday) => (
          <div className="attendance_calendar_weekday" role="columnheader" key={weekday}>{weekday}</div>
        ))}
        {calendarDays.map((date) => {
          const key = date.format("YYYY-MM-DD");
          const record = recordsByDate.get(key);
          const inMonth = date.month() === visibleMonth.month();
          const isToday = date.isSame(today, "day");

          return (
            <article
              className={`attendance_calendar_day${inMonth ? "" : " attendance_calendar_day--outside"}${isToday ? " attendance_calendar_day--today" : ""}`}
              role="gridcell"
              aria-label={`${date.format("D MMMM YYYY")}${record ? `, start ${record.startTime ?? "not recorded"}, end ${record.endTime ?? "not recorded"}, total ${record.totalTime ?? "not recorded"}` : ", no attendance recorded"}`}
              key={key}
            >
              <span className="attendance_calendar_date">{date.date()}</span>
              {inMonth && (
                record ? (
                  <div className="attendance_calendar_times">
                    <span><b>Start</b> {record.startTime || "—"}</span>
                    <span><b>End</b> {record.endTime || "—"}</span>
                    <span className="attendance_calendar_total"><b>Total</b> {record.totalTime || "—"}</span>
                  </div>
                ) : <span className="attendance_calendar_empty">No record</span>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}