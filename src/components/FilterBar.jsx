import { Search, X } from "lucide-react";
import Button from "./Button";

/* Search row: text input + select + yellow button.
   Controlled: pass query / onQuery, category / onCategory. Enter or the button calls onSubmit.
   `showClear` adds an X inside the row that calls onClear. */
export default function FilterBar({
  placeholder, options, buttonLabel,
  query, onQuery, category, onCategory, onSubmit, onClear, showClear = false,
}) {
  const submit = (e) => {
    e.preventDefault();
    onSubmit?.();
  };
  return (
    <form className="fbar" role="search" onSubmit={submit}>
      <input
        className="fbar-in"
        type="search"
        placeholder={placeholder}
        aria-label={placeholder}
        value={query}
        onChange={(e) => onQuery?.(e.target.value)}
      />
      <select
        className="fbar-sel"
        aria-label="Role category"
        value={category}
        onChange={(e) => onCategory?.(e.target.value)}
      >
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      {showClear && (
        <button type="button" className="fbar-clr" aria-label="Clear search and filter" onClick={onClear}>
          <X size={13} />
        </button>
      )}
      <Button type="submit" icon={Search} size="lg">{buttonLabel}</Button>
    </form>
  );
}
