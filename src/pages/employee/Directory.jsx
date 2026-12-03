import { useState } from "react";
import { Search, Mail, Phone, UserX } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";
import { PtHead, Empty } from "../../components/portal/PortalUI";
import { STAFF, DIVISIONS } from "../../utils/employeePortalData";

export default function Directory() {
  usePageTitle("Staff Directory");
  const [query, setQuery] = useState("");
  const [division, setDivision] = useState("All");

  const q = query.trim().toLowerCase();
  const people = STAFF
    .filter((p) => division === "All" || p.division === division)
    .filter((p) => !q || `${p.name} ${p.position} ${p.email}`.toLowerCase().includes(q))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <PtHead title="Staff Directory" sub="Find colleagues by name, position, or division. Sample entries only." />

      <div className="pt-bar">
        <label className="pt-search">
          <Search size={14} />
          <input placeholder="Search by name or position" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search staff" />
        </label>
        <select className="pt-in pt-sel" value={division} onChange={(e) => setDivision(e.target.value)} aria-label="Filter by division">
          <option value="All">All divisions</option>
          {DIVISIONS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>

      {people.length === 0 ? (
        <div className="pt-card"><Empty icon={UserX} title="No matching staff" text="Try a different name or division." /></div>
      ) : (
        <div className="pt-people">
          {people.map((p) => (
            <div className="pt-person" key={p.id}>
              <div className="pt-av">{p.name.split(" ").map((s) => s[0]).slice(0, 2).join("")}</div>
              <b>{p.name}</b>
              <span>{p.position}</span>
              <em>{p.division}</em>
              <a href={`mailto:${p.email}`}><Mail size={12} /> {p.email}</a>
              <a href={`tel:${p.phone.replace(/\s/g, "")}`}><Phone size={12} /> {p.phone}</a>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
