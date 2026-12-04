import { ArrowRight } from "lucide-react";
import StatusStrip from "../components/StatusStrip";
import PageHeader from "../components/PageHeader";
import AboutIntro from "../components/AboutIntro";
import VisionMission from "../components/VisionMission";
import FrontlineOffices from "../components/FrontlineOffices";
import ServiceAreas from "../components/ServiceAreas";
import ProjectsShowcase from "../components/ProjectsShowcase";
import CouncilAgencies from "../components/CouncilAgencies";
import OrgDocuments from "../components/OrgDocuments";
import CtaBand from "../components/CtaBand";
import Button from "../components/Button";
import { CRUMBS } from "../utils/aboutContent";
import usePageTitle from "../hooks/usePageTitle";

export default function About() {
  usePageTitle("About MMDA");
  return (
    <>
      <StatusStrip variant="preview" />
      <PageHeader
        crumbs={CRUMBS}
        tag="AGENCY PROFILE"
        title="About MMDA"
        lead="Get to know the agency behind the citizen portal: its policy, vision and mission, frontline offices, and its pledge to the public."
      />
      <AboutIntro />
      <VisionMission />
      <FrontlineOffices />
      <ServiceAreas />
      <ProjectsShowcase />
      <CouncilAgencies />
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
