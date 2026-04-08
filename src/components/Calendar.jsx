import { useState } from "react";
import { addMonths } from "date-fns";
import Header from "./Header";
import HeroImage from "./HeroImage";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";
import { getHolidayName, getMonthHolidays } from "../utils/holidays";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);

  const nextMonth = () => setCurrentDate((d) => addMonths(d, 1));
  const prevMonth = () => setCurrentDate((d) => addMonths(d, -1));

  const handleDateClick = (day) => {
    if (!startDate && !endDate) { setStartDate(day); return; }
    if (startDate && !endDate) {
      if (day.getTime() === startDate.getTime()) { setStartDate(null); return; }
      if (day < startDate) { setEndDate(startDate); setStartDate(day); }
      else setEndDate(day);
      return;
    }
    setStartDate(day);
    setEndDate(null);
  };

  const clearSelection = () => { setStartDate(null); setEndDate(null); };

  const monthHolidays = getMonthHolidays(
    currentDate.getFullYear(),
    currentDate.getMonth()
  );

  return (
    <div className="grid md:grid-cols-3 relative min-h-0">
      {/* LEFT */}
      <div className="md:col-span-2 flex flex-col">
        <HeroImage currentDate={currentDate} />
        <Header
          currentDate={currentDate}
          nextMonth={nextMonth}
          prevMonth={prevMonth}
          startDate={startDate}
          endDate={endDate}
          clearSelection={clearSelection}
        />
        <CalendarGrid
          currentDate={currentDate}
          startDate={startDate}
          endDate={endDate}
          hoverDate={hoverDate}
          setHoverDate={setHoverDate}
          onDateClick={handleDateClick}
          getHolidayName={getHolidayName}
        />
      </div>

      {/* RIGHT */}
      <div className="border-l border-[#e8e0d0] flex flex-col min-h-0">
        <NotesPanel
          currentDate={currentDate}
          startDate={startDate}
          endDate={endDate}
          monthHolidays={monthHolidays}
        />
      </div>
    </div>
  );
}