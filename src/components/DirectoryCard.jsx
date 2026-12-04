import FallbackImg from "./FallbackImg";

const initials = (name) => {
  const words = name.replace(/[“”"]/g, "").split(/\s+/).filter((x) => /^[A-Za-zÀ-ÿ]/.test(x));
  if (!words.length) return "?";
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
};

/* Turns an email, web address or domain into a link; everything else stays plain text. */
function Line({ text }) {
  if (text.includes("@")) return <a href={`mailto:${text}`}>{text}</a>;
  if (/^https?:\/\//.test(text)) return <a href={text} target="_blank" rel="noopener noreferrer">{text.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>;
  if (/^[a-z0-9.-]+\.gov\.ph$/i.test(text)) return <a href={`https://${text}`} target="_blank" rel="noopener noreferrer">{text}</a>;
  return <>{text}</>;
}

/* One person or agency: photo (cover for people, contain for logos), name, role, area, contact lines. */
export default function DirectoryCard({ item, folder, fit }) {
  const name = item.name || "Name to be added";
  return (
    <article className="dcard">
      <div className={`dcard-img ${fit}`}>
        <FallbackImg key={item.file} src={`${folder}/${item.file}`} alt={name}>
          <span className="dcard-ph" aria-hidden="true">{initials(item.name || "")}</span>
        </FallbackImg>
      </div>
      <div className="dcard-b">
        <b className={item.name ? undefined : "tbd"}>{name}</b>
        {item.role && <span className="dcard-role">{item.role}</span>}
        {item.area && <span className="dcard-area">{item.area}</span>}
        {item.contact?.length > 0 && (
          <div className="dcard-c">
            {item.contact.map((c) => <span key={c}><Line text={c} /></span>)}
          </div>
        )}
      </div>
    </article>
  );
}
