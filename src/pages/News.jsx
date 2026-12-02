import { useState } from "react";
import { ArrowRight } from "lucide-react";
import StatusStrip from "../components/StatusStrip";
import PageHeader from "../components/PageHeader";
import NewsFeature from "../components/NewsFeature";
import NewsroomUpdates from "../components/NewsroomUpdates";
import MediaDesk from "../components/MediaDesk";
import CtaBand from "../components/CtaBand";
import Button from "../components/Button";
import { CRUMBS, ARCHIVE_CTA, NEWS_TABS } from "../utils/newsContent";

export default function News() {
  // Filter state lives here so the tabs/search (NewsFeature) and the
  // article list (NewsroomUpdates) stay in sync.
  const [tab, setTab] = useState(NEWS_TABS[0]);
  const [query, setQuery] = useState("");

  return (
    <>
      <StatusStrip variant="preview" />
      <PageHeader
        crumbs={CRUMBS}
        tag="PUBLIC INFORMATION CENTER"
        title="News & Media"
        lead="A proposed newsroom for agency announcements, service advisories, and media resources. All articles below are clearly marked examples for design review."
      />
      <NewsFeature onTabChange={setTab} onSearch={setQuery} />
      <NewsroomUpdates tab={tab} query={query} />
      <MediaDesk />
      <CtaBand title={ARCHIVE_CTA.title} text={ARCHIVE_CTA.text}>
        <Button to="/news/archive" icon={ArrowRight} size="lg" variant="dark">{ARCHIVE_CTA.label}</Button>
      </CtaBand>
    </>
  );
}
