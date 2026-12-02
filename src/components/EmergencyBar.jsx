import { AlertTriangle, PhoneCall } from "lucide-react";
import useDial136 from "../hooks/useDial136";

export default function EmergencyBar() {
  const dial = useDial136();
  return (
    <div className="dispatch">
      <div className="cw">
        <span className="l">
          <AlertTriangle size={14} />
          <b>EMERGENCY METRO DISPATCH:</b>
          <span>Dial 136 for road clearing, floods, accidents, and paramedic dispatch.</span>
        </span>
        <button className="btn" onClick={dial}><PhoneCall size={11} /> Call 136 Immediate Help</button>
      </div>
    </div>
  );
}
