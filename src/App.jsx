import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Footer from "./components/Footer";
import HamburgerMenu from "./components/HamburgerMenu";
import ProjectDetail from "./components/ProjectDetail";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Error404 from "./pages/Error404";


function App() {
  const location = useLocation();

  const width = window.innerWidth;
  const isPhone = width <= 767;
  const isTablet = width >= 768 && width <= 1024;

  const noScrollPages = ["/", "/contact"];
  const isNoScroll = noScrollPages.includes(location.pathname);

  useEffect(() => {
    if (isNoScroll && !(isPhone || isTablet)) {
      document.body.classList.add("home-no-scroll");
    } else {
      document.body.classList.remove("home-no-scroll");
    }
  }, [isNoScroll, isPhone, isTablet]);

  return (
    <>
      <div id="background-overlay"></div>

      <div className="layout-wrapper">

        {(isPhone || isTablet) && <HamburgerMenu />}

        <div className="container page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects/:projectId" element={<ProjectDetail />} />
            <Route path="*" element={<Error404 />} />
          </Routes>
        </div>

        {(isPhone || isTablet) && <Footer />}

      </div>
    </>
  );
}

export default App;

