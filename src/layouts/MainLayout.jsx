import { useState } from "react";
import { Outlet } from "react-router-dom";
import TopBar from "../components/TopBar";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import EmergencyBar from "../components/EmergencyBar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import { ToastProvider } from "../context/ToastContext";

/* Shared shell: every page renders inside <Outlet />.
   `fontScale` is driven by the A- / A / A+ buttons in the top bar and applied to the whole portal. */
export default function MainLayout() {
  const [fontScale, setFontScale] = useState(1);
  const [lang, setLang] = useState("EN");

  return (
    <ToastProvider>
      <div className="mm" style={fontScale === 1 ? undefined : { zoom: fontScale }}>
        <ScrollToTop />
        <TopBar fontScale={fontScale} onFontScale={setFontScale} lang={lang} onLang={setLang} />
        <Header />
        <Navbar />
        <Outlet />
        <EmergencyBar />
        <Footer />
      </div>
    </ToastProvider>
  );
}
