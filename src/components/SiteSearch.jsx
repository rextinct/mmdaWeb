import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { SEARCH_INDEX } from "../utils/searchIndex";

export default function SiteSearch() {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const container = useRef(null);

  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return SEARCH_INDEX.filter((entry) => {
      const content = `${entry.title} ${entry.page} ${entry.keywords}`.toLowerCase();
      return terms.every((term) => content.includes(term));
    }).slice(0, 6);
  }, [query]);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (container.current && !container.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [location.hash, location.pathname]);

  const go = (entry) => {
    navigate(entry.to);
    setQuery("");
    setOpen(false);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown" && results.length) {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === "ArrowUp" && results.length) {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      go(results[activeIndex]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="srch-wrap" ref={container}>
      <label className="srch">
        <Search size={14} />
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActiveIndex(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search traffic advisory, tickets..."
          aria-label="Search traffic advisory, tickets..."
          aria-expanded={open && Boolean(query.trim())}
          aria-controls="header-search-results"
          role="combobox"
          aria-autocomplete="list"
        />
      </label>
      {open && query.trim() && (
        <ul className="srch-menu" id="header-search-results" role="listbox">
          {results.length ? results.map((entry, index) => (
            <li key={`${entry.to}${entry.title}`} role="option" aria-selected={index === activeIndex}>
              <button
                className={index === activeIndex ? "on" : ""}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => go(entry)}
              >
                <b>{entry.title}</b><span>{entry.page}</span>
              </button>
            </li>
          )) : <li className="none">No matching results</li>}
        </ul>
      )}
    </div>
  );
}
