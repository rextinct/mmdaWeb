import { useState } from "react";
import { Search, Lock, ShieldCheck, Car, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import PaymentModal from "./PaymentModal";
import {
  FINES, SAMPLE_PLATES, normalizePlate, isValidPlate, lookupViolations,
} from "../utils/servicesContent";
import { peso } from "../utils/time";

const DAY_MS = 86400000;
const fmtDate = (ms) =>
  new Date(ms).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "Asia/Manila" });

/* "Check Violation" tab – mock NCAP lookup. Sample plates: ABC 1234 (2 pending), NDF 883 (clear), N89 ABC (1 pending). */
export default function ViolationPane() {
  const [plate, setPlate] = useState("");
  const [state, setState] = useState({ status: "idle" }); // idle | error | loading | done
  const [paying, setPaying] = useState(null);

  const run = (raw) => {
    const norm = normalizePlate(raw);
    if (!isValidPlate(norm)) {
      setState({ status: "error" });
      return;
    }
    setState({ status: "loading" });
    window.setTimeout(() => setState({ status: "done", plate: raw.toUpperCase().trim(), tickets: lookupViolations(norm), at: Date.now() }), 700);
  };

  const submit = (e) => {
    e.preventDefault();
    run(plate);
  };

  const pick = (p) => {
    setPlate(p);
    run(p);
  };

  const tickets = state.status === "done" ? state.tickets : [];
  const total = tickets.reduce((n, t) => n + t.amount, 0);

  return (
    <div className="pane">
      <div className="pane-h">
        <div>
          <h2>No Contact Apprehension (NCAP) Verification</h2>
          <p>Query the unified Metropolitan Camera Registry using your official vehicle plate or conduction sticker.</p>
        </div>
        <div className="link mono">
          <ShieldCheck size={12} />
          <span>LTO-MMDA LINK ACTIVE</span>
        </div>
      </div>

      <form className="plate" onSubmit={submit} noValidate>
        <label className={`field${state.status === "error" ? " bad" : ""}`}>
          <Car size={15} />
          <input
            value={plate}
            onChange={(e) => {
              setPlate(e.target.value);
              if (state.status !== "loading") setState({ status: "idle" });
            }}
            placeholder="ENTER PLATE (E.G. ABC 1234 OR NDF 883)"
            aria-label="Vehicle plate or conduction sticker number"
            aria-invalid={state.status === "error"}
            maxLength={10}
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <button className="go" type="submit" disabled={state.status === "loading"}>
          {state.status === "loading" ? <Loader2 size={15} className="spin" /> : <Search size={15} />}
          {state.status === "loading" ? "Checking…" : "Check Violation"}
        </button>
      </form>

      <div className="samples">
        <span>Try a sample:</span>
        {SAMPLE_PLATES.map((s) => (
          <button type="button" key={s.plate} onClick={() => pick(s.plate)}>
            {s.plate} <em>· {s.hint}</em>
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {state.status === "error" && (
          <div className="result warn">
            <AlertTriangle size={16} />
            <div>
              <b>Check the plate format</b>
              <p>Enter 6–7 letters and numbers, for example ABC 1234, N89 ABC, or the conduction sticker number NDF 883.</p>
            </div>
          </div>
        )}

        {state.status === "done" && tickets.length === 0 && (
          <div className="result ok">
            <CheckCircle2 size={18} />
            <div>
              <b>No pending NCAP violations found</b>
              <p><span className="mono">{state.plate}</span> has no unsettled apprehensions in the Metropolitan Camera Registry as of {new Date(state.at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" })} PHT.</p>
            </div>
          </div>
        )}

        {state.status === "done" && tickets.length > 0 && (
          <div className="result bad">
            <div className="result-h">
              <AlertTriangle size={18} />
              <div>
                <b>{tickets.length} pending NCAP violation{tickets.length > 1 ? "s" : ""} for <span className="mono">{state.plate}</span></b>
                <p>Total outstanding: <strong>{peso(total)}</strong>. Settle within 7 days of issuance to avoid additional penalties.</p>
              </div>
            </div>
            <ul className="tix">
              {tickets.map((t) => {
                const f = FINES.find((x) => x.code === t.code);
                const issued = Date.now() - t.daysAgo * DAY_MS;
                return (
                  <li key={t.no}>
                    <div className="tix-m">
                      <b>{f?.t ?? t.code}</b>
                      <span className="mono">{t.code} • Ticket {t.no}</span>
                      <span>{fmtDate(issued)} • {t.time} • {t.where}</span>
                      <span className="due">Unpaid • settle by {fmtDate(issued + 7 * DAY_MS)}</span>
                    </div>
                    <div className="tix-a">
                      <strong className="mono">{peso(t.amount)}</strong>
                      <button type="button" onClick={() => setPaying({ t, f })}>Pay this ticket</button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      <div className="pane-f">
        <span className="ok"><Lock size={12} /> <span style={{ color: "#64748b" }}>Data Privacy Act of 2012 (RA 10173) Certified</span></span>
        <span>Inquiries synchronize with officer handheld terminals every 15 minutes</span>
      </div>

      <PaymentModal
        open={!!paying}
        onClose={() => setPaying(null)}
        defaultTicket={paying?.t.no ?? ""}
        payment={
          paying && {
            code: paying.t.code,
            title: paying.f?.t ?? paying.t.code,
            amount: paying.t.amount,
          }
        }
      />
    </div>
  );
}
