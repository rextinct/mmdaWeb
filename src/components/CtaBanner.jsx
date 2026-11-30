/* White banner: optional round icon, title + text, and an action (children) on the right. */
export default function CtaBanner({ icon: Icon, title, text, flush = false, children }) {
  return (
    <div className={`assist${flush ? " flush" : ""}`}>
      {Icon && <div className="assist-ic"><Icon size={18} /></div>}
      <div className="assist-t"><b>{title}</b><span>{text}</span></div>
      {children}
    </div>
  );
}
