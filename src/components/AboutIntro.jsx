import { ArrowRight } from "lucide-react";
import Button from "./Button";
import SideNav from "./SideNav";
import { SECTION_LINKS } from "../utils/aboutContent";

export default function AboutIntro() {
  return (
    <main className="wrap">
      <section className="card pad intro" id="overview">
        <span className="tag y">DRAFT AGENCY INTRODUCTION</span>
        <h2>A connected portal for Metro Manila</h2>
        <p>
          This page brings together information about the Metropolitan Manila Development Authority and the people, programs, and resources behind its citizen services.
        </p>
        <p>
          Draft introduction: insert the approved agency profile, verified history, and legal mandate here. The final version should link to official source documents and include a review date.
        </p>
        <Button to="/" icon={ArrowRight}>Explore citizen services</Button>
      </section>
      <SideNav title="IN THIS SECTION" items={SECTION_LINKS} />
    </main>
  );
}
