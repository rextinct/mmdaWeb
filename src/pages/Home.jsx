import StatusStrip from "../components/StatusStrip";
import ServiceTabs from "../components/ServiceTabs";
import TrafficSensors from "../components/TrafficSensors";
import SettlementHub from "../components/SettlementHub";
import FineSchedule from "../components/FineSchedule";
import ArchiveFaq from "../components/ArchiveFaq";

export default function Home() {
  return (
    <>
      <StatusStrip variant="preview" />
      <main className="wrap">
        <ServiceTabs />
        <TrafficSensors />
      </main>
      <SettlementHub />
      <FineSchedule />
      <ArchiveFaq />
    </>
  );
}
