import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Technologies from "./components/Technologies";
import Team from "./components/Team";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDark = () => setDarkMode(!darkMode);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="bg-white dark:bg-slate-950 min-h-screen">
        <Navbar darkMode={darkMode} toggleDark={toggleDark} />
        <Hero />
        <About />
        <Services />
        <Projects />
        <Technologies />
        <Team />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
