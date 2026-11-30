import { ArrowRight } from "lucide-react";

/* Dark "in this section" jump-link card. */
export default function SideNav({ title, items }) {
  return (
    <aside className="sidenav">
      <h4>{title}</h4>
      {items.map((it) => (
        <a key={it.label} href={it.href}>
          {it.label} <ArrowRight size={12} />
        </a>
      ))}
    </aside>
  );
}
