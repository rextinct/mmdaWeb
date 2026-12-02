import { ArrowRight } from "lucide-react";
import Button from "./Button";
import SideNav from "./SideNav";
import { INTRO, SECTION_LINKS } from "../utils/aboutContent";

export default function AboutIntro() {
  return (
    <main className="wrap">
      <section className="card pad intro" id="overview">
        <span className="tag y">{INTRO.tag}</span>
        <h2>{INTRO.title}</h2>
        {INTRO.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <Button to="/" icon={ArrowRight}>Explore citizen services</Button>
        <p className="fine-print">{INTRO.source}</p>
      </section>
      <SideNav title="IN THIS SECTION" items={SECTION_LINKS} />
    </main>
  );
}
