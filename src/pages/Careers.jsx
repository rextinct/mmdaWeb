import StatusStrip from "../components/StatusStrip";
import PageHeader from "../components/PageHeader";
import HeroBanner from "../components/HeroBanner";
import OpportunityBoard from "../components/OpportunityBoard";
import ApplicantGuide from "../components/ApplicantGuide";
import ApplicantResources from "../components/ApplicantResources";
import { CRUMBS, HERO } from "../utils/careersContent";

export default function Careers() {
  return (
    <>
      <StatusStrip variant="preview" />
      <PageHeader
        crumbs={CRUMBS}
        tag="PUBLIC SERVICE OPPORTUNITIES"
        title="Careers"
        lead="Explore a proposed recruitment hub for people interested in public service. Review sample opportunity layouts, application guidance, and applicant resources."
      />
      <section className="pg">
        <div className="cw">
          <HeroBanner {...HERO} />
        </div>
      </section>
      <OpportunityBoard />
      <ApplicantGuide />
      <ApplicantResources />
    </>
  );
}
