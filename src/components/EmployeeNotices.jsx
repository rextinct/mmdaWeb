import DocsFaqSection from "./DocsFaqSection";
import { STAFF_DOCS, PORTAL_FAQS } from "../utils/employeeContent";

export default function EmployeeNotices() {
  return (
    <DocsFaqSection
      id="notices"
      alt
      docs={{
        tag: "INTERNAL NOTICEBOARD",
        title: "Staff notices & documents",
        sub: "Draft entries for approved internal communications.",
        items: STAFF_DOCS,
        boxed: false,
      }}
      faq={{
        tag: "ACCESS GUIDANCE",
        title: "Portal help",
        sub: "Example guidance for an eventual employee website.",
        items: PORTAL_FAQS,
        defaultOpen: 0,
      }}
    />
  );
}
