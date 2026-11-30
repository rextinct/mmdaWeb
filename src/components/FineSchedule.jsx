import { ListFilter, ChevronRight } from "lucide-react";

// Add your violation rows here. Shape of each item:
// { code: "V-XXXX-00", t: "Title", d: "Description & legal basis", fine: "₱0.00", pen: "Subsequent penalty", red: false }
const FINES = [];

export default function FineSchedule() {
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
            <input placeholder="Search code or violation name..." />
          </label>
        </div>

        <div className="tbl">
          <div className="tr th">
            <div>VIOLATION<br />CODE</div>
            <div>VIOLATION DESCRIPTION &amp; LEGAL BASIS</div>
            <div>FINE (1ST OFFENSE)</div>
            <div>SUBSEQUENT PENALTY</div>
            <div>ACTION</div>
          </div>
          {FINES.map((f) => (
            <div className="tr" key={f.code}>
              <div className={`code ${f.red ? "red" : ""}`}>{f.code}</div>
              <div className="vd"><b>{f.t}</b><span>{f.d}</span></div>
              <div className={`fine ${f.red ? "red" : ""}`}>{f.fine}</div>
              <div className="pen">{f.pen}</div>
              <div className="act"><button className="act"><span>Pay<br />Now</span><ChevronRight size={11} /></button></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
