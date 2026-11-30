import { AlertTriangle, PhoneCall } from "lucide-react";

export default function EmergencyBar() {
  return (
    <div className="dispatch">
      <div className="cw">
        <span className="l">
          <AlertTriangle size={14} />
          <b>EMERGENCY METRO DISPATCH:</b>
          <span>Dial 136 for road clearing, floods, accidents, and paramedic dispatch.</span>
        </span>
        <button className="btn"><PhoneCall size={11} /> Call 136 Immediate Help</button>
      </div>
    </div>
  );
}
