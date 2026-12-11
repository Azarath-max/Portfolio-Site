import { useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import BackgroundMotion from "./components/BackgroundMotion.jsx";
import useScrollReveal from "./hooks/useScrollReveal.js";

function ScrollToTop() {
  const { pathname } = useLocation();

  // Layout effect so the new route is captured at the top by a view transition.
  useLayoutEffect(() => {
    // Bypass the global smooth-scroll so the snapshot is taken at the top.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

export default function App() {
  const location = useLocation();
  useScrollReveal(location.pathname);

  return (
    <>
      <BackgroundMotion />
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route
            path="/about"
            element={
              <>
                <About />
                <Education />
              </>
            }
          />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
