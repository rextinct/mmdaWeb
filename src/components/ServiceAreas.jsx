import SectionHeading from "./SectionHeading";
import ShowcaseCarousel from "./ShowcaseCarousel";
import { SERVICE_AREAS } from "../utils/aboutContent";

export default function ServiceAreas() {
  return (
    <section className="pg" id="services">
      <div className="cw">
        <SectionHeading
          tag="SERVICE DIRECTORY"
          title="Explore our service areas"
          sub="The metro-wide services MMDA plans, coordinates, and delivers. Use the arrows to browse all seven."
        />
        <div className="mt">
          <ShowcaseCarousel kind="Service" items={SERVICE_AREAS} />
        </div>
      </div>
    </section>
  );
}
