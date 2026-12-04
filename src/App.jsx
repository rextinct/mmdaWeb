import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Careers from "./pages/Careers";
import News from "./pages/News";
import Employee from "./pages/Employee";
import { AuthProvider } from "./context/AuthContext";
import RequireAuth from "./components/RequireAuth";
import PortalLayout from "./pages/employee/PortalLayout";
import Dashboard from "./pages/employee/Dashboard";
import Announcements from "./pages/employee/Announcements";
import Documents from "./pages/employee/Documents";
import Leave from "./pages/employee/Leave";
import Directory from "./pages/employee/Directory";
import Support from "./pages/employee/Support";
import Profile from "./pages/employee/Profile";
import NewsArticle from "./pages/NewsArticle";
import NewsArchive from "./pages/NewsArchive";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="careers" element={<Careers />} />
          <Route path="news" element={<News />} />
          <Route path="news/archive" element={<NewsArchive />} />
          <Route path="news/:slug" element={<NewsArticle />} />     
          <Route path="employee" element={<Employee />} />

          {/* Signed-in employee area: everything under /employee/portal requires login */}
          <Route path="employee/portal" element={<RequireAuth><PortalLayout /></RequireAuth>}>
            <Route index element={<Dashboard />} />
            <Route path="announcements" element={<Announcements />} />
            <Route path="documents" element={<Documents />} />
            <Route path="leave" element={<Leave />} />
            <Route path="directory" element={<Directory />} />
            <Route path="support" element={<Support />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
}
