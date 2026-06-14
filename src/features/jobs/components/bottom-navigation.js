"use client";

import { useEffect, useState } from "react";
import { SAVED_JOBS_STORAGE_KEY } from "@/src/features/jobs/constants";

export function BottomNavigation({ items }) {
  const [activeItem, setActiveItem] = useState("home");
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const syncSavedCount = () => {
      setSavedCount(readSavedJobs().length);
    };

    syncSavedCount();
    window.addEventListener("storage", syncSavedCount);
    window.addEventListener("saved-jobs:changed", syncSavedCount);

    return () => {
      window.removeEventListener("storage", syncSavedCount);
      window.removeEventListener("saved-jobs:changed", syncSavedCount);
    };
  }, []);

  return (
    <nav className="fixed bottom-0 left-1/2 z-200 flex w-full max-w-sm -translate-x-1/2 items-center border-t border-gray-100 bg-white shadow-lg lg:max-w-full md:max-w-full md:relative md:bottom-auto md:left-auto md:z-auto md:translate-x-0 md:border-none md:bg-transparent md:shadow-none md:justify-end md:gap-3 md:px-6 md:py-4 lg:px-12 lg:py-6 lg:gap-4" aria-label="Primary navigation">
      {items.map((item) => {
        const isActive = activeItem === item.id;
        const isWhatsApp = item.id === "alerts";

        return (
          <button
            key={item.id}
            type="button"
            className="group relative flex min-w-0 flex-1 flex-col items-center gap-0.75 border-0 bg-transparent cursor-pointer px-1.5 py-2 md:flex-row md:flex-1 md:gap-2 md:px-3 md:py-2 md:rounded-lg md:bg-gray-100 md:hover:bg-gray-200 lg:px-5 lg:py-2.5 lg:text-base"
            onClick={() => setActiveItem(item.id)}
          >
            {isActive && !isWhatsApp ? (
              <span className="absolute top-0 left-1/2 h-0.75 w-6 -translate-x-1/2 rounded-b-0.75 bg-blue-600 md:top-auto md:bottom-0 md:left-auto md:w-0.75 md:h-1 md:rounded-t-0.75 md:rounded-b-0 lg:h-1.5 lg:w-1" aria-hidden="true" />
            ) : null}
            
            {item.id === "saved" && savedCount > 0 ? (
              <span className="absolute top-1.5 right-[calc(50%-18px)] inline-flex min-w-4 h-4 items-center justify-center border-2 border-white rounded-full bg-red-500 font-english text-2 font-black text-white px-1 md:top-auto md:right-1 md:border-0 lg:w-6 lg:h-6 lg:text-sm">
                {savedCount}
              </span>
            ) : null}
            
            {isWhatsApp ? (
              <span className="inline-flex w-10 h-8.5 items-center justify-center rounded-3xl bg-green-500 font-english text-lg text-white shadow-md md:w-9 md:h-9 md:rounded-lg md:text-base lg:w-10 lg:h-10 lg:text-lg" aria-hidden="true">
                {item.icon}
              </span>
            ) : (
              <span className={`inline-flex items-center justify-center font-english text-xl leading-none transition-transform md:text-base lg:text-lg ${isActive ? "transform -translate-y-0.25 md:translate-y-0" : ""}`} aria-hidden="true">
                {item.icon}
              </span>
            )}
            
            <span className={`overflow-hidden max-w-full text-gray-400 font-english text-2.625 font-bold text-ellipsis whitespace-nowrap transition-colors md:text-xs md:font-semibold md:whitespace-normal md:text-center lg:text-sm ${
              isActive 
                ? isWhatsApp ? "text-green-500 font-black md:font-bold lg:font-bold" : "text-blue-600 font-black md:font-bold lg:font-bold"
                : ""
            } ${item.isMarathi ? "font-marathi md:text-sm lg:text-base" : ""}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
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
