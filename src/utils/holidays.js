// India public holidays — hardcoded for 2024–2028
// These are Gazetted public holidays recognised nationwide.
// Add/edit entries as needed.
const INDIA_HOLIDAYS = {
  // 2024
  "2024-01-26": "Republic Day",
  "2024-03-25": "Holi",
  "2024-03-29": "Good Friday",
  "2024-04-14": "Dr. Ambedkar Jayanti",
  "2024-04-17": "Ram Navami",
  "2024-04-21": "Mahavir Jayanti",
  "2024-05-23": "Buddha Purnima",
  "2024-06-17": "Eid ul-Adha",
  "2024-07-17": "Muharram",
  "2024-08-15": "Independence Day",
  "2024-09-16": "Milad-un-Nabi",
  "2024-10-02": "Gandhi Jayanti",
  "2024-10-12": "Dussehra",
  "2024-10-31": "Sardar Patel Jayanti",
  "2024-11-01": "Diwali",
  "2024-11-15": "Guru Nanak Jayanti",
  "2024-12-25": "Christmas Day",

  // 2025
  "2025-01-26": "Republic Day",
  "2025-02-26": "Maha Shivratri",
  "2025-03-14": "Holi",
  "2025-03-31": "Id-ul-Fitr (Eid)",
  "2025-04-06": "Ram Navami",
  "2025-04-10": "Mahavir Jayanti",
  "2025-04-14": "Dr. Ambedkar Jayanti",
  "2025-04-18": "Good Friday",
  "2025-05-12": "Buddha Purnima",
  "2025-06-07": "Eid ul-Adha",
  "2025-07-06": "Muharram",
  "2025-08-15": "Independence Day",
  "2025-08-16": "Janmashtami",
  "2025-09-05": "Milad-un-Nabi",
  "2025-10-02": "Gandhi Jayanti",
  "2025-10-02": "Dussehra",
  "2025-10-20": "Diwali",
  "2025-11-05": "Guru Nanak Jayanti",
  "2025-12-25": "Christmas Day",

  // 2026
  "2026-01-26": "Republic Day",
  "2026-02-15": "Maha Shivratri",
  "2026-03-03": "Holi",
  "2026-03-20": "Id-ul-Fitr (Eid)",
  "2026-03-26": "Mahavir Jayanti",
  "2026-04-03": "Good Friday",
  "2026-04-14": "Dr. Ambedkar Jayanti",
  "2026-04-15": "Ram Navami",
  "2026-05-01": "Buddha Purnima",
  "2026-05-27": "Eid ul-Adha",
  "2026-06-16": "Muharram",
  "2026-08-15": "Independence Day",
  "2026-08-24": "Janmashtami",
  "2026-09-25": "Milad-un-Nabi",
  "2026-10-02": "Gandhi Jayanti",
  "2026-10-19": "Dussehra",
  "2026-11-08": "Diwali",
  "2026-11-25": "Guru Nanak Jayanti",
  "2026-12-25": "Christmas Day",

  // 2027
  "2027-01-26": "Republic Day",
  "2027-03-22": "Holi",
  "2027-04-02": "Good Friday",
  "2027-04-09": "Id-ul-Fitr (Eid)",
  "2027-04-14": "Dr. Ambedkar Jayanti",
  "2027-05-20": "Buddha Purnima",
  "2027-08-15": "Independence Day",
  "2027-10-02": "Gandhi Jayanti",
  "2027-12-25": "Christmas Day",

  // 2028
  "2028-01-26": "Republic Day",
  "2028-03-10": "Holi",
  "2028-04-14": "Dr. Ambedkar Jayanti",
  "2028-08-15": "Independence Day",
  "2028-10-02": "Gandhi Jayanti",
  "2028-12-25": "Christmas Day",
};

/**
 * Returns the holiday name for a given date, or null.
 * @param {Date} date
 * @returns {string|null}
 */
export function getHolidayName(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return INDIA_HOLIDAYS[`${y}-${m}-${d}`] || null;
}

/**
 * Returns array of {day, name} for all holidays in the given month/year.
 * @param {number} year
 * @param {number} month  0-indexed
 */
export function getMonthHolidays(year, month) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const result = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const m = String(month + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    const key = `${year}-${m}-${dd}`;
    if (INDIA_HOLIDAYS[key]) {
      result.push({ day: d, name: INDIA_HOLIDAYS[key] });
    }
  }
  return result;
}