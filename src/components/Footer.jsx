import { personal } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-hairline py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <p className="text-xs text-secondary">
          © {new Date().getFullYear()} {personal.name}. Built with React, Vite &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-5 text-xs text-secondary">
          <a href="#home" className="transition-colors hover:text-primary">
            Back to top
          </a>
          <a href={`mailto:${personal.email}`} className="transition-colors hover:text-primary">
            {personal.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
