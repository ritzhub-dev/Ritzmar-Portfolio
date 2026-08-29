import { usePortfolioState } from "./hooks/usePortfolioState";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { theme, toggleTheme, mode, setMode } = usePortfolioState();

  return (
    <div className="min-h-screen bg-surface text-primary">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar mode={mode} setMode={setMode} theme={theme} toggleTheme={toggleTheme} />

      <main id="main">
        <Hero mode={mode} />
        <About mode={mode} />
        <Experience mode={mode} />
        <Skills mode={mode} />
        <Projects mode={mode} />
        <Education />
        <Certifications />
        <Contact mode={mode} />
      </main>

      <Footer />
    </div>
  );
}
