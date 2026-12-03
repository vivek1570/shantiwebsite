// Date helpers that always work in India time (Asia/Kolkata), whatever the
// visitor's computer clock or time zone is. Dates are plain "YYYY-MM-DD" strings.

const IST = "Asia/Kolkata";

/** Today's date in India, as YYYY-MM-DD */
export function todayIST(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: IST }).format(new Date());
}

function toUTC(dateStr: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function fromUTC(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function addDays(dateStr: string, n: number): string {
  const d = toUTC(dateStr);
  d.setUTCDate(d.getUTCDate() + n);
  return fromUTC(d);
}

/** 0 = Sunday … 6 = Saturday */
export function weekday(dateStr: string): number {
  return toUTC(dateStr).getUTCDay();
}

export function isValidDate(s: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(toUTC(s).getTime());
}

export function formatDate(
  dateStr: string,
  lang: "en" | "ml" = "en",
  opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }
): string {
  if (!isValidDate(dateStr)) return "";
  return new Intl.DateTimeFormat(lang === "ml" ? "ml-IN" : "en-IN", { timeZone: "UTC", ...opts }).format(
    toUTC(dateStr)
  );
}

/** All dates of the month containing `dateStr`, padded so the grid starts on Sunday ("" = empty cell). */
export function monthGrid(year: number, month0: number): string[] {
  const first = new Date(Date.UTC(year, month0, 1));
  const days = new Date(Date.UTC(year, month0 + 1, 0)).getUTCDate();
  const cells: string[] = Array(first.getUTCDay()).fill("");
  for (let d = 1; d <= days; d++) cells.push(fromUTC(new Date(Date.UTC(year, month0, d))));
  return cells;
}
