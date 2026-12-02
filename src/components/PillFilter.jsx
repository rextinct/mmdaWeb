import { useState } from "react";

/* Row of pill tabs (one active) with a search box on the right.
   onTabChange(tab) and onSearch(text) are optional, so other pages that use
   this component keep working unchanged. */
export default function PillFilter({ tabs, placeholder, onTabChange, onSearch }) {
  const [active, setActive] = useState(tabs[0]);
  const pick = (t) => {
    setActive(t);
    onTabChange?.(t);
  };
  return (
    <div className="pills">
      <div className="pills-l">
        {tabs.map((t) => (
          <button key={t} className={`pill${active === t ? " on" : ""}`} onClick={() => pick(t)}>
            {t}
          </button>
        ))}
      </div>
      <input
        className="psearch"
        placeholder={placeholder}
        onChange={onSearch ? (e) => onSearch(e.target.value) : undefined}
      />
    </div>
  );
}
