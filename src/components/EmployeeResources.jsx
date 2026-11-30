import SectionHeading from "./SectionHeading";
import InfoCard from "./InfoCard";
import { RESOURCES } from "../utils/employeeContent";

export default function EmployeeResources() {
  return (
    <section className="pg" id="resources">
      <div className="cw">
        <SectionHeading
          tag="STAFF RESOURCE DIRECTORY"
          title="Common employee resources"
          sub="Example resource categories. Access levels and final destinations will be defined by the agency."
        />
        <div className="grid3 mt">
          {RESOURCES.map((r) => <InfoCard key={r.title} {...r} />)}
        </div>
      </div>
    </section>
  );
}
