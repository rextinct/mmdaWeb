import SectionHeading from "./SectionHeading";
import DocItem from "./DocItem";
import FaqList from "./FaqList";

/* Two-column "documents list + FAQ" section. `children` renders below (e.g. a CtaBanner).
   docs: { tag, title, sub, items, boxed }   faq: { tag, title, sub, items, yellow, defaultOpen } */
export default function DocsFaqSection({ id, docs, faq, skew = false, alt = false, children }) {
  return (
    <section className={`info${alt ? " alt" : ""}`} id={id}>
      <div className="cw">
        <div className={`cols${skew ? " skew" : ""}`}>
          <div>
            <SectionHeading tag={docs.tag} title={docs.title} sub={docs.sub} />
            <div className="list">
              {docs.items.map((d) => <DocItem key={d.title} {...d} boxed={docs.boxed ?? true} />)}
            </div>
          </div>
          <div>
            <SectionHeading yellow={faq.yellow} tag={faq.tag} title={faq.title} sub={faq.sub} />
            <div className="list">
              <FaqList items={faq.items} defaultOpen={faq.defaultOpen} />
            </div>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
