import { Landmark } from "lucide-react";

const FOOT_SERVICES = [
  "No Contact Apprehension (NCAP)",
  "Number Coding Checker (UVVRP)",
  "Pasig River Ferry Service",
  "Traffic Violation Fine Settlement",
  "Pumping Stations & Flood Level",
];

const FOOT_GOV = [
  "Presidential Communications Office",
  "Office of the President (malacanang.gov.ph)",
  "Department of Transportation (DOTr)",
  "Land Transportation Office (LTO)",
  "Official Gazette of the Republic",
];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="cw">
        <div>
          <div className="rp"><Landmark size={14} /> REPUBLIC OF THE PHILIPPINES</div>
          <p>MMDA Head Office, Doña Julia Vargas Ave. cor. Molave St., Barangay Ugong, Pasig City, Metro Manila</p>
          <p className="gap">Hotline: <b style={{ color: "#fff" }}>136</b> | Trunkline: (02) 8882-4151 to 77</p>
          <p className="gap">Email: mmdafeedback@gmail.com</p>
        </div>
        <div>
          <h4>CITIZEN SERVICES</h4>
          <ul>{FOOT_SERVICES.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}</ul>
        </div>
        <div>
          <h4>GOVERNMENT LINKS</h4>
          <ul>{FOOT_GOV.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}</ul>
        </div>
        <div>
          <h4>TRANSPARENCY &amp; FOI</h4>
          <div className="foi">
            <b>FREEDOM OF INFORMATION (FOI)</b>
            <p>Access public records and agency operational resolutions in accordance with Executive Order No. 2.</p>
            <span className="wcag">WCAG 2.1 AAA Compliant</span>
          </div>
        </div>
      </div>
      <div className="cw foot-bottom">
        <span>© {new Date().getFullYear()} Metropolitan Manila Development Authority (MMDA). All rights reserved.</span>
        <nav aria-label="Legal">
          {["Privacy Policy", "Terms of Use", "Citizen’s Charter", "Feedback & Redress"].map((l) => (
            <a key={l} href="#" onClick={(e) => e.preventDefault()}>{l}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
