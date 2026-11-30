import { Clock, Phone } from "lucide-react";

export default function TopBar() {
  return (
    <div className="top">
      <div className="top-l">
        <span className="top-date">
          <Clock size={12} /> PHT | Friday, November 6, 2026 at 07:54:32 PM
        </span>
        <span className="hotline">
          <Phone size={11} /> METROCALL 136 - 24/7 HOTLINE
        </span>
      </div>
      <div className="top-r">
        <span className="lbl">FONT:</span>
        <button>A-</button>
        <button>A</button>
        <button>A+</button>
        <span className="sep" />
        <button className="lang-on">EN</button>
        <span style={{ color: "#475569" }}>|</span>
        <button>FIL</button>
      </div>
    </div>
  );
}
