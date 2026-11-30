import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Careers from "./pages/Careers";
import News from "./pages/News";
import Employee from "./pages/Employee";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="careers" element={<Careers />} />
        <Route path="news" element={<News />} />
        <Route path="employee" element={<Employee />} />
      </Route>
    </Routes>
  );
}
