import DocsFaqSection from "./DocsFaqSection";
import { APPLICANT_DOCS, APPLICANT_FAQS } from "../utils/careersContent";

export default function ApplicantResources() {
  return (
    <DocsFaqSection
      id="resources"
      skew
      docs={{
        tag: "APPLICANT RESOURCES",
        title: "Forms & guidance",
        sub: "Draft entries; approved documents will be linked here.",
        items: APPLICANT_DOCS,
        boxed: false,
      }}
      faq={{
        tag: "APPLICANT HELP",
        title: "Frequently asked questions",
        sub: "Example questions for the recruitment team to review.",
        items: APPLICANT_FAQS,
        defaultOpen: 0,
      }}
    />
  );
}
