import { motion, AnimatePresence } from "framer-motion";
import { generateCalendar } from "../utils/dateUtils";
import DayCell from "./DayCell";

const DAYS_OF_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function CalendarGrid({
  currentDate,
  startDate,
  endDate,
  hoverDate,
  setHoverDate,
  onDateClick,
  getHolidayName,
}) {
  const days = generateCalendar(currentDate);
  const key = `${currentDate.getFullYear()}-${currentDate.getMonth()}`;

  return (
    <div className="flex flex-col flex-1 select-none px-4 pb-4 pt-2">
      {/* Day labels */}
      <div
        className="grid mb-1"
        style={{ gridTemplateColumns: "repeat(7,1fr)" }}
      >
        {DAYS_OF_WEEK.map((d, i) => (
          <div
            key={d}
            className="text-center py-1"
            style={{
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              color: i >= 5 ? "#d06820" : "#a09880",
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells with AnimatePresence for smooth month transitions */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={key}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
          className="grid flex-1"
          style={{ gridTemplateColumns: "repeat(7,1fr)", alignContent: "start", gap: "2px" }}
        >
          {days.map((day, idx) => (
            <DayCell
              key={idx}
              day={day}
              currentDate={currentDate}
              startDate={startDate}
              endDate={endDate}
              hoverDate={hoverDate}
              setHoverDate={setHoverDate}
              onClick={onDateClick}
              holidayName={getHolidayName(day)}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3 flex-wrap">
        {[
          { dot: "linear-gradient(135deg,#e8652a,#f08030)", label: "Start" },
          { dot: "linear-gradient(135deg,#3b7dd8,#5a9ff5)", label: "End" },
          { dot: "#fff0e6", border: "#f0c8a0", label: "Range" },
          { dot: "#e03030", label: "Holiday" },
        ].map(({ dot, border, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                background: dot,
                border: border ? `1.5px solid ${border}` : "none",
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: "11px", color: "#a09880" }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}