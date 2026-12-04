import SectionHeading from "./SectionHeading";
import DocItem from "./DocItem";
import NoteCard from "./NoteCard";
import { MEDIA_DOCS, MEDIA_NOTE } from "../utils/newsContent";
import usePreviewDownload from "../hooks/usePreviewDownload";

export default function MediaDesk() {
  const { status, download } = usePreviewDownload();

  return (
    <section className="pg alt" id="media-desk">
      <div className="cw">
        <SectionHeading
          tag="MEDIA DESK"
          title="Resources for media & the public"
          sub="Proposed reference materials and publication archives. Final assets and access rules require approval."
        />
        <div className="grid2 mt">
          <div className="list flush">
            {MEDIA_DOCS.map((d) => (
              <DocItem
                key={d.title}
                {...d}
                boxed={false}
                onOpen={() => download(d)}
                state={status[d.title]}
              />
            ))}
          </div>
          <NoteCard large tag={MEDIA_NOTE.tag} title={MEDIA_NOTE.title} note={MEDIA_NOTE.note}>
            <p className="body">{MEDIA_NOTE.text}</p>
          </NoteCard>
        </div>
      </div>
    </section>
  );
}
