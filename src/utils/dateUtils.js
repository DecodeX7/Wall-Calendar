import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
} from "date-fns";

export function generateCalendar(date) {
  const startMonth = startOfMonth(date);
  const endMonth = endOfMonth(date);

  const startDate = startOfWeek(startMonth, { weekStartsOn: 1 });
  const endDate = endOfWeek(endMonth, { weekStartsOn: 1 });

  const days = [];
  let current = startDate;

  while (current <= endDate) {
    days.push(current);
    current = addDays(current, 1);
  }

  return days;
}