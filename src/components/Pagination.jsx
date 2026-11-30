/* Static pager: summary text on the left, Previous / 1 / Next on the right. */
export default function Pagination({ summary }) {
  return (
    <div className="pager">
      <span>{summary}</span>
      <div>
        <button className="pbtn">Previous</button>
        <button className="pbtn on">1</button>
        <button className="pbtn">Next</button>
      </div>
    </div>
  );
}
