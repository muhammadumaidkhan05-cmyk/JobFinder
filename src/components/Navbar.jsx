import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Briefcase, Menu, X, Bookmark } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/jobs", label: "Browse Jobs" },
  { to: "/saved", label: "Saved Jobs" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-brand-600" : "text-ink-800 hover:text-brand-600"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <NavLink to="/" className="flex items-center gap-2 font-display text-lg font-bold text-ink-950">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Briefcase size={18} />
          </span>
          JobNest
        </NavLink>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === "/"}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:block">
          <NavLink to="/jobs" className="btn-primary">
            Find Jobs
          </NavLink>
        </div>

        {/* Mobile toggle */}
        <button
          className="rounded-lg p-2 text-ink-800 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-slate-100 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={linkClass}
                end={link.to === "/"}
                onClick={() => setOpen(false)}
              >
                <span className="flex items-center gap-2">
                  {link.to === "/saved" && <Bookmark size={16} />}
                  {link.label}
                </span>
              </NavLink>
            ))}
            <NavLink to="/jobs" className="btn-primary w-full" onClick={() => setOpen(false)}>
              Find Jobs
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
