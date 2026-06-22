import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import PracticeAreaPage from "./components/PracticeAreaPage";
import LegalPage from "./components/LegalPage";
import { LegalContent } from "./legal";

export default function App() {
  const location = useLocation();
  const [legalOpen, setLegalOpen] = useState(null);
  const [cookieConsent, setCookieConsent] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const consent = localStorage.getItem("galagon-cookie-consent");
    if (!consent) setCookieConsent(false);
  }, []);

  const openLegal = (key) => setLegalOpen(key);
  const closeLegal = () => setLegalOpen(null);

  return (
    <>
      <Navbar openLegal={openLegal} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<PracticeAreaPage />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer openLegal={openLegal} />

      {!cookieConsent && (
        <CookieBanner
          onAccept={() => { setCookieConsent(true); localStorage.setItem("galagon-cookie-consent", "true"); }}
          onViewPolicy={() => openLegal("cookies")}
        />
      )}

      {legalOpen && (
        <LegalPage content={LegalContent[legalOpen]} onClose={closeLegal} />
      )}
    </>
  );
}
