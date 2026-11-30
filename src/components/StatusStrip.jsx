/* variant="live"    → green SYSTEM LIVE strip (home)
   variant="preview" → yellow DESIGN PREVIEW strip (draft pages) */
export default function StatusStrip({ variant = "live" }) {
  if (variant === "preview") {
    return (
      <div className="strip">
        <div className="strip-l">
          <span className="preview">DESIGN PREVIEW</span>
          <span>Draft / example destination content • For review before publication</span>
        </div>
      </div>
    );
  }
  return (
    <div className="strip">
      <div className="strip-l">
        <span className="live"><i /> SYSTEM LIVE</span>
        <span>Unified Civic Portal v4.2 • Pasig Command Center Synchronized</span>
      </div>
      <div className="strip-r">
        <span className="y">UVVRP Coding Scheme Active Today (Friday: Ending in 9 &amp; 0)</span>
        <span className="b">Settlement Gateway Active →</span>
      </div>
    </div>
  );
}
