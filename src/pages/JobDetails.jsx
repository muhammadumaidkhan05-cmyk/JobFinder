import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Briefcase, Wallet, Clock, Bookmark, BookmarkCheck, CheckCircle2 } from "lucide-react";
import jobs from "../data/jobs";
import useSavedJobs from "../hooks/useSavedJobs";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useSavedJobs();

  const job = jobs.find((j) => j.id === Number(id));

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-ink-950">Job not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          The job you're looking for doesn't exist or may have been removed.
        </p>
        <Link to="/jobs" className="btn-primary mt-6 inline-flex">
          <ArrowLeft size={16} /> Back to Jobs
        </Link>
      </div>
    );
  }

  const saved = isSaved(job.id);

  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-600"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="card mt-5 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <h1 className="font-display text-2xl font-bold text-ink-950">{job.title}</h1>
            <p className="mt-1 text-base text-slate-500">{job.company}</p>
          </div>
          <button
            onClick={() => toggleSave(job.id)}
            className={`btn-secondary shrink-0 ${saved ? "border-brand-300 text-brand-600" : ""}`}
          >
            {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            {saved ? "Saved" : "Save Job"}
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-y border-slate-100 py-5 text-sm text-ink-800">
          <span className="flex items-center gap-2">
            <MapPin size={16} className="text-slate-400" /> {job.location}
          </span>
          <span className="flex items-center gap-2">
            <Briefcase size={16} className="text-slate-400" /> {job.jobType}
          </span>
          <span className="flex items-center gap-2">
            <Wallet size={16} className="text-slate-400" /> {job.salary}
          </span>
          <span className="flex items-center gap-2">
            <Clock size={16} className="text-slate-400" /> Posted {job.posted}
          </span>
        </div>

        <div className="mt-6">
          <h2 className="font-display text-lg font-semibold text-ink-950">Job Description</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{job.description}</p>
        </div>

        <div className="mt-6">
          <h2 className="font-display text-lg font-semibold text-ink-950">Requirements</h2>
          <ul className="mt-3 space-y-2">
            {job.requirements.map((req) => (
              <li key={req} className="flex items-start gap-2 text-sm text-slate-600">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-500" />
                {req}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h2 className="font-display text-lg font-semibold text-ink-950">Skills</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {job.skills.map((skill) => (
              <span key={skill} className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => alert(`Application flow isn't wired up — this is dummy data for "${job.title}".`)}
            className="btn-primary flex-1"
          >
            Apply Now
          </button>
          <button onClick={() => toggleSave(job.id)} className="btn-secondary flex-1">
            {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            {saved ? "Remove from Saved" : "Save for later"}
          </button>
        </div>
      </div>
    </div>
  );
}
