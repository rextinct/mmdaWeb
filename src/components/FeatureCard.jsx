import { ArrowRight } from "lucide-react";
import Button from "./Button";

/* Split card: dark editorial cover on the left, article summary on the right. */
export default function FeatureCard({ cover, tag, meta, title, text, cta }) {
  return (
    <article className="feat">
      <div className="feat-cover">
        <span className="cover-tag">{cover.tag}</span>
        <h2>{cover.title}</h2>
        <i className="cover-rule" />
        <small>{cover.caption}</small>
      </div>
      <div className="feat-body">
        <span className="tag y">{tag}</span>
        <div className="feat-meta">
          {meta.map((m, i) => (
            <span key={m}>{i > 0 && <b>•</b>}{m}</span>
          ))}
        </div>
        <h3>{title}</h3>
        <p>{text}</p>
        <Button to={cta.to} icon={ArrowRight} size="lg">{cta.label}</Button>
      </div>
    </article>
  );
}
