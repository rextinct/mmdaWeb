import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Careers from "./pages/Careers";
import News from "./pages/News";
import Employee from "./pages/Employee";
import NewsArticle from "./pages/NewsArticle";
import NewsArchive from "./pages/NewsArchive";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="careers" element={<Careers />} />
        <Route path="news" element={<News />} />
        <Route path="news/:slug" element={<NewsArticle />} />
        <Route path="news/archive" element={<NewsArchive />} />
        <Route path="employee" element={<Employee />} />
      </Route>
    </Routes>
  );
}
