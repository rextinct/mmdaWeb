import DocsFaqSection from "./DocsFaqSection";
import { STAFF_DOCS, PORTAL_FAQS } from "../utils/employeeContent";
import usePreviewDownload from "../hooks/usePreviewDownload";

export default function EmployeeNotices() {
  const { status, download } = usePreviewDownload();

  return (
    <DocsFaqSection
      id="notices"
      alt
      docs={{
        tag: "INTERNAL NOTICEBOARD",
        title: "Staff notices & documents",
        sub: "Draft entries for approved internal communications.",
        items: STAFF_DOCS.map((doc) => ({
          ...doc,
          onOpen: () => download(doc),
          state: status[doc.title],
        })),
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
