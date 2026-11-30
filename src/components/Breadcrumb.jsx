import { Link } from "react-router-dom";

export default function Breadcrumb({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map((c, i) => (
        <span key={c.label}>
          {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}
          {i < items.length - 1 && <em>/</em>}
        </span>
      ))}
    </nav>
  );
}
