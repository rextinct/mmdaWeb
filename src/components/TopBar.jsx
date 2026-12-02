import { useEffect, useState } from "react";
import { Clock, Phone } from "lucide-react";
import { formatPht } from "../utils/time";
import useDial136 from "../hooks/useDial136";

const SCALES = [
  { label: "A-", value: 0.92, name: "Decrease text size" },
  { label: "A", value: 1, name: "Default text size" },
  { label: "A+", value: 1.1, name: "Increase text size" },
];

export default function TopBar({ fontScale = 1, onFontScale = () => {}, lang = "EN", onLang = () => {} }) {
  const [now, setNow] = useState(() => formatPht());
  const dial = useDial136();

  // Live PHT clock, ticking every second.
  useEffect(() => {
    const id = window.setInterval(() => setNow(formatPht()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="top">
      <div className="top-l">
        <span className="top-date">
          <Clock size={12} /> PHT | <time>{now}</time>
        </span>
        <button className="hotline" onClick={dial} aria-label="Call Metrocall 136, 24/7 hotline">
          <Phone size={11} /> METROCALL 136 - 24/7 HOTLINE
        </button>
      </div>
      <div className="top-r">
        <span className="lbl">FONT:</span>
        {SCALES.map((s) => (
          <button
            key={s.label}
            aria-label={s.name}
            aria-pressed={fontScale === s.value}
            onClick={() => onFontScale(s.value)}
          >
            {s.label}
          </button>
        ))}
        <span className="sep" />
        <button className={lang === "EN" ? "lang-on" : ""} aria-pressed={lang === "EN"} onClick={() => onLang("EN")}>EN</button>
        <span style={{ color: "#475569" }}>|</span>
        <button className={lang === "FIL" ? "lang-on" : ""} aria-pressed={lang === "FIL"} onClick={() => onLang("FIL")}>FIL</button>
      </div>
    </div>
  );
}
