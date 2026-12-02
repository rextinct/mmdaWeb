import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight, Image as ImageIcon } from "lucide-react";

const EXTS = ["jpg", "png", "webp", "jpeg"];
const BASE = import.meta.env.BASE_URL;
const CLAMP_AT = 420; // characters; longer text starts collapsed with "Read more"

/* Tries image.jpg, then .png, .webp, .jpeg. Shows a placeholder naming the expected file if none exist. */
function ShowcaseImage({ src, alt, caption }) {
  const [ext, setExt] = useState(0);
  const found = ext < EXTS.length;
  return (
    <figure className="sc-img">
      {found ? (
        <img key={ext} src={`${BASE}${src}.${EXTS[ext]}`} alt={alt} onError={() => setExt((e) => e + 1)} />
      ) : (
        <div className="sc-ph"><ImageIcon size={28} /><span>{src}.jpg</span></div>
      )}
      {caption && found && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/* ONE card that shows one item at a time, with previous / next arrows (wraps around) and dots.
   items: [{ title, image, paragraphs[], caption?, link? }]   kind: "Service" | "Project" */
export default function ShowcaseCarousel({ items, kind }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const n = items.length;
  const item = items[i];
  const long = item.paragraphs.join(" ").length > CLAMP_AT;

  const show = (index) => { setI((index + n) % n); setOpen(false); };

  return (
    <article
      className="sc"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={`${kind} carousel`}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") show(i - 1);
        if (e.key === "ArrowRight") show(i + 1);
      }}
    >
      <ShowcaseImage key={i} src={item.image} alt={item.title} caption={item.caption} />

      <div className="sc-main">
        <div className="sc-body" key={i} aria-live="polite">
          <span className="sc-eyebrow">{kind} {i + 1} of {n}</span>
          <h3>{item.title}</h3>
          <div className={`sc-text${long && !open ? " clamp" : ""}`}>
            {item.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          {long && (
            <button className="sc-more" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? "Show less" : "Read more"}
            </button>
          )}
          {item.link?.href && (
            <a className="sc-link" href={item.link.href} target="_blank" rel="noopener noreferrer">
              {item.link.label} <ArrowUpRight size={13} />
            </a>
          )}
        </div>

        <div className="sc-nav">
          <div className="sc-dots">
            {items.map((it, idx) => (
              <button
                key={it.title}
                className={idx === i ? "on" : ""}
                aria-label={`Go to ${kind.toLowerCase()} ${idx + 1}: ${it.title}`}
                onClick={() => show(idx)}
              />
            ))}
          </div>
          <div className="sc-arrows">
            <button aria-label={`Previous ${kind.toLowerCase()}`} onClick={() => show(i - 1)}><ChevronLeft size={16} /></button>
            <button aria-label={`Next ${kind.toLowerCase()}`} onClick={() => show(i + 1)}><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>
    </article>
  );
}
