import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchX, SlidersHorizontal } from "lucide-react";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import JobCard from "../components/JobCard";
import jobs from "../data/jobs";
import useSavedJobs from "../hooks/useSavedJobs";

export default function Jobs() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [jobType, setJobType] = useState("All");
  const [location, setLocation] = useState("All");
  const { isSaved, toggleSave } = useSavedJobs();

  // Pick up a ?q= param if the user arrived from the homepage search.
  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
  }, [searchParams]);

  const jobTypes = useMemo(() => [...new Set(jobs.map((job) => job.jobType))], []);
  const locations = useMemo(() => [...new Set(jobs.map((job) => job.location))], []);

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.skills.some((skill) => skill.toLowerCase().includes(q));
      const matchesType = jobType === "All" || job.jobType === jobType;
      const matchesLocation = location === "All" || job.location === location;
      return matchesQuery && matchesType && matchesLocation;
    });
  }, [query, jobType, location]);

  const clearFilters = () => {
    setQuery("");
    setJobType("All");
    setLocation("All");
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div>
        <h1 className="text-2xl font-bold text-ink-950">Browse Jobs</h1>
        <p className="mt-1 text-sm text-slate-500">
          {filteredJobs.length} of {jobs.length} roles match your search.
        </p>
      </div>

      {/* Search + filters */}
      <div className="mt-6 rounded-xl border border-slate-100 bg-white p-5 shadow-card">
        <SearchBar value={query} onChange={setQuery} />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          <Filter label="Job Type" value={jobType} onChange={setJobType} options={jobTypes} />
          <Filter label="Location" value={location} onChange={setLocation} options={locations} />
          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="btn-secondary w-full"
              type="button"
            >
              <SlidersHorizontal size={15} /> Clear filters
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredJobs.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} saved={isSaved(job.id)} onToggleSave={toggleSave} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <SearchX size={26} />
          </span>
          <h3 className="mt-4 font-display text-lg font-semibold text-ink-950">No jobs match your search</h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Try a different keyword or clear your filters to see more roles.
          </p>
          <button onClick={clearFilters} className="btn-secondary mt-5">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
