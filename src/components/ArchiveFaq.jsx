import { Phone, Download, ChevronDown, Headphones, FileText, Split, Truck, BookOpen } from "lucide-react";

const FORMS = [
  { Icon: FileText, t: "Excavation & Road Cut Permit", d: "DPWH-MMDA Joint Form 2024 • PDF (2.4 MB)" },
  { Icon: Split, t: "Special Traffic Clearance", d: "Motorcades, Fun Runs, Film Shoots • PDF (1.1 MB)" },
  { Icon: Truck, t: "Towing & Impounding Guidelines", d: "Official Tumana Impound Retrieval • PDF (850 KB)" },
  { Icon: BookOpen, t: "MMDA Citizen’s Charter (2024)", d: "Standard service timelines & fees • PDF (4.8 MB)" },
];

const FAQS = [
  "How do I contest an unfair traffic ticket issued by an MMDA officer?",
  "What should I do if my vehicle has been towed by MMDA?",
  "Are hybrid and electric vehicles exempt from Metro Manila number coding?",
  "How long does an online Landbank Link.BizPortal payment take to reflect?",
];

export default function ArchiveFaq() {
  return (
    <section className="info" id="faq">
      <div className="cw">
        <div className="cols">
          <div>
            <span className="tag">CITIZEN ARCHIVE</span>
            <h2 className="sh" style={{ marginTop: 8 }}>Forms &amp; Clearances</h2>
            <p className="sub">Official printable forms for road excavations, routing, and towing claims.</p>
            <div className="list">
              {FORMS.map(({ Icon, t, d }) => (
                <div className="doc" key={t}>
                  <div className="doc-ic"><Icon size={16} /></div>
                  <div className="doc-t"><b>{t}</b><span>{d}</span></div>
                  <button className="dl" aria-label={`Download ${t}`}><Download size={13} /></button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="tag y">CITIZEN ADVISORY</span>
            <h2 className="sh" style={{ marginTop: 8 }}>Frequently Asked Questions</h2>
            <p className="sub">Official answers regarding traffic violations, towing protocols, and vehicle exemptions.</p>
            <div className="list">
              {FAQS.map((q) => (
                <button className="faq" key={q}>
                  <span>{q}</span>
                  <ChevronDown size={15} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="assist">
          <div className="assist-ic"><Headphones size={18} /></div>
          <div className="assist-t">
            <b>Need Live Assistance with a Road Concern?</b>
            <span>Metro Manila 24/7 Crisis &amp; Incident Dispatchers are on standby for emergency response, flood telemetry, and stranded motorist relief.</span>
          </div>
          <button className="call"><Phone size={13} /> Call 136 Now</button>
        </div>
      </div>
    </section>
  );
}
