import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portpolio";
import Contact from "./pages/Contact";

function App() {
  return (
    <div className="page">

      <main className="portfolio">

        {/* ================= NAVBAR ================= */}
        <Navbar />

        {/* ================= PAGES ================= */}
        <Routes>

          {/* HOME PAGE */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* ABOUT PAGE */}
          <Route
            path="/about"
            element={<About />}
          />

          {/* SERVICES PAGE */}
          <Route
            path="/services"
            element={<Services />}
          />

          {/* PORTFOLIO PAGE */}
          <Route
            path="/portfolio"
            element={<Portfolio />}
          />

          {/* CONTACT PAGE */}
          <Route
            path="/contact"
            element={<Contact />}
          />

        </Routes>

      </main>

    </div>
  );
}

export default App;