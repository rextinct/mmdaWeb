import StatusStrip from "../components/StatusStrip";
import PageHeader from "../components/PageHeader";
import PortalPanel from "../components/PortalPanel";
import SignInCard from "../components/SignInCard";
import EmployeeResources from "../components/EmployeeResources";
import EmployeeNotices from "../components/EmployeeNotices";
import { CRUMBS, PORTAL, SIGN_IN } from "../utils/employeeContent";

export default function Employee() {
  return (
    <>
      <StatusStrip variant="preview" />
      <PageHeader
        crumbs={CRUMBS}
        tag="INTERNAL RESOURCES • DESIGN PREVIEW"
        title="Employee Portal"
        lead="A proposed starting point for employee services, internal resources, and workplace announcements. This is an editable website design, not a working sign-in system."
      />
      <main className="wrap">
        <PortalPanel {...PORTAL} />
        <SignInCard {...SIGN_IN} />
      </main>
      <EmployeeResources />
      <EmployeeNotices />
    </>
  );
}
