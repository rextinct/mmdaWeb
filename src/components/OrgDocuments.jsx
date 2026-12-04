import SectionHeading from "./SectionHeading";
import DocItem from "./DocItem";
import NoteCard from "./NoteCard";
import { ORG_ROWS, ORG_DOCS } from "../utils/aboutContent";
import usePreviewDownload from "../hooks/usePreviewDownload";

export default function OrgDocuments() {
  const { status, download } = usePreviewDownload();

  return (
    <section className="pg alt" id="organization">
      <div className="cw">
        <SectionHeading
          tag="PEOPLE & ACCOUNTABILITY"
          title="Organization & public documents"
          sub="An editable structure for approved leadership profiles and agency reference materials."
        />
        <div className="grid2 mt">
          <NoteCard
            tag="PROFILE PLACEHOLDERS"
            title="Organization & leadership"
            note="Add verified names, titles, profile photographs, and approved office descriptions. No official appointments are represented in this draft."
          >
            {ORG_ROWS.map((r) => (
              <div className="rowitem" key={r}><b>{r}</b><span>For approval</span></div>
            ))}
          </NoteCard>
          <div className="list flush" id="documents">
            {ORG_DOCS.map((d) => (
              <DocItem
                key={d.title}
                {...d}
                boxed={false}
                onOpen={() => download(d)}
                state={status[d.title]}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
