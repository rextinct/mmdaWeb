import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ShieldAlert, Calendar, Ship } from "lucide-react";
import ViolationPane from "./ViolationPane";
import CodingPane from "./CodingPane";
import FerryPane from "./FerryPane";

const TABS = [
  { id: "violation", label: "Check Violation", Icon: ShieldAlert, Pane: ViolationPane },
  { id: "coding", label: "Number Coding", Icon: Calendar, Pane: CodingPane },
  { id: "ferry", label: "Pasig Ferry", Icon: Ship, Pane: FerryPane },
];

const fromSearch = (search) => {
  const t = new URLSearchParams(search).get("tab");
  return TABS.some((x) => x.id === t) ? t : "violation";
};

export default function ServiceTabs() {
  const { search } = useLocation();
  const [tab, setTab] = useState(() => fromSearch(search)); // header search links use /?tab=coding#services
  const refs = useRef([]);

  useEffect(() => setTab(fromSearch(search)), [search]);

  const { Pane } = TABS.find((t) => t.id === tab);

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (e, i) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const n = e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    setTab(TABS[n].id);
    refs.current[n]?.focus();
  };

  return (
    <section id="services">
      <div className="tagrow">
        <span className="tag">METRO CORE UTILITY</span>
        <span className="tagid mono">NCR-MMDA-CITIZEN-01</span>
      </div>
      <h1>Citizen Operational Services</h1>
      <p className="lead">
        Instant self-service verification for motorists, commuters, and fleet operators traversing Metro Manila corridors.
      </p>

      <div className="card">
        <div className="tabs" role="tablist" aria-label="Citizen operational services">
          {TABS.map(({ id, label, Icon }, i) => (
            <button
              key={id}
              id={`tab-${id}`}
              ref={(el) => (refs.current[i] = el)}
              role="tab"
              aria-selected={tab === id}
              aria-controls={`panel-${id}`}
              tabIndex={tab === id ? 0 : -1}
              className={`tab ${tab === id ? "on" : ""}`}
              onClick={() => setTab(id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
          <Pane key={tab} />
        </div>
      </div>
    </section>
  );
}
