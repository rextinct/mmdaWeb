import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Ship, Repeat } from "lucide-react";
import {
  FERRY_STATIONS, FERRY_FIRST, FERRY_LAST, FERRY_INTERVAL, FERRY_MIN_PER_HOP,
} from "../utils/servicesContent";
import { manilaNow, minutesToLabel } from "../utils/time";

/* "Pasig Ferry" tab – station-to-station departures. Sample timetable, not the live operator schedule. */
export default function FerryPane() {
  const [from, setFrom] = useState("Escolta");
  const [to, setTo] = useState("Guadalupe");
  const [now, setNow] = useState(() => manilaNow().minutes);
  const [all, setAll] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(manilaNow().minutes), 30000);
    return () => window.clearInterval(id);
  }, []);

  const trip = useMemo(() => {
    if (from === to) return null;
    const hops = Math.abs(FERRY_STATIONS.indexOf(from) - FERRY_STATIONS.indexOf(to));
    const times = [];
    for (let t = FERRY_FIRST; t <= FERRY_LAST; t += FERRY_INTERVAL) times.push(t);
    const upcoming = times.filter((t) => t >= now);
    return { hops, ride: hops * FERRY_MIN_PER_HOP, times, upcoming };
  }, [from, to, now]);

  const swap = () => { setFrom(to); setTo(from); };

  return (
    <div className="pane">
      <div className="pane-h">
        <div>
          <h2>Pasig River Ferry Service</h2>
          <p>Look up departures between stations along the Pasig River. Sample timetable for design review.</p>
        </div>
        <div className="link mono"><Ship size={12} /><span>SAMPLE TIMETABLE</span></div>
      </div>

      <div className="tool">
        <div className="route">
          <label className="mfield">
            <span>From</span>
            <select value={from} onChange={(e) => setFrom(e.target.value)}>
              {FERRY_STATIONS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <button type="button" className="swap" aria-label="Swap origin and destination" onClick={swap}><Repeat size={14} /></button>
          <label className="mfield">
            <span>To</span>
            <select value={to} onChange={(e) => setTo(e.target.value)}>
              {FERRY_STATIONS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div aria-live="polite">
        {!trip ? (
          <div className="result warn"><Ship size={16} /><div><b>Choose two different stations</b><p>Your origin and destination are the same.</p></div></div>
        ) : (
          <div className="result idle col">
            <div className="trip">
              <b>{from}</b> <ArrowRight size={13} /> <b>{to}</b>
              <span>{trip.hops} stop{trip.hops > 1 ? "s" : ""} · about {trip.ride} min ride</span>
            </div>
            {trip.upcoming.length ? (
              <>
                <p className="lbl">Next departures from {from}</p>
                <div className="times">
                  {trip.upcoming.slice(0, all ? undefined : 4).map((t, i) => (
                    <span key={t} className={i === 0 ? "next" : ""}>
                      {minutesToLabel(t)}
                      {i === 0 && <em>NEXT · {t - now <= 0 ? "now" : `in ${t - now} min`}</em>}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <p className="lbl">No more departures today. First ferry tomorrow at {minutesToLabel(FERRY_FIRST)}.</p>
            )}
            <button type="button" className="linkbtn" onClick={() => setAll(!all)}>
              {all ? "Show fewer departures" : `Show full day (${minutesToLabel(FERRY_FIRST)} – ${minutesToLabel(FERRY_LAST)}, every ${FERRY_INTERVAL} min)`}
            </button>
          </div>
        )}
      </div>

      <div className="pane-f">
        <span>Sample timetable and ride times – confirm at the station before traveling.</span>
        <span>Service may pause during high river levels.</span>
      </div>
    </div>
  );
}
