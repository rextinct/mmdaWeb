import { PhoneCall } from "lucide-react";
import TrafficChart from "./TrafficChart";
import CameraFeed from "./CameraFeed";

const CORRIDORS = [
  { name: "EDSA Bus Carousel:", status: "Unimpeded (99.2%)", tone: "g1" },
  { name: "C-5 Corridor:", status: "Moderate Slowdown", tone: "y1" },
  { name: "Roxas Boulevard:", status: "Clear Flow", tone: "g1" },
];

export default function TrafficSensors() {
  return (
    <aside className="side">
      <div className="sensors">
        <div className="s-top">
          <span className="t">METRO COMMAND SENSORS</span>
          <span className="b mono">LIVE FEEDS</span>
        </div>
        <h3>Metro Traffic Flow Index</h3>
        <p className="d">Throughput metrics from 1,420 arterial surveillance nodes.</p>

        <div className="chart">
          <div className="chart-h">
            <span>EDSA Avg Speed: <b>24.8 km/h</b></span>
            <span className="g">+3.2% vs yesterday</span>
          </div>
          <TrafficChart />
          <div className="chart-x">
            <span>06:00</span><span>08:00</span><span>10:00</span><span>12:00</span><b>NOW</b>
          </div>
        </div>

        <div className="rows">
          {CORRIDORS.map((c) => (
            <div className="row" key={c.name}>
              <span>{c.name}</span>
              <b className={c.tone}>{c.status}</b>
            </div>
          ))}
        </div>

        <button className="report"><PhoneCall size={13} /> Report Incident (Dial 136)</button>
      </div>

      <div className="cam">
        <CameraFeed />
        <div className="cam-f">
          <span>EDSA - Ortigas Flyover Node</span>
          <span className="lv"><i /> LIVE FEED</span>
        </div>
      </div>
    </aside>
  );
}
