/* Small shared pieces used by every page inside the signed-in portal. */

export function PtHead({ title, sub, action }) {
  return (
    <div className="pt-h">
      <div>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {action}
    </div>
  );
}

/* tone: ok (green) | warn (amber) | bad (red) | info (blue) | mute (grey) */
export function Badge({ tone = "mute", children }) {
  return <span className={`pt-badge ${tone}`}>{children}</span>;
}

export const LEAVE_TONE = { pending: "warn", approved: "ok", rejected: "bad", cancelled: "mute" };
export const TICKET_TONE = { Open: "info", "In progress": "warn", Closed: "mute" };

export function Empty({ icon: Icon, title, text }) {
  return (
    <div className="pt-empty">
      {Icon && <Icon size={26} />}
      <b>{title}</b>
      {text}
    </div>
  );
}

/* Label + control + optional error/hint. Wrap any input, select or textarea. */
export function Field({ label, htmlFor, error, hint, full, children }) {
  return (
    <div className={full ? "full" : undefined}>
      <label className="pt-lbl" htmlFor={htmlFor}>{label}</label>
      {children}
      {error ? <p className="pt-err">{error}</p> : hint ? <p className="pt-hint">{hint}</p> : null}
    </div>
  );
}
