import { ArrowRight } from "lucide-react";
import StatusStrip from "../components/StatusStrip";
import PageHeader from "../components/PageHeader";
import AboutIntro from "../components/AboutIntro";
import VisionMission from "../components/VisionMission";
import ServiceAreas from "../components/ServiceAreas";
import OrgDocuments from "../components/OrgDocuments";
import CtaBand from "../components/CtaBand";
import Button from "../components/Button";
import { CRUMBS } from "../utils/aboutContent";

export default function About() {
  return (
    <>
      <StatusStrip variant="preview" />
      <PageHeader
        crumbs={CRUMBS}
        tag="AGENCY PROFILE"
        title="About MMDA"
        lead="Get to know the agency behind the citizen portal. Explore the proposed agency overview, service areas, organization, and public information resources."
      />
      <AboutIntro />
      <VisionMission />
      <ServiceAreas />
      <OrgDocuments />
      <CtaBand
        title="Looking for a service rather than agency information?"
        text="Return to the citizen service hub for forms, verification, and payment resources."
      >
        <Button to="/" icon={ArrowRight} size="lg">Services &amp; Resources</Button>
      </CtaBand>
    </>
  );
}
