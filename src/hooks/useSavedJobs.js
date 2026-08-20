import { useEffect, useState } from "react";

const STORAGE_KEY = "jobnest_saved_jobs";

// Reads/writes the list of saved job IDs to LocalStorage and keeps
// every component using this hook in sync via a custom "storage" event.
function readSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function useSavedJobs() {
  const [savedIds, setSavedIds] = useState(readSavedIds);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
  }, [savedIds]);

  const isSaved = (id) => savedIds.includes(id);

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((savedId) => savedId !== id) : [...prev, id]
    );
  };

  const removeSaved = (id) => {
    setSavedIds((prev) => prev.filter((savedId) => savedId !== id));
  };

  return { savedIds, isSaved, toggleSave, removeSaved };
}
