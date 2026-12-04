import { useState } from "react";
import { Search, CheckCheck, BellOff, ChevronDown, ChevronUp } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";
import Button from "../../components/Button";
import { PtHead, Badge, Empty } from "../../components/portal/PortalUI";
import { usePortalData } from "../../context/PortalDataContext";
import { ANNOUNCEMENTS, ANNOUNCEMENT_CATEGORIES } from "../../utils/employeePortalData";
import { formatDate } from "../../utils/portalDates";

export default function Announcements() {
  usePageTitle("Announcements");
  const { isRead, markRead, markAllRead, unreadCount } = usePortalData();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [open, setOpen] = useState(null);

  const q = query.trim().toLowerCase();
  const items = ANNOUNCEMENTS
    .filter((a) => category === "All" || a.category === category)
    .filter((a) => !q || `${a.title} ${a.summary}`.toLowerCase().includes(q))
    .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.date.localeCompare(a.date));

  const toggle = (id) => {
    setOpen(open === id ? null : id);
    markRead(id);
  };

  return (
    <>
      <PtHead
        title="Announcements"
        sub="Sample workplace notices. Open an item to read it and mark it as read."
        action={unreadCount > 0 && <Button variant="dark" onClick={markAllRead}><CheckCheck size={13} /> Mark all as read</Button>}
      />

      <div className="pt-bar">
        <label className="pt-search">
          <Search size={14} />
          <input placeholder="Search announcements" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search announcements" />
        </label>
        <div className="pills-l">
          {["All", ...ANNOUNCEMENT_CATEGORIES].map((c) => (
            <button key={c} className={`pill${category === c ? " on" : ""}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>

      {items.length === 0 && <div className="pt-card"><Empty icon={BellOff} title="No announcements found" text="Try a different search or category." /></div>}

      {items.map((a) => {
        const expanded = open === a.id;
        const Chevron = expanded ? ChevronUp : ChevronDown;
        return (
          <article className={`pt-row${isRead(a.id) ? "" : " unread"}`} key={a.id}>
            <button className="pt-rowh" aria-expanded={expanded} onClick={() => toggle(a.id)}>
              <div>
                <b>{a.title}</b>
                <div className="pt-meta">
                  <span>{formatDate(a.date)}</span>
                  <Badge tone="info">{a.category}</Badge>
                  {a.pinned && <Badge tone="warn">Pinned</Badge>}
                  {!isRead(a.id) && <Badge tone="bad">Unread</Badge>}
                </div>
              </div>
              <Chevron size={16} />
            </button>
            <p className="pt-body">{expanded ? a.body : a.summary}</p>
          </article>
        );
      })}
    </>
  );
}
