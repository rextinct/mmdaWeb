import { Landmark, Settings, ShieldAlert, User } from "lucide-react";
import SiteSearch from "./SiteSearch";

export default function Header() {
  return (
    <header className="hdr">
      <div className="brand">
        <div className="logo"><Landmark size={20} /></div>
        <div className="logo alt"><Settings size={20} /></div>
        <div className="brand-txt">
          <div className="rep">REPUBLIC OF THE PHILIPPINES</div>
          <div className="name">METROPOLITAN MANILA DEVELOPMENT AUTHORITY</div>
          <div className="sub">Official Citizen Portal (mmda.gov.ph)</div>
        </div>
      </div>
      <div className="hdr-r">
        <SiteSearch />
        <button className="huli"><ShieldAlert size={16} /> May Huli Ba?</button>
        <div className="avatar"><User size={16} /></div>
      </div>
    </header>
  );
}
