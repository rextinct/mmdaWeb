import { Phone, ChevronDown, Headphones, FileText, Split, Truck, BookOpen } from "lucide-react";
import SectionHeading from "./SectionHeading";
import DocItem from "./DocItem";
import CtaBanner from "./CtaBanner";
import Button from "./Button";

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
            <SectionHeading
              tag="CITIZEN ARCHIVE"
              title="Forms & Clearances"
              sub="Official printable forms for road excavations, routing, and towing claims."
            />
            <div className="list">
              {FORMS.map(({ Icon, t, d }) => <DocItem key={t} icon={Icon} title={t} desc={d} />)}
            </div>
          </div>

          <div>
            <SectionHeading
              yellow
              tag="CITIZEN ADVISORY"
              title="Frequently Asked Questions"
              sub="Official answers regarding traffic violations, towing protocols, and vehicle exemptions."
            />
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

        <CtaBanner
          icon={Headphones}
          title="Need Live Assistance with a Road Concern?"
          text="Metro Manila 24/7 Crisis & Incident Dispatchers are on standby for emergency response, flood telemetry, and stranded motorist relief."
        >
          <Button icon={Phone} iconFirst>Call 136 Now</Button>
        </CtaBanner>
      </div>
    </section>
  );
}
