const pad = (n) => String(n).padStart(2, "0");

/** A date as DD/MM/YYYY. "2026-01-05" (with or without a time) stays that day; anything unreadable is shown as it came. */
export const fmtDate = (value) => {
  if (value === null || value === undefined || value === "") return "-";
  const day = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);
  return day ? `${day[3]}/${day[2]}/${day[1]}` : String(value);
};

/** Rupees with Indian commas; "-" when there is no number. */
export const inr = (value) =>
  value === null || value === undefined || value === "" || !Number.isFinite(Number(value))
    ? "-"
    : `₹${Number(value).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

/** A Date (or "yyyy-MM-dd") as the list endpoints read it: they cast fromDate/toDate to a timestamp. */
export const apiDate = (value, endOfDay = false) => {
  if (!value) return undefined;
  const day = value instanceof Date ? `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}` : String(value).slice(0, 10);
  return `${day} ${endOfDay ? "23:59:59" : "00:00:00"}`;
};

/** The rows of a list answer: the backend sends {message} in place of an empty list. */
export const rowsOf = (res) => (Array.isArray(res?.data) && !(res.data.length === 1 && res.data[0]?.message) ? res.data : []);
