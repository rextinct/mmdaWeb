import { useMemo, useState } from "react";
import Modal from "./Modal";
import PillFilter from "./PillFilter";
import DirectoryCard from "./DirectoryCard";
import "../styles/directory.css";

/* Centered pop-up listing a directory (MM_COUNCIL or AGENCIES): group tabs, search and a card grid. */
export default function DirectoryModal({ dir, icon, onClose }) {
  const [group, setGroup] = useState(dir.groups[0].label);
  const [query, setQuery] = useState("");
  const active = dir.groups.find((g) => g.label === group) ?? dir.groups[0];
  const term = query.trim().toLowerCase();

  const list = useMemo(
    () => active.members.filter((m) => [m.name, m.role, m.area].filter(Boolean).join(" ").toLowerCase().includes(term)),
    [active, term]
  );

  return (
    <Modal open onClose={onClose} xl icon={icon} title={dir.title} subtitle={dir.subtitle}>
      <PillFilter
        tabs={dir.groups.map((g) => g.label)}
        placeholder="Search name, office or city..."
        onTabChange={setGroup}
        onSearch={setQuery}
      />
      <p className="dcount">Showing {list.length} of {active.members.length}</p>
      {list.length ? (
        <div className="dgrid">
          {list.map((m) => <DirectoryCard key={m.file} item={m} folder={dir.folder} fit={active.fit} />)}
        </div>
      ) : (
        <p className="empty">No match. Try a different name or city.</p>
      )}
    </Modal>
  );
}
