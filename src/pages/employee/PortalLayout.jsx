import { Outlet } from "react-router-dom";
import StatusStrip from "../../components/StatusStrip";
import Breadcrumb from "../../components/Breadcrumb";
import { PortalDataProvider } from "../../context/PortalDataContext";

const CRUMBS = [{ label: "MMDA Citizen Portal", to: "/" }, { label: "Employee Portal" }];

/* Everything under /employee/portal renders here (RequireAuth in App.jsx guards it).
   Navigation between portal pages lives in the profile dropdown in the header (see ProfileMenu.jsx). */
export default function PortalLayout() {
  return (
    <PortalDataProvider>
      <StatusStrip variant="preview" />
      <div className="cw pt-crumbs"><Breadcrumb items={CRUMBS} /></div>
      <div className="pt">
        <main className="pt-main"><Outlet /></main>
      </div>
    </PortalDataProvider>
  );
}
