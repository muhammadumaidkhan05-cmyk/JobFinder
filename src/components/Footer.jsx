import { Briefcase } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-ink-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                <Briefcase size={18} />
              </span>
              JobNest
            </div>
            <p className="mt-3 text-sm text-slate-400">
              A focused job board that helps you search, filter, and save roles
              that actually fit — built as a React &amp; Tailwind CSS practice project.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h4 className="text-sm font-semibold text-white">Explore</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>Browse Jobs</li>
                <li>Saved Jobs</li>
                <li>Job Types</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Company</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>About</li>
                <li>Contact</li>
                <li>Careers</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Legal</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>Privacy</li>
                <li>Terms</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} JobNest. Built for a React + Tailwind internship assignment. All data is dummy data.
        </div>
      </div>
    </footer>
  );
}
