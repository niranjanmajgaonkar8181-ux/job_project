"use client";

import { useEffect, useState } from "react";
import { SAVED_JOBS_STORAGE_KEY } from "@/src/features/jobs/constants";

export function SaveJobButton({ jobId, labels }) {
  const [isSaved, setIsSaved] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const syncSavedState = () => {
      setIsSaved(readSavedJobs().includes(jobId));
    };

    syncSavedState();
    window.addEventListener("storage", syncSavedState);
    window.addEventListener("saved-jobs:changed", syncSavedState);

    return () => {
      window.removeEventListener("storage", syncSavedState);
      window.removeEventListener("saved-jobs:changed", syncSavedState);
    };
  }, [jobId]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeout = window.setTimeout(() => setToast(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  function handleToggle() {
    const savedJobs = readSavedJobs();
    const nextSaved = savedJobs.includes(jobId)
      ? savedJobs.filter((id) => id !== jobId)
      : [...savedJobs, jobId];

    window.localStorage.setItem(SAVED_JOBS_STORAGE_KEY, JSON.stringify(nextSaved));
    setIsSaved(nextSaved.includes(jobId));
    setToast(nextSaved.includes(jobId) ? labels.savedToast : labels.removedToast);
    window.dispatchEvent(
      new CustomEvent("saved-jobs:changed", {
        detail: { count: nextSaved.length },
      }),
    );
  }

  return (
    <>
      <button
        type="button"
        className={`flex-shrink-0 border-0 bg-transparent cursor-pointer font-english text-lg leading-none px-0.5 py-0.5 transition-all ${
          isSaved ? "text-blue-500 transform scale-92" : "text-gray-300"
        }`}
        aria-label={isSaved ? labels.saved : labels.save}
        aria-pressed={isSaved}
        onClick={handleToggle}
      >
        🔖
      </button>
      <span 
        className={`fixed bottom-[90px] left-1/2 z-999 rounded-full bg-gray-900 text-white font-marathi text-xs px-4.5 py-2.5 pointer-events-none whitespace-nowrap -translate-x-1/2 transition-all ${
          toast 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 translate-y-5"
        }`}
        role="status"
        aria-hidden={!toast}
      >
        {toast}
      </span>
    </>
  );
}

function readSavedJobs() {
  try {
    const parsed = JSON.parse(
      window.localStorage.getItem(SAVED_JOBS_STORAGE_KEY) || "[]",
    );

    return Array.isArray(parsed) ? parsed.filter(Number.isFinite) : [];
  } catch {
    return [];
  }
}
