/* Dark navy banner: tag + title + text on the left, a status panel on the right. */
export default function HeroBanner({ tag, title, text, aside }) {
  return (
    <div className="hero">
      <div>
        <span className="tag y">{tag}</span>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {aside && (
        <div className="hero-aside">
          <div className="k">{aside.label}</div>
          <h3>{aside.title}</h3>
          <p>{aside.text}</p>
        </div>
      )}
    </div>
  );
}
