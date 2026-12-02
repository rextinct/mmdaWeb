import { useState } from "react";
import { Banknote, ExternalLink, AlertCircle } from "lucide-react";
import PaymentModal from "./PaymentModal";
import { WALLETS } from "../utils/servicesContent";

const STEPS = [
  { t: "Locate Ticket Number", d: "Have your physical citation ticket (OVR/UOVR) or NCAP Citation Notice (10-digit tracking) on hand." },
  { t: "Select Merchant ‘MMDA’", d: <>In Link.BizPortal, search and select <b>"Metropolitan Manila Development Authority"</b>.</> },
  { t: "Choose GCash / Maya / Card", d: "Enter amount matching the legal violation schedule. Select your preferred digital payment source." },
  { t: "Save Electronic Official Receipt", d: "Download the eOR (Electronic Official Receipt). The citation clears within 24 hours." },
];

export default function SettlementHub() {
  const [open, setOpen] = useState(false);
  return (
    <section className="band" id="settlement">
      <div className="cw">
        <div className="tagrow"><span className="tag y">DIRECT SETTLEMENT GATEWAY</span></div>
        <h2 className="sh">Traffic Fine Settlement Hub</h2>
        <p className="sub" style={{ fontSize: 13, color: "#475569" }}>
          Pay traffic tickets issued through Unified Ordinance Violations (UOVR) or NCAP without physical queuing via authorized government electronic channels.
        </p>

        <div className="hub">
          <div>
            <div className="gw">
              <div className="gw-ic"><Banknote size={20} /></div>
              <div>
                <div className="k">AUTHORIZED AGENCY GATEWAY</div>
                <div className="n">Landbank Link.BizPortal</div>
              </div>
            </div>
            <p className="t">
              All transaction codes directly clear your citation in the MMDA Traffic Operations database and synchronize with the LTO LTMS driver portal within 24 hours.
            </p>
            <div className="wallets">
              <b>Supported Digital Wallets &amp; Banks:</b>
              <div className="chips">
                {WALLETS.map((w) => <span className="chip" key={w}>{w}</span>)}
              </div>
            </div>
            <button className="proceed" onClick={() => setOpen(true)}>Proceed to Landbank Link.BizPortal <ExternalLink size={14} /></button>
          </div>

          <div>
            <h3 className="steps-h">Step-by-Step Payment Instructions</h3>
            <div className="steps">
              {STEPS.map((s, i) => (
                <div className="step" key={s.t}>
                  <div className="h"><span className="num">{i + 1}</span>{s.t}</div>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
            <div className="note">
              <AlertCircle size={13} />
              <span>Contesting a ticket? Do not pay. File an appeal at the Traffic Adjudication Board (TAB), Pasig within 7 days.</span>
            </div>
          </div>
        </div>
      </div>
      <PaymentModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
