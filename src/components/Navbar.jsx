import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ModeToggle from "./ModeToggle";
import ThemeToggle from "./ThemeToggle";
import { personal } from "../data/content";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ mode, setMode, theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-hairline bg-surface/85 backdrop-blur-lg" : "border-b border-transparent bg-surface/0"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#home"
          className="shrink-0 font-display text-[15px] font-semibold tracking-tight text-primary"
        >
          Ritzmar<span className="accent">.</span>
          <span className="hidden sm:inline"> Cabading</span>
        </a>

        {/* Mode toggle — always visible, front and center, on every screen size */}
        <div className="flex flex-1 justify-center lg:flex-none">
          <ModeToggle mode={mode} setMode={setMode} compact />
        </div>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-secondary transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-raised text-primary"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-hairline bg-surface px-5 pb-6 pt-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-secondary transition-colors hover:bg-raised hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${personal.email}`}
            className="mt-4 block rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white"
          >
            Contact Me
          </a>
        </div>
      )}
    </header>
  );
}
