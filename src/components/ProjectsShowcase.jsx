import SectionHeading from "./SectionHeading";
import ShowcaseCarousel from "./ShowcaseCarousel";
import { PROJECTS } from "../utils/aboutContent";

export default function ProjectsShowcase() {
  return (
    <section className="pg" id="projects">
      <div className="cw">
        <SectionHeading
          tag="PROJECT DIRECTORY"
          title="Explore our projects"
          sub="Programs and partnerships shaping Metro Manila. Use the arrows to browse all six."
        />
        <div className="mt">
          <ShowcaseCarousel kind="Project" items={PROJECTS} />
        </div>
      </div>
    </section>
  );
}
