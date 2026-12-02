import { useEffect, useMemo, useState } from "react";
import { CalendarCheck, CalendarX, Clock } from "lucide-react";
import { CODING_DIGITS, CODING_WINDOWS } from "../utils/servicesContent";
import { DAYS, manilaNow, minutesToLabel } from "../utils/time";

const toTimeValue = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/* "Number Coding" tab – UVVRP checker: plate ending digit + day (+ time of travel). */
export default function CodingPane() {
  const [digit, setDigit] = useState(null);
  const [plate, setPlate] = useState("");
  const [day, setDay] = useState(0);
  const [time, setTime] = useState("08:00");

  // Default to "right now" in Manila once on mount.
  useEffect(() => {
    const n = manilaNow();
    setDay(n.dayIndex);
    setTime(toTimeValue(n.minutes));
  }, []);

  const onPlate = (value) => {
    setPlate(value);
    const last = value.trim().match(/\d(?=\D*$)/);
    setDigit(last ? Number(last[0]) : null);
  };

  const verdict = useMemo(() => {
    if (digit === null) return null;
    const codedDay = CODING_DIGITS[digit];
    const [h, m] = time.split(":").map(Number);
    const mins = h * 60 + m;
    const inWindow = CODING_WINDOWS.some((w) => mins >= w.from && mins < w.to);
    if (day > 4) return { tone: "ok", title: "Not covered on weekends", text: "Number coding is not enforced on Saturdays and Sundays." };
    if (codedDay !== day) return { tone: "ok", title: `Not coded on ${DAYS[day]}`, text: `Plates ending in ${digit} are coded on ${DAYS[codedDay]}. You may travel at any hour on ${DAYS[day]}.` };
    if (inWindow) return { tone: "bad", title: `Coded — restricted at ${minutesToLabel(mins)}`, text: `Plates ending in ${digit} may not use covered roads during coding hours. Expect a ₱500.00 fine under V-UVVRP-01.` };
    return { tone: "warn", title: `Coded day, but allowed at ${minutesToLabel(mins)}`, text: "This time falls outside coding hours (window hours 10:00 AM – 5:00 PM and after 8:00 PM). Be off the road before the next restricted period." };
  }, [digit, day, time]);

  return (
    <div className="pane">
      <div className="pane-h">
        <div>
          <h2>Unified Vehicular Volume Reduction Program (UVVRP)</h2>
          <p>Check whether your vehicle is covered by number coding on a given day and time.</p>
        </div>
        <div className="link mono"><CalendarCheck size={12} /><span>CODING 7–10 AM · 5–8 PM</span></div>
      </div>

      <div className="tool">
        <label className="mfield">
          <span>Plate number <em>(optional – we read the last digit)</em></span>
          <input className="mono" value={plate} onChange={(e) => onPlate(e.target.value)} placeholder="e.g. ABC 1234" maxLength={10} autoComplete="off" />
        </label>

        <div className="mfield">
          <span id="digit-l">Last digit of plate</span>
          <div className="seg digits" role="group" aria-labelledby="digit-l">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d) => (
              <button type="button" key={d} className={digit === d ? "on" : ""} aria-pressed={digit === d} onClick={() => { setDigit(d); setPlate(""); }}>
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="two">
          <div className="mfield">
            <span id="day-l">Day of travel</span>
            <div className="seg days" role="group" aria-labelledby="day-l">
              {DAYS.map((d, i) => (
                <button type="button" key={d} className={day === i ? "on" : ""} aria-pressed={day === i} onClick={() => setDay(i)}>
                  {d.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>
          <label className="mfield">
            <span>Time of travel</span>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value || "08:00")} />
          </label>
        </div>
      </div>

      <div aria-live="polite">
        {verdict ? (
          <div className={`result ${verdict.tone}`}>
            {verdict.tone === "bad" ? <CalendarX size={18} /> : verdict.tone === "warn" ? <Clock size={18} /> : <CalendarCheck size={18} />}
            <div><b>{verdict.title}</b><p>{verdict.text}</p></div>
          </div>
        ) : (
          <div className="result idle"><Clock size={16} /><div><p>Pick the last digit of your plate to see its coding day. Digits 1–2 Monday · 3–4 Tuesday · 5–6 Wednesday · 7–8 Thursday · 9–0 Friday.</p></div></div>
        )}
      </div>

      <div className="pane-f">
        <span>Not enforced on weekends and holidays. Electric vehicles are exempt under RA 11697.</span>
        <span>Some LGUs set their own hours – confirm locally.</span>
      </div>
    </div>
  );
}
