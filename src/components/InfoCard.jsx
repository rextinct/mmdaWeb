import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/* Icon tile + optional eyebrow + title + text + optional link. Used for vision/mission and service areas. */
export default function InfoCard({ icon: Icon, eyebrow, title, text, link }) {
  return (
    <article className="icard">
      <div className="doc-ic"><Icon size={16} /></div>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h3>{title}</h3>
      <p>{text}</p>
      {link && (
        <Link to={link.to} className="more">
          {link.label} <ArrowRight size={12} />
        </Link>
      )}
    </article>
  );
}
