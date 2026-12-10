import { Routes, Route } from "react-router-dom";
import ContactPage from "./pages/ContactPage";
import Careers from "./pages/Careers";
import AboutUs from "./pages/AboutUs";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import SoftwareSupportPage from "./pages/SoftwareSupportPage";
import EliteNavbar from "./components/EliteNavbar";
import Footer from "./components/Footer";
import RouteSeo from "./components/RouteSeo";
import ScrollToTop from "./components/ScrollToTop";
import NotFoundPage from "./pages/NotFoundPage";
import { CAREERS_PAGE_ENABLED } from "./constants/features";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <RouteSeo />
      <ScrollToTop />
      <EliteNavbar />

      <div className="pt-24 md:pt-28">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/software-technical-support" element={<SoftwareSupportPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {CAREERS_PAGE_ENABLED && <Route path="/careers" element={<Careers />} />}
          <Route path="/about" element={<AboutUs />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}