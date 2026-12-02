import { useEffect, useState } from "react";
import { ExternalLink, Banknote, ShieldCheck, ArrowLeft } from "lucide-react";
import Modal from "./Modal";
import { useToast } from "../context/ToastContext";
import { WALLETS } from "../utils/servicesContent";
import { peso } from "../utils/time";

/* One modal for both entry points:
   - `payment` set  → step 1 = payment summary (violation, amount, ticket number, channel), step 2 = redirect preview
   - `payment` null → straight to the redirect preview (the "Proceed to Landbank Link.BizPortal" button)
   Nothing is charged and no external site is opened: this is a design-preview flow. */
export default function PaymentModal({ open, onClose, payment = null, defaultTicket = "" }) {
  const toast = useToast();
  const [step, setStep] = useState("summary");
  const [ticket, setTicket] = useState("");
  const [channel, setChannel] = useState(WALLETS[0]);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (open) {
      setStep(payment ? "summary" : "redirect");
      setTicket(defaultTicket);
      setChannel(WALLETS[0]);
      setTouched(false);
    }
  }, [open, payment, defaultTicket]);

  const ticketOk = /^\d{10}$/.test(ticket);
  const range = payment?.amountMax ? `${peso(payment.amount)} – ${peso(payment.amountMax)}` : payment ? peso(payment.amount) : "";

  const next = (e) => {
    e.preventDefault();
    setTouched(true);
    if (ticketOk) setStep("redirect");
  };

  const finish = () => {
    onClose();
    toast(
      payment
        ? `Redirect to Landbank Link.BizPortal simulated for ticket ${ticket} via ${channel}. No payment was made.`
        : "Redirect to Landbank Link.BizPortal simulated. No payment was made.",
      { title: "Design preview", tone: "info" }
    );
  };

  if (step === "summary" && payment) {
    return (
      <Modal
        open={open}
        onClose={onClose}
        icon={Banknote}
        title="Payment Summary"
        subtitle="Review the violation, then continue to the authorized gateway."
        footer={
          <>
            <button className="mbtn ghost" type="button" onClick={onClose}>Cancel</button>
            <button className="mbtn primary" type="submit" form="pay-form">Continue to Landbank Link.BizPortal <ExternalLink size={13} /></button>
          </>
        }
      >
        <form id="pay-form" onSubmit={next} noValidate>
          <dl className="sumlist">
            <div><dt>Violation code</dt><dd className="mono">{payment.code}</dd></div>
            <div><dt>Violation</dt><dd>{payment.title}</dd></div>
            <div><dt>Fine (1st offense)</dt><dd className="mono strong">{range}</dd></div>
            <div><dt>Channel fee</dt><dd>Set by your bank / e-wallet; shown before you confirm</dd></div>
          </dl>

          <label className="mfield">
            <span>Ticket / NCAP notice number <em>(10 digits)</em></span>
            <input
              inputMode="numeric"
              maxLength={10}
              className="mono"
              placeholder="e.g. 2611040418"
              value={ticket}
              aria-invalid={touched && !ticketOk}
              onChange={(e) => setTicket(e.target.value.replace(/\D/g, ""))}
              autoFocus
            />
            {touched && !ticketOk && <small className="err">Enter the 10-digit tracking number printed on your ticket or notice.</small>}
          </label>

          <fieldset className="mfield">
            <legend>Pay using</legend>
            <div className="chips pick">
              {WALLETS.map((w) => (
                <button type="button" key={w} className={`chip${channel === w ? " on" : ""}`} aria-pressed={channel === w} onClick={() => setChannel(w)}>
                  {w}
                </button>
              ))}
            </div>
          </fieldset>
        </form>
      </Modal>
    );
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      icon={ShieldCheck}
      title="You are leaving mmda.gov.ph"
      subtitle="Redirect preview for Landbank Link.BizPortal"
      footer={
        <>
          {payment ? (
            <button className="mbtn ghost" type="button" onClick={() => setStep("summary")}><ArrowLeft size={13} /> Back</button>
          ) : (
            <button className="mbtn ghost" type="button" onClick={onClose}>Cancel</button>
          )}
          <button className="mbtn primary" type="button" onClick={finish}>Continue to portal <ExternalLink size={13} /></button>
        </>
      }
    >
      <p className="mtext">
        Link.BizPortal is the authorized government payment gateway of the Land Bank of the Philippines. You will complete your payment there, not on this website.
      </p>
      <ol className="mlist">
        <li>Select merchant <b>“Metropolitan Manila Development Authority”</b>.</li>
        <li>Enter {payment ? <>ticket number <b className="mono">{ticket}</b></> : "your 10-digit ticket number"} and the amount on your ticket.</li>
        <li>Pay with {payment ? <b>{channel}</b> : "GCash, Maya, Landbank BancNet, UnionBank, or BPI & BDO Online"}, then save your Electronic Official Receipt (eOR).</li>
      </ol>
      <p className="mnote">Design preview: choosing “Continue” only simulates the redirect. No payment is made and no external site is opened.</p>
    </Modal>
  );
}
