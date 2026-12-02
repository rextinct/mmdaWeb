import { useEffect, useRef, useState } from "react";
import { Phone, Headphones } from "lucide-react";
import DocsFaqSection from "./DocsFaqSection";
import CtaBanner from "./CtaBanner";
import Button from "./Button";
import { FORMS, FAQS } from "../utils/servicesContent";
import { useToast } from "../context/ToastContext";
import useDial136 from "../hooks/useDial136";

export default function ArchiveFaq() {
  const toast = useToast();
  const dial = useDial136();
  const [status, setStatus] = useState({}); // title → "busy" | "done"
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Simulated download: spinner → check mark → toast. No file is actually served in the design preview.
  const download = (form) => {
    if (status[form.title] === "busy") return;
    setStatus((s) => ({ ...s, [form.title]: "busy" }));
    timers.current.push(
      window.setTimeout(() => {
        setStatus((s) => ({ ...s, [form.title]: "done" }));
        toast(`${form.title} — ${form.desc.split("•")[1]?.trim() ?? "PDF"}. Sample download; no file is attached in this preview.`, { title: "Download complete" });
        timers.current.push(window.setTimeout(() => setStatus((s) => ({ ...s, [form.title]: undefined })), 2000));
      }, 900)
    );
  };

  return (
    <DocsFaqSection
      id="faq"
      docs={{
        tag: "CITIZEN ARCHIVE",
        title: "Forms & Clearances",
        sub: "Official printable forms for road excavations, routing, and towing claims.",
        items: FORMS.map((f) => ({ ...f, onOpen: () => download(f), state: status[f.title] })),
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
        <Button icon={Phone} iconFirst onClick={dial}>Call 136 Now</Button>
      </CtaBanner>
    </DocsFaqSection>
  );
}
