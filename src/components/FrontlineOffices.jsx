import SectionHeading from "./SectionHeading";
import FaqList from "./FaqList";
import PledgeCard from "./PledgeCard";
import { FRONTLINE_OFFICES, PLEDGE } from "../utils/aboutContent";

export default function FrontlineOffices() {
  return (
    <section className="pg" id="offices">
      <div className="cw">
        <div className="cols">
          <div>
            <SectionHeading
              tag="FRONTLINE OFFICES"
              title="Frontline offices"
              sub="The mission of each office that serves the public directly."
            />
            <div className="list">
              <FaqList items={FRONTLINE_OFFICES} defaultOpen={0} />
            </div>
          </div>
          <PledgeCard {...PLEDGE} />
        </div>
      </div>
    </section>
  );
}
