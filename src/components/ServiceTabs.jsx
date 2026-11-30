import { useState } from "react";
import { ShieldAlert, Calendar, Ship, Car, Search, Lock, ShieldCheck } from "lucide-react";

const TABS = [
  { id: "violation", label: "Check Violation", Icon: ShieldAlert },
  { id: "coding", label: "Number Coding", Icon: Calendar },
  { id: "ferry", label: "Pasig Ferry", Icon: Ship },
];

export default function ServiceTabs() {
  const [tab, setTab] = useState("violation");

  return (
    <section>
      <div className="tagrow">
        <span className="tag">METRO CORE UTILITY</span>
        <span className="tagid mono">NCR-MMDA-CITIZEN-01</span>
      </div>
      <h1>Citizen Operational Services</h1>
      <p className="lead">
        Instant self-service verification for motorists, commuters, and fleet operators traversing Metro Manila corridors.
      </p>

      <div className="card">
        <div className="tabs" role="tablist">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              className={`tab ${tab === id ? "on" : ""}`}
              onClick={() => setTab(id)}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        <div className="pane">
          <div className="pane-h">
            <div>
              <h2>No Contact Apprehension (NCAP) Verification</h2>
              <p>Query the unified Metropolitan Camera Registry using your official vehicle plate or conduction sticker.</p>
            </div>
            <div className="link mono">
              <ShieldCheck size={12} />
              <span>LTO-MMDA LINK ACTIVE</span>
            </div>
          </div>

          <div className="plate">
            <label className="field">
              <Car size={15} />
              <input placeholder="ENTER PLATE (E.G. ABC 1234 OR NDF 883)" />
            </label>
            <button className="go"><Search size={15} /> Check Violation</button>
          </div>

          <div className="pane-f">
            <span className="ok"><Lock size={12} /> <span style={{ color: "#64748b" }}>Data Privacy Act of 2012 (RA 10173) Certified</span></span>
            <span>Inquiries synchronize with officer handheld terminals every 15 minutes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
