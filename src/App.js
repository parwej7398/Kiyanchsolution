import "./App.css";
import { HashRouter, Route, Routes } from "react-router-dom";
import FrontPage from "./Components/FrontPage";
import Header from "./Shared/Hearder";
import Footer from "./Shared/Footer";
import AboutUs from "./Components/AboutUs";
import Company from "./Components/Company";
import About from "./Components/About";
import Testimonial from "./Pages/Testimonial";
import Services from "./Pages/Portfolio";
import Contact from "./Pages/Contact";
import Testimonial2 from "./Pages/Testimonial2";
import ClientFeedback from "./Pages/ClientFeedback";
import ScrollToTop from "./Pages/ScrollTop";
// import HomePage from "./Pages/PortFolio";
import Internship from "./Pages/Internship";
import OurClient from "./Pages/OurClient";
import Portfolio from "./Pages/Portfolio";
import OurServices from "./Pages/Servicess";

function App() {
  return (
    <>
      <HashRouter>
        <Header />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<FrontPage />} />
          <Route path="/about_us" element={<AboutUs />} />
          <Route path="/company" element={<Company />} />
          <Route path="/about" element={<About />} />
          <Route path="/testimonial" element={<Testimonial />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/testimonials" element={<Testimonial2 />} />
          <Route path="/client_feedback" element={<ClientFeedback />} />
          <Route path="/internship" element={<Internship />} />
          <Route path="/our_client" element={<OurClient />} />
          <Route path="/our_services" element={<OurServices />} />
        </Routes>
        <Footer />
      </HashRouter>
    </>
  );
}

export default App;
