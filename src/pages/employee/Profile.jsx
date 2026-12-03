import { useState } from "react";
import usePageTitle from "../../hooks/usePageTitle";
import Button from "../../components/Button";
import { PtHead, Field } from "../../components/portal/PortalUI";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { formatDate } from "../../utils/portalDates";

export default function Profile() {
  usePageTitle("My Profile");
  const { user, updateProfile, changePassword } = useAuth();
  const toast = useToast();

  /* contact details */
  const [contact, setContact] = useState({ phone: user.phone, emergencyContact: user.emergencyContact });
  const saveContact = (e) => {
    e.preventDefault();
    updateProfile(contact);
    toast("Your contact details were updated.", { title: "Profile saved" });
  };

  /* password */
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwError, setPwError] = useState("");
  const savePassword = (e) => {
    e.preventDefault();
    if (pw.next.length < 8) return setPwError("New password must be at least 8 characters.");
    if (pw.next !== pw.confirm) return setPwError("New password and confirmation do not match.");
    const res = changePassword(pw.current, pw.next);
    if (!res.ok) return setPwError(res.error);
    setPwError("");
    setPw({ current: "", next: "", confirm: "" });
    toast("Use your new password the next time you sign in.", { title: "Password changed" });
  };

  const details = [
    ["Employee ID", user.id],
    ["Name", user.name],
    ["Position", user.position],
    ["Division", user.division],
    ["Agency email", user.email],
    ["Date hired", formatDate(user.dateHired)],
    ["Access level", user.role === "hr" ? "HR officer" : "Employee"],
  ];

  return (
    <>
      <PtHead title="My Profile" sub="Your official details are managed by HR. You can update your contact information and password." />

      <div className="pt-two">
        <section className="pt-card">
          <h3>Employee details</h3>
          <dl className="pt-kv">
            {details.map(([k, v]) => (<div className="pt-kvr" key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
        </section>

        <section className="pt-card">
          <h3>Contact information</h3>
          <form className="pt-form one" onSubmit={saveContact}>
            <Field label="Mobile number" htmlFor="pf-phone">
              <input id="pf-phone" className="pt-in" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
            </Field>
            <Field label="Emergency contact" htmlFor="pf-emg" hint="Name and number">
              <input id="pf-emg" className="pt-in" value={contact.emergencyContact} onChange={(e) => setContact({ ...contact, emergencyContact: e.target.value })} />
            </Field>
            <div className="pt-actions"><Button type="submit">Save changes</Button></div>
          </form>
        </section>
      </div>

      <section className="pt-card">
        <h3>Change password</h3>
        <form className="pt-form three" onSubmit={savePassword} noValidate>
          <Field label="Current password" htmlFor="pw-cur">
            <input id="pw-cur" type="password" autoComplete="current-password" className="pt-in" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} />
          </Field>
          <Field label="New password" htmlFor="pw-new" hint="At least 8 characters">
            <input id="pw-new" type="password" autoComplete="new-password" className="pt-in" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} />
          </Field>
          <Field label="Confirm new password" htmlFor="pw-con">
            <input id="pw-con" type="password" autoComplete="new-password" className="pt-in" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} />
          </Field>
          {pwError && <p className="pt-err full">{pwError}</p>}
          <div className="full pt-actions"><Button type="submit">Update password</Button></div>
        </form>
      </section>
    </>
  );
}
