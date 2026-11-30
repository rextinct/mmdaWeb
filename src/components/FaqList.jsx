import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

/* Accordion. Items: { q, a? }. Items without an answer simply don't expand. */
export default function FaqList({ items, defaultOpen = null }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <>
      {items.map((it, i) => {
        const isOpen = open === i && it.a;
        const Chevron = isOpen ? ChevronUp : ChevronDown;
        return (
          <div className="faqi" key={it.q}>
            <button className="faq-q" aria-expanded={!!isOpen} onClick={() => setOpen(isOpen ? null : i)}>
              <span>{it.q}</span>
              <Chevron size={15} />
            </button>
            {isOpen && <p className="faq-a">{it.a}</p>}
          </div>
        );
      })}
    </>
  );
}
