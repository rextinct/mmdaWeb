import { useEffect, useState } from "react";
import { PhoneCall, CheckCircle2 } from "lucide-react";
import Modal from "./Modal";
import useDial136 from "../hooks/useDial136";
import { useToast } from "../context/ToastContext";

const TYPES = ["Road accident", "Flooding / stalled vehicle", "Obstruction / illegal parking", "Broken traffic signal", "Road hazard / debris", "Other concern"];

/* Quick incident report. Sample flow: nothing is transmitted; real emergencies must go through 136. */
export default function IncidentModal({ open, onClose }) {
  const dial = useDial136();
  const toast = useToast();
  const [form, setForm] = useState({ type: TYPES[0], where: "", details: "" });
  const [touched, setTouched] = useState(false);
  const [ref, setRef] = useState(null);

  useEffect(() => {
    if (open) {
      setForm({ type: TYPES[0], where: "", details: "" });
      setTouched(false);
      setRef(null);
    }
  }, [open]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const whereOk = form.where.trim().length >= 3;

  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!whereOk) return;
    const id = `INC-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 90000) + 10000)}`;
    setRef(id);
    toast(`Sample report ${id} logged. For emergencies, call 136.`, { title: "Report received (design preview)" });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      icon={PhoneCall}
      title="Report an Incident"
      subtitle="Tell the Metrocall dispatchers what is happening on the road."
      footer={
        ref ? (
          <button className="mbtn primary" type="button" onClick={onClose}>Done</button>
        ) : (
          <>
            <button className="mbtn ghost" type="button" onClick={onClose}>Cancel</button>
            <button className="mbtn danger" type="submit" form="incident-form">Submit report</button>
          </>
        )
      }
    >
      {ref ? (
        <div className="result ok">
          <CheckCircle2 size={18} />
          <div>
            <b>Report logged: <span className="mono">{ref}</span></b>
            <p>This is a design preview, so nothing was sent to dispatchers. If someone is hurt or the road is blocked right now, call Metrocall 136 immediately.</p>
          </div>
        </div>
      ) : (
        <form id="incident-form" onSubmit={submit} noValidate>
          <div className="mwarn">
            <b>Life-threatening or ongoing emergency?</b>
            <button type="button" className="mbtn danger sm" onClick={dial}><PhoneCall size={12} /> Call 136</button>
          </div>
          <label className="mfield">
            <span>Incident type</span>
            <select value={form.type} onChange={set("type")}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <label className="mfield">
            <span>Location <em>(road, direction, landmark)</em></span>
            <input value={form.where} onChange={set("where")} placeholder="e.g. EDSA Northbound near Ortigas flyover" aria-invalid={touched && !whereOk} autoFocus />
            {touched && !whereOk && <small className="err">Add where the incident is so dispatchers can find it.</small>}
          </label>
          <label className="mfield">
            <span>Details <em>(optional)</em></span>
            <textarea rows={3} value={form.details} onChange={set("details")} placeholder="What do you see? Number of vehicles, lanes blocked…" />
          </label>
        </form>
      )}
    </Modal>
  );
}
