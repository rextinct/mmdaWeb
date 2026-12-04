import { useState } from "react";
import { CalendarX } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";
import Button from "../../components/Button";
import { PtHead, Badge, Empty, Field, LEAVE_TONE } from "../../components/portal/PortalUI";
import { useAuth } from "../../context/AuthContext";
import { usePortalData } from "../../context/PortalDataContext";
import { LEAVE_TYPES, STAFF } from "../../utils/employeePortalData";
import { countBusinessDays, formatDate, todayISO } from "../../utils/portalDates";

const EMPTY = { type: "Vacation", from: "", to: "", reason: "" };

export default function Leave() {
  usePageTitle("Leave");
  const { user } = useAuth();
  const { balances, myLeave, leave, submitLeave, cancelLeave, decideLeave, pendingApprovals } = usePortalData();
  const [tab, setTab] = useState("mine");
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");

  const isHr = user.role === "hr";
  const days = countBusinessDays(form.from, form.to);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const res = submitLeave(form);
    if (!res.ok) return setError(res.error);
    setError("");
    setForm(EMPTY);
  };

  /* HR view: everyone else's requests, pending first. */
  const approvals = leave
    .filter((r) => r.userId !== user.id)
    .sort((a, b) => Number(b.status === "pending") - Number(a.status === "pending") || b.filedOn.localeCompare(a.filedOn));
  const who = (id) => STAFF.find((s) => s.id === id)?.name ?? id;

  return (
    <>
      <PtHead title="Leave" sub="Check your credits, file a request, and track its status. Weekends are not counted." />

      {isHr && (
        <div className="pt-tabs" role="tablist">
          <button role="tab" aria-selected={tab === "mine"} className={`pt-tab${tab === "mine" ? " on" : ""}`} onClick={() => setTab("mine")}>My leave</button>
          <button role="tab" aria-selected={tab === "approvals"} className={`pt-tab${tab === "approvals" ? " on" : ""}`} onClick={() => setTab("approvals")}>
            For approval{pendingApprovals.length > 0 && ` (${pendingApprovals.length})`}
          </button>
        </div>
      )}

      {tab === "mine" && (
        <>
          <div className="pt-stats three">
            {balances.map((b) => (
              <div className="pt-stat" key={b.type}>
                <span>{b.type} leave</span>
                <b>{b.remaining} <small>of {b.total} days left</small></b>
                <span>{b.used} used - {b.pending} pending</span>
              </div>
            ))}
          </div>

          <section className="pt-card">
            <h3>New leave request</h3>
            <form className="pt-form" onSubmit={onSubmit} noValidate>
              <Field label="Leave type" htmlFor="lv-type">
                <select id="lv-type" className="pt-in" value={form.type} onChange={set("type")}>
                  {LEAVE_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Working days" htmlFor="lv-days" hint="Calculated from your dates">
                <input id="lv-days" className="pt-in" value={days || "-"} readOnly />
              </Field>
              <Field label="Start date" htmlFor="lv-from">
                <input id="lv-from" type="date" className="pt-in" min={todayISO()} value={form.from} onChange={set("from")} />
              </Field>
              <Field label="End date" htmlFor="lv-to">
                <input id="lv-to" type="date" className="pt-in" min={form.from || todayISO()} value={form.to} onChange={set("to")} />
              </Field>
              <Field label="Reason" htmlFor="lv-reason" full error={error}>
                <textarea id="lv-reason" className={`pt-in${error ? " bad" : ""}`} value={form.reason} onChange={set("reason")} placeholder="Briefly explain the reason for your leave" />
              </Field>
              <div className="full pt-actions"><Button type="submit" size="lg">Submit request</Button></div>
            </form>
          </section>

          <section className="pt-card">
            <h3>My requests</h3>
            {myLeave.length === 0 ? (
              <Empty icon={CalendarX} title="No leave requests yet" text="Requests you file will appear here." />
            ) : (
              <div className="pt-tw">
                <table className="pt-tbl">
                  <thead><tr><th>REF</th><th>TYPE</th><th>DATES</th><th>DAYS</th><th>STATUS</th><th /></tr></thead>
                  <tbody>
                    {myLeave.map((r) => (
                      <tr key={r.id}>
                        <td className="mono">{r.id}</td>
                        <td>{r.type}</td>
                        <td>{formatDate(r.from)} - {formatDate(r.to)}</td>
                        <td>{r.days}</td>
                        <td>
                          <Badge tone={LEAVE_TONE[r.status]}>{r.status}</Badge>
                          {r.decidedBy && <div className="pt-hint">by {r.decidedBy}</div>}
                        </td>
                        <td>{r.status === "pending" && <button className="pt-link bad" onClick={() => cancelLeave(r.id)}>Cancel</button>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      {tab === "approvals" && isHr && (
        <section className="pt-card">
          <h3>Requests from other employees</h3>
          {approvals.length === 0 ? (
            <Empty icon={CalendarX} title="Nothing to review" text="New requests from staff will show up here." />
          ) : (
            <div className="pt-tw">
              <table className="pt-tbl">
                <thead><tr><th>EMPLOYEE</th><th>TYPE</th><th>DATES</th><th>DAYS</th><th>REASON</th><th>STATUS</th><th /></tr></thead>
                <tbody>
                  {approvals.map((r) => (
                    <tr key={r.id}>
                      <td><b>{who(r.userId)}</b><div className="pt-hint mono">{r.id}</div></td>
                      <td>{r.type}</td>
                      <td>{formatDate(r.from)} - {formatDate(r.to)}</td>
                      <td>{r.days}</td>
                      <td>{r.reason}</td>
                      <td><Badge tone={LEAVE_TONE[r.status]}>{r.status}</Badge></td>
                      <td className="pt-btns">
                        {r.status === "pending" && (
                          <>
                            <button className="pt-link" onClick={() => decideLeave(r.id, "approved")}>Approve</button>
                            <button className="pt-link bad" onClick={() => decideLeave(r.id, "rejected")}>Reject</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </>
  );
}
