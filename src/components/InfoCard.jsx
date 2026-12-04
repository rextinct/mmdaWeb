import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/* Icon tile + optional eyebrow + title + text + optional link. Used for vision/mission and service areas.
   `link` can be { label, to } (router link) or { label, onClick } (button, e.g. to open a dialog). */
export default function InfoCard({ icon: Icon, eyebrow, title, text, link }) {
  return (
    <article className="icard">
      <div className="doc-ic"><Icon size={16} /></div>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h3>{title}</h3>
      <p>{text}</p>
      {link && (link.onClick ? (
        <button type="button" className="more" onClick={link.onClick}>
          {link.label} <ArrowRight size={12} />
        </button>
      ) : (
        <Link to={link.to} className="more">
          {link.label} <ArrowRight size={12} />
        </Link>
      ))}
    </article>
  );
}
