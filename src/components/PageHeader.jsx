import Breadcrumb from "./Breadcrumb";

/* Breadcrumb + tag + H1 + lead paragraph shown at the top of inner pages. */
export default function PageHeader({ crumbs, tag, title, lead }) {
  return (
    <header className="phead">
      <div className="cw">
        <Breadcrumb items={crumbs} />
        <div className="tagrow"><span className="tag">{tag}</span></div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </header>
  );
}
