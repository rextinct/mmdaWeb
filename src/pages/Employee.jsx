import { Navigate } from "react-router-dom";
import StatusStrip from "../components/StatusStrip";
import PageHeader from "../components/PageHeader";
import PortalPanel from "../components/PortalPanel";
import LoginCard from "../components/LoginCard";
import EmployeeResources from "../components/EmployeeResources";
import EmployeeNotices from "../components/EmployeeNotices";
import usePageTitle from "../hooks/usePageTitle";
import { useAuth } from "../context/AuthContext";
import { CRUMBS, PORTAL, SIGN_IN } from "../utils/employeeContent";

/* Public landing + sign-in. Signed-in employees go straight to their dashboard. */
export default function Employee() {
  usePageTitle("Employee Portal");
  const { user } = useAuth();
  if (user) return <Navigate to="/employee/portal" replace />;

  return (
    <>
      <StatusStrip variant="preview" />
      <PageHeader
        crumbs={CRUMBS}
        tag="INTERNAL RESOURCES • PROTOTYPE"
        title="Employee Portal"
        lead="Employee services, internal resources, and workplace announcements. Sign in with a demo account to explore the prototype."
      />
      <main className="wrap">
        <PortalPanel {...PORTAL} />
        <LoginCard {...SIGN_IN} />
      </main>
      <EmployeeResources />
      <EmployeeNotices />
    </>
  );
}
