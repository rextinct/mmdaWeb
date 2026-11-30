import { ArrowRight } from "lucide-react";
import StatusStrip from "../components/StatusStrip";
import PageHeader from "../components/PageHeader";
import NewsFeature from "../components/NewsFeature";
import NewsroomUpdates from "../components/NewsroomUpdates";
import MediaDesk from "../components/MediaDesk";
import CtaBand from "../components/CtaBand";
import Button from "../components/Button";
import { CRUMBS, ARCHIVE_CTA } from "../utils/newsContent";

export default function News() {
  return (
    <>
      <StatusStrip variant="preview" />
      <PageHeader
        crumbs={CRUMBS}
        tag="PUBLIC INFORMATION CENTER"
        title="News & Media"
        lead="A proposed newsroom for agency announcements, service advisories, and media resources. All articles below are clearly marked examples for design review."
      />
      <NewsFeature />
      <NewsroomUpdates />
      <MediaDesk />
      <CtaBand title={ARCHIVE_CTA.title} text={ARCHIVE_CTA.text}>
        <Button to="/news" icon={ArrowRight} size="lg" variant="dark">{ARCHIVE_CTA.label}</Button>
      </CtaBand>
    </>
  );
}
