import { STATEMENTS } from "../utils/aboutContent";

/* One panel, two equal halves: vision | mission. */
export default function VisionMission() {
  return (
    <section className="pg" id="vision">
      <div className="cw">
        <div className="vm">
          {STATEMENTS.map(({ icon: Icon, label, lead, text }) => (
            <article className="vm-item" key={label}>
              <div className="vm-head">
                <span className="vm-ic"><Icon size={18} /></span>
                <span className="vm-label">{label}</span>
              </div>
              <p className="vm-lead">{lead}</p>
              <p className="vm-text">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
