/* White card: yellow tag, heading, optional body (children) and a small footnote. */
export default function NoteCard({ tag, title, note, large = false, children }) {
  return (
    <div className={`card pad notecard${large ? " lg" : ""}`}>
      <span className="tag y">{tag}</span>
      <h3>{title}</h3>
      {children}
      {note && <p className="fine-print">{note}</p>}
    </div>
  );
}
