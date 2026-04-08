import { format, differenceInDays } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function Header({
  currentDate,
  nextMonth,
  prevMonth,
  startDate,
  endDate,
  clearSelection,
}) {
  const dayCount =
    startDate && endDate ? differenceInDays(endDate, startDate) : null;

  const rangeLabel = () => {
    if (startDate && endDate)
      return `${format(startDate, "dd MMM")} → ${format(endDate, "dd MMM")} · ${dayCount} day${dayCount !== 1 ? "s" : ""}`;
    if (startDate)
      return `${format(startDate, "dd MMM yyyy")} · pick end date`;
    return "Select a date range";
  };

  return (
    <div
      className="flex items-center gap-2 px-4 py-3 border-b"
      style={{ borderColor: "#e8e0d0", background: "rgba(255,252,248,0.9)" }}
    >
      {/* Prev button */}
      <button
        onClick={prevMonth}
        className="flex items-center justify-center rounded-full transition-all duration-200"
        style={{
          width: 34,
          height: 34,
          border: "1.5px solid #ddd5c5",
          background: "#fff",
          color: "#8a7f70",
          fontSize: 16,
          cursor: "pointer",
          flexShrink: 0,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#e8652a";
          e.currentTarget.style.color = "#fff";
          e.currentTarget.style.borderColor = "#e8652a";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#fff";
          e.currentTarget.style.color = "#8a7f70";
          e.currentTarget.style.borderColor = "#ddd5c5";
        }}
      >
        ←
      </button>

      {/* Center */}
      <div className="flex-1 text-center min-w-0">
        <p
          style={{
            fontFamily: "'Georgia', serif",
            fontSize: "1rem",
            fontWeight: 700,
            color: "#2a2520",
            lineHeight: 1.2,
          }}
        >
          {format(currentDate, "MMMM yyyy")}
        </p>

        <AnimatePresence mode="wait">
          <motion.p
            key={rangeLabel()}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            style={{
              fontSize: "11px",
              color: startDate ? "#d06820" : "#b0a898",
              marginTop: 2,
              fontWeight: startDate ? 600 : 400,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {rangeLabel()}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Next button */}
      <button
        onClick={nextMonth}
        className="flex items-center justify-center rounded-full transition-all duration-200"
        style={{
          width: 34,
          height: 34,
          border: "1.5px solid #ddd5c5",
          background: "#fff",
          color: "#8a7f70",
          fontSize: 16,
          cursor: "pointer",
          flexShrink: 0,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#e8652a";
          e.currentTarget.style.color = "#fff";
          e.currentTarget.style.borderColor = "#e8652a";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#fff";
          e.currentTarget.style.color = "#8a7f70";
          e.currentTarget.style.borderColor = "#ddd5c5";
        }}
      >
        →
      </button>

      {/* Clear */}
      {(startDate || endDate) && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={clearSelection}
          style={{
            fontSize: 11,
            color: "#b0a898",
            background: "none",
            border: "none",
            cursor: "pointer",
            textDecoration: "underline",
            padding: "2px 4px",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#e8652a")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#b0a898")}
        >
          Clear
        </motion.button>
      )}
    </div>
  );
}