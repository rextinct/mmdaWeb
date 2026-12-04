const pad = (n) => String(n).padStart(2, "0");

/* Today as "YYYY-MM-DD" in the viewer's local time zone. */
export function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/* "2026-12-22" -> "Dec 22, 2026" */
export function formatDate(iso) {
  if (!iso) return "";
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" });
}

/* Number of Mon-Fri days between two ISO dates, inclusive. */
export function countBusinessDays(from, to) {
  if (!from || !to || to < from) return 0;
  const d = new Date(`${from}T00:00:00`);
  const end = new Date(`${to}T00:00:00`);
  let n = 0;
  while (d <= end) {
    const day = d.getDay();
    if (day !== 0 && day !== 6) n += 1;
    d.setDate(d.getDate() + 1);
  }
  return n;
}

/* Next id like "LV-0004" from a list of records that already have ids like "LV-0003". */
export function nextId(prefix, list) {
  const max = list.reduce((m, x) => Math.max(m, parseInt(String(x.id).split("-")[1], 10) || 0), 0);
  return `${prefix}-${String(max + 1).padStart(4, "0")}`;
}
