import { useMemo, useState } from "react";
import { ListFilter, ChevronRight, SearchX, X } from "lucide-react";
import PaymentModal from "./PaymentModal";
import { FINES } from "../utils/servicesContent";

export default function FineSchedule() {
  const [query, setQuery] = useState("");
  const [paying, setPaying] = useState(null);

  // Every typed word must appear in the code, title, description, or penalty (case-insensitive).
  const rows = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return FINES;
    return FINES.filter((f) => {
      const hay = `${f.code} ${f.alias ?? ""} ${f.t} ${f.d} ${f.fine} ${f.pen}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [query]);

  return (
    <section className="sched" id="schedule">
      <div className="cw">
        <div className="sched-h">
          <div>
            <div className="tagrow">
              <span className="tag">LEGAL SCHEDULE</span>
              <span className="tagid mono">MMDA REGULATION NO. 23-002</span>
            </div>
            <h2 className="sh" style={{ fontSize: 18 }}>Searchable Traffic Fine &amp; Penalty Schedule</h2>
            <p className="sub">Official unified schedule replacing static PDFs. Instant search across all standard metropolitan violations.</p>
          </div>
          <label className="tbl-filter">
            <ListFilter size={14} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search code or violation name..."
              aria-label="Search code or violation name"
            />
            {query && (
              <button type="button" className="clr" aria-label="Clear search" onClick={() => setQuery("")}><X size={12} /></button>
            )}
          </label>
        </div>

        <div className="tbl" role="table" aria-label="Traffic fine and penalty schedule">
          <div className="tr th" role="row">
            <div role="columnheader">VIOLATION<br />CODE</div>
            <div role="columnheader">VIOLATION DESCRIPTION &amp; LEGAL BASIS</div>
            <div role="columnheader">FINE (1ST OFFENSE)</div>
            <div role="columnheader">SUBSEQUENT PENALTY</div>
            <div role="columnheader">ACTION</div>
          </div>
          {rows.map((f) => (
            <div className="tr" role="row" key={f.code}>
              <div role="cell" className={`code ${f.red ? "red" : ""}`}>{f.code}</div>
              <div role="cell" className="vd"><b>{f.t}</b><span>{f.d}</span></div>
              <div role="cell" className={`fine ${f.red ? "red" : ""}`}>{f.fine}</div>
              <div role="cell" className="pen">{f.pen}</div>
              <div role="cell" className="act">
                <button className="act" aria-label={`Pay now: ${f.t}`} onClick={() => setPaying(f)}>
                  <span>Pay<br />Now</span><ChevronRight size={11} />
                </button>
              </div>
            </div>
          ))}
          {!rows.length && (
            <div className="empty" role="row">
              <SearchX size={20} />
              <b>No violations match “{query}”</b>
              <span>Try a violation code such as V-HELM-06, or a word like “parking”.</span>
              <button type="button" onClick={() => setQuery("")}>Clear search</button>
            </div>
          )}
        </div>
        <p className="tbl-count" aria-live="polite">
          {query ? `Showing ${rows.length} of ${FINES.length} violations` : `${FINES.length} violations listed`}
        </p>
      </div>

      <PaymentModal
        open={!!paying}
        onClose={() => setPaying(null)}
        payment={paying && { code: paying.code, title: paying.t, amount: paying.amount, amountMax: paying.amountMax }}
      />
    </section>
  );
}
