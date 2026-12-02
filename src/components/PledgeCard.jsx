/* Dark card with a lead line, numbered commitments and a closing line. */
const SITE = "www.mmda.gov.ph";

function withLink(text) {
  const [before, after] = text.split(SITE);
  if (after === undefined) return text;
  return (
    <>
      {before}
      <a href={`https://${SITE}`} target="_blank" rel="noopener noreferrer">{SITE}</a>
      {after}
    </>
  );
}

export default function PledgeCard({ tag, lead, items, closing }) {
  return (
    <section className="pledge" id="pledge">
      <span className="tag y">{tag}</span>
      <p className="plead">{lead}</p>
      <ol>
        {items.map((it, i) => (
          <li key={it}><span className="pnum">{i + 1}</span><span>{withLink(it)}</span></li>
        ))}
      </ol>
      <p className="pclose">{closing}</p>
    </section>
  );
}
