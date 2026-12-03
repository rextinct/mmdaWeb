import { useState } from "react";
import { LifeBuoy } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";
import Button from "../../components/Button";
import { PtHead, Badge, Empty, Field, TICKET_TONE } from "../../components/portal/PortalUI";
import { usePortalData } from "../../context/PortalDataContext";
import { TICKET_CATEGORIES, TICKET_PRIORITIES } from "../../utils/employeePortalData";
import { formatDate } from "../../utils/portalDates";

const EMPTY = { category: TICKET_CATEGORIES[0], priority: "Normal", subject: "", description: "" };

export default function Support() {
  usePageTitle("IT Support");
  const { myTickets, submitTicket, closeTicket } = usePortalData();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    const res = submitTicket(form);
    if (!res.ok) return setError(res.error);
    setError("");
    setForm(EMPTY);
  };

  return (
    <>
      <PtHead title="IT Support" sub="Report a problem with your account, computer, email, or network. Tickets here are samples." />

      <section className="pt-card">
        <h3>New ticket</h3>
        <form className="pt-form" onSubmit={onSubmit} noValidate>
          <Field label="Category" htmlFor="tk-cat">
            <select id="tk-cat" className="pt-in" value={form.category} onChange={set("category")}>
              {TICKET_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Priority" htmlFor="tk-pri">
            <select id="tk-pri" className="pt-in" value={form.priority} onChange={set("priority")}>
              {TICKET_PRIORITIES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </Field>
          <Field label="Subject" htmlFor="tk-sub" full>
            <input id="tk-sub" className="pt-in" value={form.subject} onChange={set("subject")} placeholder="Short summary of the problem" />
          </Field>
          <Field label="Details" htmlFor="tk-desc" full error={error}>
            <textarea id="tk-desc" className={`pt-in${error ? " bad" : ""}`} value={form.description} onChange={set("description")} placeholder="What happened? What did you already try?" />
          </Field>
          <div className="full pt-actions"><Button type="submit" size="lg">Submit ticket</Button></div>
        </form>
      </section>

      <section className="pt-card">
        <h3>My tickets</h3>
        {myTickets.length === 0 ? (
          <Empty icon={LifeBuoy} title="No tickets yet" text="Tickets you submit will appear here." />
        ) : (
          <div className="pt-tw">
            <table className="pt-tbl">
              <thead><tr><th>REF</th><th>SUBJECT</th><th>CATEGORY</th><th>PRIORITY</th><th>OPENED</th><th>STATUS</th><th /></tr></thead>
              <tbody>
                {myTickets.map((t) => (
                  <tr key={t.id}>
                    <td className="mono">{t.id}</td>
                    <td><b>{t.subject}</b><div className="pt-hint">{t.description}</div></td>
                    <td>{t.category}</td>
                    <td>{t.priority}</td>
                    <td>{formatDate(t.createdOn)}</td>
                    <td><Badge tone={TICKET_TONE[t.status]}>{t.status}</Badge></td>
                    <td>{t.status !== "Closed" && <button className="pt-link" onClick={() => closeTicket(t.id)}>Mark resolved</button>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
