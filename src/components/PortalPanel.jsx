/* Dark gateway panel: tag, headline, text, a stack of feature tiles and a footnote. */
export default function PortalPanel({ tag, title, text, items, note }) {
  return (
    <section className="portal">
      <span className="tag y">{tag}</span>
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="ptiles">
        {items.map(({ icon: Icon, title: t, desc }) => (
          <div className="ptile" key={t}>
            <Icon size={16} />
            <div><b>{t}</b><span>{desc}</span></div>
          </div>
        ))}
      </div>
      <p className="pnote">{note}</p>
    </section>
  );
}
