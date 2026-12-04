import { useMemo } from "react";
import SectionHeading from "./SectionHeading";
import InfoCard from "./InfoCard";
import Pagination from "./Pagination";
import { searchArticles, TAB_TO_CATEGORY } from "../utils/newsData";

export default function NewsroomUpdates({ tab = "All updates", query = "" }) {
  const { items, pagination } = useMemo(
    () => searchArticles({ category: TAB_TO_CATEGORY[tab] ?? "all", q: query }),
    [tab, query]
  );

  return (
    <section className="pg" id="updates">
      <div className="cw">
        <SectionHeading
          tag="NEWSROOM"
          title="Updates & announcements"
          sub="Illustrative article cards show category, title, summary, and publication metadata without making live news claims."
        />
        {items.length === 0 ? (
          <p className="body mt">No articles match your search.</p>
        ) : (
          <div className="grid3 mt">
            {items.map((a) => <InfoCard key={a.slug} {...a} />)}
          </div>
        )}
        <Pagination
          summary={`Showing ${items.length} of ${pagination.total} example articles • No live feed connected`}
        />
      </div>
    </section>
  );
}
