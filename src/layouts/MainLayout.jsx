import { Outlet } from "react-router-dom";
import TopBar from "../components/TopBar";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import EmergencyBar from "../components/EmergencyBar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";

/* Shared shell: every page renders inside <Outlet /> */
export default function MainLayout() {
  return (
    <div className="mm">
      <ScrollToTop />
      <TopBar />
      <Header />
      <Navbar />
      <Outlet />
      <EmergencyBar />
      <Footer />
    </div>
  );
}
