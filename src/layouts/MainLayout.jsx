import TopBar from "../components/TopBar";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import StatusStrip from "../components/StatusStrip";
import EmergencyBar from "../components/EmergencyBar";
import Footer from "../components/Footer";

export default function MainLayout({ children }) {
  return (
    <div className="mm">
      <TopBar />
      <Header />
      <Navbar />
      <StatusStrip />
      {children}
      <EmergencyBar />
      <Footer />
    </div>
  );
}
