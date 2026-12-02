import { FileText, Split, Truck, BookOpen } from "lucide-react";

/* ───────── Traffic fine & penalty schedule (design-preview sample data) ─────────
   amount / amountMax are numbers used by the payment summary; fine is the display string. */
export const FINES = [
  { code: "V-UVVRP-01", t: "Unified Number Coding Violation (UVVRP)", d: "Operating a restricted vehicle during morning or evening restricted windows without exemption.", fine: "₱500.00", amount: 500, pen: "₱500.00 / Seminar Referral" },
  { code: "V-OBST-02", t: "Obstruction of Public Thoroughfare", d: "Unattended vehicle or loading/unloading in non-designated roadway sectors causing impedance.", fine: "₱1,000.00", amount: 1000, pen: "₱2,000.00 + Towing Surcharge" },
  { code: "V-DTS-03", t: "Disregarding Traffic Signs (DTS)", d: "Beating red traffic light, prohibited turn (No U-Turn / No Left Turn), or disobeying road marshal.", fine: "₱1,000.00", amount: 1000, pen: "₱1,000.00 (Driver demerit points)" },
  { code: "V-YLN-04", alias: "V-YLB-04", t: "Yellow Lane & Bus Lane Infraction", d: "Unauthorized entry into designated EDSA Bus Carousel Lane or exclusive PUB lanes.", fine: "₱5,000.00", amount: 5000, pen: "₱10,000.00 + 1-month suspension", red: true },
  { code: "V-ILLPRK-05", t: "Illegal Parking (Attended / Unattended)", d: "Parking on designated Mabuhay Lanes, sidewalks, pedestrian lanes, or within fire hydrant perimeter.", fine: "₱1,000.00 - ₱2,000.00", amount: 1000, amountMax: 2000, pen: "Impounding + ₱200/day storage" },
  { code: "V-HELM-06", t: "Motorcycle Helmet Law (RA 10054)", d: "Failure of driver and/or backrider to wear standard DOT-certified motorcycle helmet.", fine: "₱1,500.00", amount: 1500, pen: "₱3,000.00 (2nd Offense)" },
  { code: "V-TRK-07", t: "Truck Ban Violation", d: "Operating freight trucks with gross capacity >4,500kg on non-designated roads during restricted periods.", fine: "₱2,000.00", amount: 2000, pen: "₱2,000.00 + LTO endorsement" },
];

export const WALLETS = ["GCash", "Maya", "Landbank BancNet", "UnionBank", "BPI & BDO Online"];

/* ───────── Forms & clearances ───────── */
export const FORMS = [
  { icon: FileText, title: "Excavation & Road Cut Permit", desc: "DPWH-MMDA Joint Form 2024 • PDF (2.4 MB)" },
  { icon: Split, title: "Special Traffic Clearance", desc: "Motorcades, Fun Runs, Film Shoots • PDF (1.1 MB)" },
  { icon: Truck, title: "Towing & Impounding Guidelines", desc: "Official Tumana Impound Retrieval • PDF (850 KB)" },
  { icon: BookOpen, title: "MMDA Citizen’s Charter (2024)", desc: "Standard service timelines & fees • PDF (4.8 MB)" },
];

