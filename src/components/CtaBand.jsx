import CtaBanner from "./CtaBanner";

/* Full-width light band holding a single CtaBanner (action goes in children). */
export default function CtaBand({ icon, title, text, children }) {
  return (
    <section className="band-lt">
      <div className="cw">
        <CtaBanner flush icon={icon} title={title} text={text}>{children}</CtaBanner>
      </div>
    </section>
  );
}
