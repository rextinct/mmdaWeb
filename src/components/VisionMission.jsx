import InfoCard from "./InfoCard";
import { STATEMENTS } from "../utils/aboutContent";

export default function VisionMission() {
  return (
    <section className="pg" id="vision">
      <div className="cw">
        <div className="grid2">
          {STATEMENTS.map((s) => <InfoCard key={s.title} {...s} />)}
        </div>
      </div>
    </section>
  );
}
