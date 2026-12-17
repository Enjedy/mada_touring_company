import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Circuits from "./pages/Circuits.jsx";
import CircuitDetail from "./pages/CircuitDetail.jsx";
import Contact from "./pages/Contact.jsx";
import { Location, About, News, Legal, NotFound } from "./pages/Other.jsx";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/circuits" element={<Circuits />} />
        <Route path="/circuits/:id" element={<CircuitDetail />} />
        <Route path="/location" element={<Location />} />
        <Route path="/a-propos" element={<About />} />
        <Route path="/actualites" element={<News />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mentions-legales" element={<Legal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
