/* Philippine Standard Time helpers (Asia/Manila, UTC+8, no DST). */
const TZ = "Asia/Manila";

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/* "Friday, November 6, 2026 at 07:54:32 PM" – matches the top-bar format in the design. */
export function formatPht(date = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TZ, weekday: "long", month: "long", day: "numeric", year: "numeric",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true,
    }).formatToParts(date).map((x) => [x.type, x.value])
  );
  return `${p.weekday}, ${p.month} ${p.day}, ${p.year} at ${p.hour}:${p.minute}:${p.second} ${p.dayPeriod}`;
}

/* { dayIndex: 0 = Monday … 6 = Sunday, minutes: minutes since midnight } in Manila time. */
export function manilaNow(date = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "long", hour: "2-digit", minute: "2-digit", hour12: false })
      .formatToParts(date).map((x) => [x.type, x.value])
  );
  return {
    dayIndex: DAYS.indexOf(p.weekday),
    minutes: (Number(p.hour) % 24) * 60 + Number(p.minute),
  };
}

export function minutesToLabel(total) {
  const h24 = Math.floor(total / 60) % 24;
  const m = total % 60;
  const h12 = h24 % 12 || 12;
  return `${h12}:${String(m).padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`;
}

export function peso(n) {
  return `₱${n.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
