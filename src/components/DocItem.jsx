import { Download, Check, Loader2 } from "lucide-react";

/* One document row. `boxed` = icon sits in a grey tile (Forms list); false = bare icon (About list).
   Optional `onOpen` makes the whole row clickable (via the button's stretched hit-area); `state` is "busy" | "done". */
export default function DocItem({ icon: Icon, title, desc, action: Action = Download, boxed = true, onOpen, state }) {
  const Trailing = state === "busy" ? Loader2 : state === "done" ? Check : Action;
  return (
    <div className={`doc${boxed ? "" : " plain"}${onOpen ? " live" : ""}${state ? ` ${state}` : ""}`}>
      <div className="doc-ic"><Icon size={16} /></div>
      <div className="doc-t"><b>{title}</b><span>{desc}</span></div>
      <button
        className="dl"
        aria-label={`${onOpen ? "Download" : "Open"} ${title}`}
        onClick={onOpen}
        disabled={state === "busy"}
      >
        <Trailing size={13} className={state === "busy" ? "spin" : undefined} />
      </button>
    </div>
  );
}
