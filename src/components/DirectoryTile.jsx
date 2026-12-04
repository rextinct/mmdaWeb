import { ArrowRight } from "lucide-react";
import FallbackImg from "./FallbackImg";

/* One clickable half of the MM Council / Link Agencies card. `tone` = "council" (dark) | "agencies" (light). */
export default function DirectoryTile({ tone, dir, icon: Icon, text, cta, onOpen }) {
  const preview = dir.groups[0].members.slice(0, 5);
  const total = dir.groups.reduce((n, g) => n + g.members.length, 0);

  return (
    <button type="button" className={`dtile ${tone}`} aria-haspopup="dialog" onClick={onOpen}>
      <Icon className="dtile-bg" size={150} strokeWidth={1.2} aria-hidden="true" />
      <span className="dtile-ic"><Icon size={20} /></span>
      <span className="dtile-t">
        <b>{dir.title}</b>
        <span>{text}</span>
      </span>
      <span className="dchips">
        {dir.groups.map((g) => (
          <span className="dchip" key={g.label}>{g.members.length} {g.label.toLowerCase()}</span>
        ))}
      </span>
      <span className="dtile-f">
        <span className="dav">
          {preview.map((m) => (
            <span className="av" key={m.file}>
              <FallbackImg src={`${dir.folder}/${m.file}`} alt="">
                <i>{(m.name || "?")[0]}</i>
              </FallbackImg>
            </span>
          ))}
          {total > preview.length && <span className="av more">+{total - preview.length}</span>}
        </span>
        <span className="dtile-go">{cta} <ArrowRight size={14} /></span>
      </span>
    </button>
  );
}
