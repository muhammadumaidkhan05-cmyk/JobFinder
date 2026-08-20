import { Search } from "lucide-react";

// Controlled search input. The parent owns the value/state so the
// same component can be reused on the Home hero and the Jobs page.
export default function SearchBar({ value, onChange, placeholder = "Search jobs, companies, or skills...", className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field pl-11"
        aria-label="Search jobs"
      />
    </div>
  );
}
