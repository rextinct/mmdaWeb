import SectionHeading from "./SectionHeading";
import DocItem from "./DocItem";
import { ORG_DOCS } from "../utils/aboutContent";
import usePreviewDownload from "../hooks/usePreviewDownload";

/* Public reference documents (the leadership card now lives in CouncilAgencies). */
export default function OrgDocuments() {
  const { status, download } = usePreviewDownload();
  const half = Math.ceil(ORG_DOCS.length / 2);
  return (
    <section className="pg" id="documents">
      <div className="cw">
        <SectionHeading
          tag="PUBLIC DOCUMENTS"
          title="Public documents"
          sub="Agency reference materials and official resources."
        />
        <div className="grid2 mt">
          {[ORG_DOCS.slice(0, half), ORG_DOCS.slice(half)].map((col, i) => (
            <div className="list flush" key={i}>
              {col.map((d) => (
                <DocItem
                  key={d.title}
                  {...d}
                  boxed={false}
                  onOpen={() => download(d)}
                  state={status[d.title]}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
