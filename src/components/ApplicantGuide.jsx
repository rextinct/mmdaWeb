import SectionHeading from "./SectionHeading";
import StepCard from "./StepCard";
import { APPLICATION_STEPS } from "../utils/careersContent";

export default function ApplicantGuide() {
  return (
    <section className="pg alt" id="guide">
      <div className="cw">
        <SectionHeading
          tag="APPLICANT GUIDE"
          title="Prepare your application"
          sub="Example guidance structure — the requirements in each approved vacancy notice should take precedence."
        />
        <div className="grid4 mt">
          {APPLICATION_STEPS.map((s) => <StepCard key={s.num} {...s} />)}
        </div>
      </div>
    </section>
  );
}
