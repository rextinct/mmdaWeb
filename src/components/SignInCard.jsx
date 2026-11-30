import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
import Button from "./Button";

/* Static sign-in mock. Nothing is submitted or stored. */
export default function SignInCard({ title, tag, note, idLabel, idPlaceholder, pwLabel, pwPlaceholder, remember, forgot, submit, foot }) {
  const [show, setShow] = useState(false);
  return (
    <aside className="signin">
      <div className="si-h"><Lock size={16} /> {title}</div>
      <span className="tag y">{tag}</span>
      <p className="si-note">{note}</p>

      <form onSubmit={(e) => e.preventDefault()}>
        <label className="si-l" htmlFor="emp-id">{idLabel}</label>
        <input id="emp-id" className="si-in" placeholder={idPlaceholder} autoComplete="off" />

        <label className="si-l" htmlFor="emp-pw">{pwLabel}</label>
        <div className="si-pw">
          <input id="emp-pw" className="si-in" type={show ? "text" : "password"} placeholder={pwPlaceholder} autoComplete="off" />
          <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)}>
            {show ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
        </div>

        <div className="si-row">
          <label><input type="checkbox" /> {remember}</label>
          <a href="#" onClick={(e) => e.preventDefault()}>{forgot}</a>
        </div>
        <Button type="button" size="lg" block>{submit}</Button>
      </form>

      <p className="si-foot">{foot}</p>
    </aside>
  );
}
