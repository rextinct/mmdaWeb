import SectionHeading from "./SectionHeading";
import InfoCard from "./InfoCard";
import { SERVICE_AREAS } from "../utils/aboutContent";

export default function ServiceAreas() {
  return (
    <section className="pg" id="services">
      <div className="cw">
        <SectionHeading
          tag="SERVICE DIRECTORY"
          title="Explore our service areas"
          sub="Proposed groupings based on the services shown in the citizen portal. Descriptions below are example navigation copy."
        />
        <div className="grid3 mt">
          {SERVICE_AREAS.map((s) => <InfoCard key={s.title} {...s} />)}
        </div>
      </div>
    </section>
  );
}
