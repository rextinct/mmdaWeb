import PillFilter from "./PillFilter";
import FeatureCard from "./FeatureCard";
import { NEWS_TABS, FEATURE } from "../utils/newsContent";

export default function NewsFeature() {
  return (
    <section className="pg" id="featured">
      <div className="cw">
        <PillFilter tabs={NEWS_TABS} placeholder="Search news and advisories..." />
        <FeatureCard {...FEATURE} />
      </div>
    </section>
  );
}
