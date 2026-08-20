import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Sparkles, ShieldCheck, Zap, ArrowRight } from "lucide-react";
import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";
import jobs from "../data/jobs";
import useSavedJobs from "../hooks/useSavedJobs";

const features = [
  {
    icon: Sparkles,
    title: "Curated listings",
    text: "Every role is screened for clarity — real salaries, real requirements, no guesswork.",
  },
  {
    icon: Zap,
    title: "Fast filtering",
    text: "Narrow down by title, company, skill, job type, or location in seconds.",
  },
  {
    icon: ShieldCheck,
    title: "Save & revisit",
    text: "Bookmark roles you like and come back to them anytime — even after closing the tab.",
  },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useSavedJobs();

  const featuredJobs = jobs.slice(0, 4);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(query.trim() ? `/jobs?q=${encodeURIComponent(query.trim())}` : "/jobs");
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-brand-600 blur-3xl" />
          <div className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-amber-500/30 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-brand-200">
            <Sparkles size={13} /> {jobs.length} open roles, updated weekly
          </p>
          <h1 className="mt-6 max-w-2xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Find work that fits your next chapter.
          </h1>
          <p className="mt-4 max-w-xl text-base text-slate-300 sm:text-lg">
            Search, filter, and save roles from companies actually hiring right now —
            all in one clean dashboard.
          </p>

          <form onSubmit={handleSearch} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <SearchBar value={query} onChange={setQuery} className="flex-1" />
            <button type="submit" className="btn-primary shrink-0">
              <Search size={16} /> Search Jobs
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-400">
            <span>Popular:</span>
            {["React", "Remote", "Internship", "Full-time"].map((tag) => (
              <button
                key={tag}
                onClick={() => navigate(`/jobs?q=${encodeURIComponent(tag)}`)}
                className="rounded-full border border-white/10 px-3 py-1 transition-colors hover:border-brand-400 hover:text-brand-200"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured jobs */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-ink-950">Featured Jobs</h2>
            <p className="mt-1 text-sm text-slate-500">A handful of roles hiring managers are excited about right now.</p>
          </div>
          <button
            onClick={() => navigate("/jobs")}
            className="hidden items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 sm:flex"
          >
            View all <ArrowRight size={15} />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} saved={isSaved(job.id)} onToggleSave={toggleSave} />
          ))}
        </div>

        <button
          onClick={() => navigate("/jobs")}
          className="btn-secondary mt-8 flex w-full items-center justify-center gap-1 sm:hidden"
        >
          View all jobs <ArrowRight size={15} />
        </button>
      </section>

      {/* Why use our platform */}
      <section className="border-t border-slate-100 bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-2xl font-bold text-ink-950">Why use JobNest?</h2>
          <p className="mt-1 max-w-xl text-sm text-slate-500">
            Built to cut the noise out of the job search, so you spend time applying — not scrolling.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-slate-100 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink-950">{title}</h3>
                <p className="mt-2 text-sm text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