/* ───────── FAQ ───────── */
export const FAQS = [
  {
    q: "How do I contest an unfair traffic ticket issued by an MMDA officer?",
    a: "Do not pay a ticket you are contesting. File your protest with the MMDA Traffic Adjudication Board (TAB) at the MMDA Head Office in Pasig within 7 days of the ticket, or lodge it online through the May Huli Ka e-Contest feature with your supporting documents (ticket or NCAP notice, OR/CR, valid ID, and any photo or video evidence). The adjudicating officer will review it and notify you of the decision by email or in person.",
  },
  {
    q: "What should I do if my vehicle has been towed by MMDA?",
    a: "Call Metrocall 136 to confirm which impounding area holds your vehicle. To claim it, bring the tow/ticket receipt, your driver’s license, the vehicle’s OR/CR, and a valid ID; settle the violation fine plus the applicable towing and storage charges, then present the official receipt to the impounding area for release. Storage charges accrue daily, so retrieve the vehicle as early as you can.",
  },
  {
    q: "Are hybrid and electric vehicles exempt from Metro Manila number coding?",
    a: "Under the Electric Vehicle Industry Development Act (RA 11697), electric vehicles are exempt from number coding for a limited period set by the law, and the Department of Energy has said the exemption also covers hybrid and plug-in hybrid models. Make sure your EV or hybrid classification appears in your LTO registration. If you are flagged by mistake, file a contest with your OR/CR and the citation can be dismissed.",
  },
  {
    q: "How long does an online Landbank Link.BizPortal payment take to reflect?",
    a: "Payments are posted by your bank or e-wallet and usually clear your citation within 24 hours; some channels post on the next banking day. Save the Electronic Official Receipt (eOR) as proof. If the ticket still shows as unpaid after the next banking day, keep your eOR and call 136 — do not pay the same ticket twice.",
  },
];

/* ───────── Check Violation: sample lookup (no real registry is queried) ───────── */
/* daysAgo is relative to today so sample dates never look stale; the pane formats issue/due dates. */
const mkTicket = (no, code, daysAgo, time, where, amount) => ({ no, code, daysAgo, time, where, amount });

export const SAMPLE_PLATES = [
  { plate: "ABC 1234", hint: "2 pending" },
  { plate: "NDF 883", hint: "no violations" },
  { plate: "N89 ABC", hint: "1 pending" },
];

const KNOWN = {
  ABC1234: [
    mkTicket("2611040418", "V-YLN-04", 3, "08:12 AM", "EDSA Bus Carousel – Guadalupe Southbound", 5000),
    mkTicket("2610290763", "V-DTS-03", 5, "05:47 PM", "C-5 Katipunan Ave. – Libis", 1000),
  ],
  NDF883: [],
  N89ABC: [mkTicket("2611100125", "V-ILLPRK-05", 2, "02:31 PM", "Shaw Blvd. – Mabuhay Lane, Mandaluyong", 1000)],
};

export function normalizePlate(raw) {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/* Plates: 3 letters + 3-4 digits (ABC 1234), or conduction/temporary style such as NDF 883 or N89 ABC. */
export function isValidPlate(norm) {
  return /^[A-Z0-9]{6,7}$/.test(norm) && /[A-Z]/.test(norm) && /\d/.test(norm);
}

export function lookupViolations(norm) {
  if (norm in KNOWN) return KNOWN[norm];
  // Deterministic sample result for any other plate so the demo is repeatable.
  const sum = [...norm].reduce((a, c) => a + c.charCodeAt(0), 0);
  if (sum % 4 === 0) {
    const f = FINES[sum % FINES.length];
    return [mkTicket(String(1000000000 + ((sum * 7919) % 9000000000)), f.code, 4, "09:05 AM", "EDSA – Ortigas Flyover Northbound", f.amount)];
  }
  return [];
}

/* ───────── Number coding (UVVRP) ───────── */
export const CODING_DIGITS = { 0: 4, 1: 0, 2: 0, 3: 1, 4: 1, 5: 2, 6: 2, 7: 3, 8: 3, 9: 4 }; // digit → dayIndex (0 = Mon)
export const CODING_WINDOWS = [
  { from: 7 * 60, to: 10 * 60 },
  { from: 17 * 60, to: 20 * 60 },
];

/* ───────── Pasig River Ferry (sample schedule) ───────── */
export const FERRY_STATIONS = [
  "Plaza Mexico", "Escolta", "Quinta", "PUP", "Sta. Ana", "Lambingan",
  "Valenzuela", "Hulo", "Guadalupe", "San Joaquin", "Kalawaan", "Pinagbuhatan",
];
export const FERRY_FIRST = 6 * 60 + 30; // 6:30 AM
export const FERRY_LAST = 17 * 60 + 30; // 5:30 PM
export const FERRY_INTERVAL = 30;
export const FERRY_MIN_PER_HOP = 6;
