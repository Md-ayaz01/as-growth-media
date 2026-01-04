import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Affiliate from "./pages/Affiliate";
import Webinar from "./pages/Webinar";
import Register from "./pages/Register";
import ThankYou from "./pages/ThankYou";
import CoursePage from "./pages/CoursePage";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import WebinarLanding from "./pages/WebinarLanding";
import RefundPolicy from "./pages/RefundPolicy";
function App() {
  return (
    <div className="app-wrapper" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      {/* Main Content Area */}
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/affiliate" element={<Affiliate />} />
          <Route path="/webinar" element={<Webinar />} />
          <Route path="/register" element={<Register />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/CoursePage" element={<CoursePage />} />
          
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/webinar-landing" element={<WebinarLanding />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
