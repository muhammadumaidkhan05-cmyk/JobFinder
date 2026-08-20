import { Link } from "react-router-dom";
import { Bookmark, ArrowRight } from "lucide-react";
import jobs from "../data/jobs";
import JobCard from "../components/JobCard";
import useSavedJobs from "../hooks/useSavedJobs";

export default function SavedJobs() {
  const { savedIds, isSaved, toggleSave } = useSavedJobs();
  const savedJobs = jobs.filter((job) => savedIds.includes(job.id));

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-2xl font-bold text-ink-950">Saved Jobs</h1>
      <p className="mt-1 text-sm text-slate-500">
        {savedJobs.length > 0
          ? `You have ${savedJobs.length} saved job${savedJobs.length > 1 ? "s" : ""}.`
          : "Jobs you save will show up here — even after you refresh."}
      </p>

      {savedJobs.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {savedJobs.map((job) => (
            <JobCard key={job.id} job={job} saved={isSaved(job.id)} onToggleSave={toggleSave} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-500">
            <Bookmark size={26} />
          </span>
          <h3 className="mt-4 font-display text-lg font-semibold text-ink-950">No saved jobs yet</h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Tap the bookmark icon on any job card to save it here for later.
          </p>
          <Link to="/jobs" className="btn-primary mt-5">
            Browse Jobs <ArrowRight size={15} />
          </Link>
        </div>
      )}
    </div>
  );
}
