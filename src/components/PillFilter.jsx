import { useState } from "react";

/* Row of pill tabs (one active) with a search box on the right. */
export default function PillFilter({ tabs, placeholder }) {
  const [active, setActive] = useState(tabs[0]);
  return (
    <div className="pills">
      <div className="pills-l">
        {tabs.map((t) => (
          <button key={t} className={`pill${active === t ? " on" : ""}`} onClick={() => setActive(t)}>
            {t}
          </button>
        ))}
      </div>
      <input className="psearch" placeholder={placeholder} />
    </div>
  );
}
