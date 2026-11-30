import SectionHeading from "./SectionHeading";
import DocItem from "./DocItem";
import { ORG_ROWS, ORG_DOCS } from "../utils/aboutContent";

export default function OrgDocuments() {
  return (
    <section className="pg alt" id="organization">
      <div className="cw">
        <SectionHeading
          tag="PEOPLE & ACCOUNTABILITY"
          title="Organization & public documents"
          sub="An editable structure for approved leadership profiles and agency reference materials."
        />
        <div className="grid2 mt">
          <div className="card pad orgcard">
            <span className="tag y">PROFILE PLACEHOLDERS</span>
            <h3>Organization &amp; leadership</h3>
            {ORG_ROWS.map((r) => (
              <div className="rowitem" key={r}><b>{r}</b><span>For approval</span></div>
            ))}
            <p className="fine-print">
              Add verified names, titles, profile photographs, and approved office descriptions. No official appointments are represented in this draft.
            </p>
          </div>
          <div className="list flush" id="documents">
            {ORG_DOCS.map((d) => <DocItem key={d.title} {...d} boxed={false} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
