import PillFilter from "./PillFilter";
import FeatureCard from "./FeatureCard";
import { NEWS_TABS, FEATURE } from "../utils/newsContent";
import { FEATURE_SLUG } from "../utils/newsData";

export default function NewsFeature({ onTabChange, onSearch }) {
  return (
    <section className="pg" id="featured">
      <div className="cw">
        <PillFilter
          tabs={NEWS_TABS}
          placeholder="Search news and advisories..."
          onTabChange={onTabChange}
          onSearch={onSearch}
        />
        <FeatureCard {...FEATURE} cta={{ ...FEATURE.cta, to: `/news/${FEATURE_SLUG}` }} />
      </div>
    </section>
  );
}
