import SectionHeading from "./SectionHeading";
import FilterBar from "./FilterBar";
import InfoCard from "./InfoCard";
import { ROLE_OPTIONS, ROLE_CATEGORIES } from "../utils/careersContent";

export default function OpportunityBoard() {
  return (
    <section className="pg" id="opportunities">
      <div className="cw">
        <SectionHeading
          tag="OPPORTUNITY BOARD"
          title="Browse opportunities"
          sub="Sample role categories demonstrate the page layout. No active recruitment notice is represented."
        />
        <FilterBar placeholder="Search role or keyword..." options={ROLE_OPTIONS} buttonLabel="Search examples" />
        <div className="grid3 mt">
          {ROLE_CATEGORIES.map((c) => <InfoCard key={c.title} {...c} />)}
        </div>
      </div>
    </section>
  );
}
