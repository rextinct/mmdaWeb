import SectionHeading from "./SectionHeading";
import InfoCard from "./InfoCard";
import Pagination from "./Pagination";
import { ARTICLES } from "../utils/newsContent";

export default function NewsroomUpdates() {
  return (
    <section className="pg" id="updates">
      <div className="cw">
        <SectionHeading
          tag="NEWSROOM"
          title="Updates & announcements"
          sub="Illustrative article cards show category, title, summary, and publication metadata without making live news claims."
        />
        <div className="grid3 mt">
          {ARTICLES.map((a) => <InfoCard key={a.title} {...a} />)}
        </div>
        <Pagination summary="Showing 3 example articles • No live feed connected" />
      </div>
    </section>
  );
}
