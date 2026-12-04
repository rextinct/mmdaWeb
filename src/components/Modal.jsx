import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

/* Accessible dialog: Esc / backdrop click closes, focus is moved inside and restored, page scroll is locked.
   Rendered through a portal into <body>, so the `.mm` wrapper is re-applied for scoped styles. */
export default function Modal({ open, onClose, title, subtitle, icon: Icon, footer, wide = false, xl = false, children }) {
  const panel = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const nodes = panel.current.querySelectorAll(
          'button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="mm mm-portal">
      <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
        <div
          className={`modal${wide ? " wide" : ""}${xl ? " xl" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          ref={panel}
        >
          <div className="modal-h">
            {Icon && <div className="modal-ic"><Icon size={18} /></div>}
            <div className="modal-ht">
              <h2 id={titleId}>{title}</h2>
              {subtitle && <p>{subtitle}</p>}
            </div>
            <button className="modal-x" aria-label="Close dialog" onClick={onClose}><X size={16} /></button>
          </div>
          <div className="modal-b">{children}</div>
          {footer && <div className="modal-f">{footer}</div>}
        </div>
      </div>
    </div>,
    document.body
  );
}
