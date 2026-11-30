/* Numbered step card (yellow number badge, title, text). */
export default function StepCard({ num, title, text }) {
  return (
    <article className="scard">
      <span className="snum">{num}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
