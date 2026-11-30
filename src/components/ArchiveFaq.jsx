import { Phone, Headphones, FileText, Split, Truck, BookOpen } from "lucide-react";
import DocsFaqSection from "./DocsFaqSection";
import CtaBanner from "./CtaBanner";
import Button from "./Button";

const FORMS = [
  { icon: FileText, title: "Excavation & Road Cut Permit", desc: "DPWH-MMDA Joint Form 2024 • PDF (2.4 MB)" },
  { icon: Split, title: "Special Traffic Clearance", desc: "Motorcades, Fun Runs, Film Shoots • PDF (1.1 MB)" },
  { icon: Truck, title: "Towing & Impounding Guidelines", desc: "Official Tumana Impound Retrieval • PDF (850 KB)" },
  { icon: BookOpen, title: "MMDA Citizen’s Charter (2024)", desc: "Standard service timelines & fees • PDF (4.8 MB)" },
];

const FAQS = [
  { q: "How do I contest an unfair traffic ticket issued by an MMDA officer?" },
  { q: "What should I do if my vehicle has been towed by MMDA?" },
  { q: "Are hybrid and electric vehicles exempt from Metro Manila number coding?" },
  { q: "How long does an online Landbank Link.BizPortal payment take to reflect?" },
];

export default function ArchiveFaq() {
  return (
    <DocsFaqSection
      id="faq"
      docs={{
        tag: "CITIZEN ARCHIVE",
        title: "Forms & Clearances",
        sub: "Official printable forms for road excavations, routing, and towing claims.",
        items: FORMS,
      }}
      faq={{
        yellow: true,
        tag: "CITIZEN ADVISORY",
        title: "Frequently Asked Questions",
        sub: "Official answers regarding traffic violations, towing protocols, and vehicle exemptions.",
        items: FAQS,
      }}
    >
      <CtaBanner
        icon={Headphones}
        title="Need Live Assistance with a Road Concern?"
        text="Metro Manila 24/7 Crisis & Incident Dispatchers are on standby for emergency response, flood telemetry, and stranded motorist relief."
      >
        <Button icon={Phone} iconFirst>Call 136 Now</Button>
      </CtaBanner>
    </DocsFaqSection>
  );
}
