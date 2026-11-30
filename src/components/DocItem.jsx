import { Download } from "lucide-react";

/* One document row. `boxed` = icon sits in a grey tile (Forms list); false = bare icon (About list). */
export default function DocItem({ icon: Icon, title, desc, action: Action = Download, boxed = true }) {
  return (
    <div className={`doc${boxed ? "" : " plain"}`}>
      <div className="doc-ic"><Icon size={16} /></div>
      <div className="doc-t"><b>{title}</b><span>{desc}</span></div>
      <button className="dl" aria-label={`Open ${title}`}><Action size={13} /></button>
    </div>
  );
}
