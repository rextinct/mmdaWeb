import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Lock, Eye, EyeOff } from "lucide-react";
import Button from "./Button";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { DEMO_ACCOUNTS } from "../utils/employeePortalData";

/* Working sign-in form (prototype). Replaces the old static SignInCard on /employee. */
export default function LoginCard({ title, tag, note, idLabel, idPlaceholder, pwLabel, pwPlaceholder, remember, forgot, submit, foot }) {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const [keep, setKeep] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const res = login(account, password, keep);
    if (!res.ok) return setError(res.error);
    setError("");
    toast("Welcome back!", { title: "Signed in" });
    navigate(location.state?.from || "/employee/portal", { replace: true });
  };

  return (
    <aside className="signin">
      <div className="si-h"><Lock size={16} /> {title}</div>
      <span className="tag y">{tag}</span>
      <p className="si-note">{note}</p>

      <form onSubmit={onSubmit} noValidate>
        <label className="si-l" htmlFor="emp-id">{idLabel}</label>
        <input id="emp-id" className="si-in" placeholder={idPlaceholder} autoComplete="username"
          value={account} onChange={(e) => setAccount(e.target.value)} />

        <label className="si-l" htmlFor="emp-pw">{pwLabel}</label>
        <div className="si-pw">
          <input id="emp-pw" className="si-in" type={show ? "text" : "password"} placeholder={pwPlaceholder}
            autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)}>
            {show ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
        </div>

        {error && <p className="si-err" role="alert">{error}</p>}

        <div className="si-row">
          <label><input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} /> {remember}</label>
          <a href="#" onClick={(e) => { e.preventDefault(); toast("Password reset is not available in this prototype. Contact the HR / IT office.", { tone: "info" }); }}>{forgot}</a>
        </div>
        <Button type="submit" size="lg" block>{submit}</Button>
      </form>

      <div className="si-demo">
        <b>Demo accounts (click to fill)</b>
        {DEMO_ACCOUNTS.map((a) => (
          <button key={a.id} type="button" onClick={() => { setAccount(a.id); setPassword(a.password); setError(""); }}>
            <span className="mono">{a.id}</span> - {a.label}
          </button>
        ))}
      </div>

      <p className="si-foot">{foot}</p>
    </aside>
  );
}
