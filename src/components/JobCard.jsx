import { Link } from "react-router-dom";
import { MapPin, Briefcase, Wallet, Bookmark, BookmarkCheck } from "lucide-react";

const typeStyles = {
  "Full-time": "bg-brand-50 text-brand-700",
  "Part-time": "bg-amber-400/20 text-amber-500",
  Contract: "bg-purple-50 text-purple-600",
  Internship: "bg-emerald-50 text-emerald-600",
};

// The core reusable job listing card. All job data comes through props —
// nothing here is hard-coded per-job.
export default function JobCard({ job, saved, onToggleSave }) {
  const badgeClass = typeStyles[job.jobType] || "bg-slate-100 text-slate-600";

  return (
    <div className="card group flex h-full flex-col p-5 hover:shadow-cardHover">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-semibold text-ink-950">{job.title}</h3>
          <p className="mt-0.5 text-sm text-slate-500">{job.company}</p>
        </div>
        <button
          onClick={() => onToggleSave(job.id)}
          aria-label={saved ? "Unsave job" : "Save job"}
          aria-pressed={saved}
          className={`shrink-0 rounded-full p-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 ${
            saved ? "text-brand-600 hover:bg-brand-50" : "text-slate-400 hover:bg-slate-100 hover:text-brand-600"
          }`}
        >
          {saved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-500">
        <span className="flex items-center gap-1.5">
          <MapPin size={14} /> {job.location}
        </span>
        <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}>
          <Briefcase size={12} /> {job.jobType}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-sm font-medium text-ink-800">
        <Wallet size={14} className="text-slate-400" />
        {job.salary}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {job.skills.map((skill) => (
          <span key={skill} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between pt-4 border-t border-slate-100">
        <span className="text-xs text-slate-400">{job.posted}</span>
        <Link
          to={`/jobs/${job.id}`}
          className="text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}
