import "./styles/App.css";
import "aos/dist/aos.css";

import { Outlet } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/layout/Footer";
import { Suspense, useEffect } from "react";
import AOS from "aos";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 2000,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-obsidian dark:text-fog">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex h-screen items-center justify-center"></div>
        }
      >
        <Outlet />
      </Suspense>
      <Footer />
    </div>
  );
}

export default App;
