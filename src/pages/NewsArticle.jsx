import { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import StatusStrip from "../components/StatusStrip";
import PageHeader from "../components/PageHeader";
import Button from "../components/Button";
import { getArticle } from "../utils/newsData";

export default function NewsArticle() {
  const { slug } = useParams();
  const article = useMemo(() => getArticle(slug), [slug]);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  const crumbs = [
    { label: "MMDA Citizen Portal", to: "/" },
    { label: "News & Media", to: "/news" },
    { label: article ? article.title : "Article" },
  ];

  return (
    <>
      <StatusStrip variant="preview" />
      {article && (
        <PageHeader
          crumbs={crumbs}
          tag={`${article.statusLabel.toUpperCase()} ${article.categoryLabel.toUpperCase()}`}
          title={article.title}
          lead={`${article.categoryLabel} • ${article.dateLabel}`}
        />
      )}
      <section className="pg">
        <div className="cw">
          {!article && <p className="body">We couldn’t find that article.</p>}
          {article && (
            <>
              <p className="body"><strong>{article.summary}</strong></p>
              {article.paragraphs.map((p, i) => <p key={i} className="body mt">{p}</p>)}
            </>
          )}
          <div className="mt">
            <Button to="/news" icon={ArrowLeft} size="lg" variant="dark">Back to News & Media</Button>
          </div>
        </div>
      </section>
    </>
  );
}
