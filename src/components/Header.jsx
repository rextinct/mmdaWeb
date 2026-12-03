import { Landmark, Settings, ShieldAlert } from "lucide-react";
import SiteSearch from "./SiteSearch";
import ProfileMenu from "./ProfileMenu";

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
        <ProfileMenu />
      </div>
    </header>
  );
}
