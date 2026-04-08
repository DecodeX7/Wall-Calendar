import { isSameDay, isWithinInterval, isToday, isSameMonth } from "date-fns";
import { useState } from "react";

export default function DayCell({
  day,
  currentDate,
  startDate,
  endDate,
  hoverDate,
  setHoverDate,
  onClick,
  holidayName,
}) {
  const [tipVisible, setTipVisible] = useState(false);

  const inCurrentMonth = isSameMonth(day, currentDate);
  const today = isToday(day);
  const wd = day.getDay();
  const isWeekend = wd === 0 || wd === 6;

  const isStart = startDate && isSameDay(day, startDate);
  const isEnd   = endDate   && isSameDay(day, endDate);

  const inRange =
    startDate && endDate &&
    isWithinInterval(day, { start: startDate, end: endDate }) &&
    !isStart && !isEnd;

  const inHover =
    startDate && !endDate && hoverDate &&
    day > startDate && day <= hoverDate &&
    !isStart;

  // Round range edges nicely
  const isRangeLeft  = isStart || (inRange && (day.getDay() === 1 || isSameDay(day, startDate)));
  const isRangeRight = isEnd   || (inRange && (day.getDay() === 0 || isSameDay(day, endDate)));

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ aspectRatio: "1" }}
      onClick={() => onClick(day)}
      onMouseEnter={() => { setHoverDate(day); if (holidayName) setTipVisible(true); }}
      onMouseLeave={() => { setHoverDate(null); setTipVisible(false); }}
    >
      {/* Range / hover band — full-width behind the circle */}
      {(inRange || inHover) && (
        <div
          className="absolute inset-y-[4px] inset-x-0 pointer-events-none"
          style={{
            background: inRange ? "#fff0e6" : "#fff8f2",
            borderRadius:
              isRangeLeft && isRangeRight ? "50%"
              : isRangeLeft  ? "50% 0 0 50%"
              : isRangeRight ? "0 50% 50% 0"
              : "0",
          }}
        />
      )}

      {/* The circle (selected / today / hover) */}
      <div
        className="relative z-10 flex items-center justify-center rounded-full transition-all duration-200"
        style={{
          width: "78%",
          height: "78%",
          fontSize: "0.8rem",
          fontWeight: isStart || isEnd || today ? "700" : "500",

          // Selected start
          background:
            isStart ? "linear-gradient(135deg,#e8652a,#f08030)"
            : isEnd  ? "linear-gradient(135deg,#3b7dd8,#5a9ff5)"
            : today  ? "transparent"
            : "transparent",

          // Today ring — bold orange circle
          outline: today && !isStart && !isEnd
            ? "2.5px solid #e8652a"
            : "none",
          outlineOffset: "-1px",

          // Hover
          backgroundColor:
            !isStart && !isEnd && !today && !inRange
              ? undefined
              : undefined,

          color:
            isStart || isEnd
              ? "#fff"
              : today
              ? "#e8652a"
              : inRange || inHover
              ? "#c05010"
              : inCurrentMonth
              ? isWeekend
                ? "#d06820"
                : "#3a3530"
              : "#ccc5ba",

          boxShadow:
            isStart ? "0 4px 14px rgba(232,101,42,0.45)"
            : isEnd  ? "0 4px 14px rgba(59,125,216,0.40)"
            : "none",

          transform: isStart || isEnd ? "scale(1.08)" : "scale(1)",
          cursor: "pointer",
        }}
      >
        <span>{day.getDate()}</span>

        {/* Holiday dot — bottom of circle */}
        {holidayName && inCurrentMonth && (
          <span
            className="absolute"
            style={{
              bottom: "3px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "4px",
              height: "4px",
              borderRadius: "50%",
              background: isStart || isEnd ? "rgba(255,255,255,0.9)" : "#e03030",
            }}
          />
        )}
      </div>

      {/* Hover scale ring */}
      {!isStart && !isEnd && (
        <div
          className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 transition-opacity pointer-events-none z-0"
          style={{ background: "rgba(232,101,42,0.08)" }}
        />
      )}

      {/* Holiday tooltip */}
      {holidayName && inCurrentMonth && tipVisible && (
        <div
          className="absolute z-50 pointer-events-none"
          style={{ bottom: "calc(100% + 6px)", left: "50%", transform: "translateX(-50%)" }}
        >
          <div
            style={{
              background: "#1e1a16",
              color: "#fff",
              fontSize: "10px",
              fontWeight: 500,
              padding: "5px 10px",
              borderRadius: "8px",
              whiteSpace: "nowrap",
              boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
            }}
          >
            {holidayName}
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                borderWidth: "4px",
                borderStyle: "solid",
                borderColor: "#1e1a16 transparent transparent transparent",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}