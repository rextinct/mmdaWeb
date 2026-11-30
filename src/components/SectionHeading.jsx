/* Tag pill + title + subtitle used at the top of every content section. */
export default function SectionHeading({ tag, tagId, yellow = false, title, sub }) {
  return (
    <>
      <div className="tagrow">
        <span className={`tag${yellow ? " y" : ""}`}>{tag}</span>
        {tagId && <span className="tagid mono">{tagId}</span>}
      </div>
      <h2 className="sh">{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </>
  );
}
