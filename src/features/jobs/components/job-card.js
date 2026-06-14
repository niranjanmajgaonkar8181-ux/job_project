import { SaveJobButton } from "@/src/features/jobs/components/save-job-button";
import { getApplicationDateStatus } from "@/src/features/jobs/utils/date";

const getDateStatusColor = (tone) => {
  const colorMap = {
    safe: "text-green-600",
    warning: "text-amber-600",
    urgent: "text-red-600",
    expired: "text-red-600",
  };
  return colorMap[tone] || "text-red-600";
};

export function JobCard({ job, locale, copy }) {
  const dateStatus = getApplicationDateStatus(
    job.lastDate,
    locale === "mr" ? "mr-IN" : "en-IN",
  );

  return (
    <article 
      className={`group relative overflow-hidden rounded-2xl border-1.5 border-gray-100 bg-white px-3.5 py-3.5 transition-all animate-fade-in-up hover:border-blue-200 hover:shadow-lg active:scale-99 md:px-4 md:py-4 lg:px-5 lg:py-5 ${
        job.isUrgent ? "pl-4 md:pl-5 lg:pl-6" : ""
      } ${
        job.isSponsored ? "border-amber-100 bg-amber-50" : ""
      }`}
      aria-labelledby={`job-${job.id}-title`}
    >
      {job.isUrgent ? (
        <span className="absolute top-0 bottom-0 left-0 w-0.875 rounded-r-2xl bg-red-500 md:w-1" aria-hidden="true" />
      ) : null}
      
      {job.isNew ? (
        <span className="absolute -top-px right-4 rounded-b-1.5 bg-orange-500 px-1.75 py-0.75 font-english text-2 font-black text-white md:right-5 md:px-2 md:py-1">
          {copy.new}
        </span>
      ) : null}

      {job.isSponsored ? (
        <span className="absolute top-2.5 right-2.5 rounded bg-amber-100 px-1.5 py-0.5 font-english text-2 font-black text-amber-900 md:top-3 md:right-3 md:px-2 md:py-1">
          Sponsored
        </span>
      ) : null}

      <div className="flex items-start gap-2.5 mb-2.5 md:gap-3 md:mb-3 lg:gap-4">
        <span
          className="inline-flex w-10.5 h-10.5 flex-shrink-0 items-center justify-center rounded-2.5 border border-gray-100 font-english text-lg md:w-12 md:h-12 md:text-xl lg:w-14 lg:h-14 lg:text-2xl"
          style={{ backgroundColor: job.iconBg }}
          aria-hidden="true"
        >
          {job.icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex min-w-0 items-center gap-1.25 mb-0.75 text-gray-400 font-english text-2.75 font-black uppercase md:text-xs md:gap-1.5 lg:text-sm">
            <span className="min-w-0 overflow-hidden text-ellipsis">
              {job.organizationShort}
            </span>
            {job.isVerified ? (
              <span className="inline-flex flex-shrink-0 items-center rounded bg-green-200 px-1.25 py-0.5 font-english text-2 font-black text-green-900 md:px-1.5 md:py-0.75 md:text-xs lg:px-2">
                ✓ {copy.verified}
              </span>
            ) : null}
          </p>
          <h3
            id={`job-${job.id}-title`}
            className={`overflow-hidden text-gray-800 font-marathi text-sm font-black leading-tight text-ellipsis whitespace-nowrap md:text-base md:whitespace-normal md:line-clamp-2 ${
              locale === "en" ? "font-english text-xs md:text-sm" : ""
            }`}
          >
            {job.title[locale]}
          </h3>
        </div>
        <SaveJobButton
          jobId={job.id}
          labels={{
            save: copy.saveJob,
            saved: copy.savedJob,
            savedToast: copy.toastSaved,
            removedToast: copy.toastRemoved,
          }}
        />
      </div>

      <dl className="flex flex-wrap gap-1.25 mb-2.5 md:gap-2 md:mb-3 lg:gap-2.5">
        <div className="inline-flex items-center gap-0.75 rounded bg-blue-50 px-2 py-0.75 font-english text-2.75 font-bold text-blue-700 md:px-2.5 md:py-1 md:text-xs lg:px-3 lg:py-1.25 lg:text-sm">
          <dt>👥</dt>
          <dd>
            {job.vacancies.toLocaleString("en-IN")} {copy.vacancies}
          </dd>
        </div>
        <div className="inline-flex items-center gap-0.75 rounded bg-gray-100 px-2 py-0.75 font-english text-2.75 font-bold text-gray-600 md:px-2.5 md:py-1 md:text-xs lg:px-3 lg:py-1.25 lg:text-sm">
          <dt>📍</dt>
          <dd>{job.location[locale]}</dd>
        </div>
        <div className="inline-flex items-center gap-0.75 rounded bg-purple-50 px-2 py-0.75 font-english text-2.75 font-bold text-purple-700 md:px-2.5 md:py-1 md:text-xs lg:px-3 lg:py-1.25 lg:text-sm">
          <dt>🎓</dt>
          <dd>{job.education}</dd>
        </div>
        <div className="inline-flex items-center gap-0.75 rounded bg-green-50 px-2 py-0.75 font-english text-2.75 font-bold text-green-700 md:px-2.5 md:py-1 md:text-xs lg:px-3 lg:py-1.25 lg:text-sm">
          <dt>💰</dt>
          <dd>{job.salary}</dd>
        </div>
      </dl>

      <footer className="flex items-center justify-between gap-2.5 border-t border-gray-100 pt-2.5 md:gap-3 md:pt-3 lg:gap-4 lg:pt-4">
        <div className="grid gap-0.25 md:gap-0.5">
          <span className="text-gray-400 font-english text-2.5 font-bold md:text-xs lg:text-sm">
            {copy.lastDate}
          </span>
          <time
            dateTime={job.lastDate}
            className={`font-english text-xs font-black md:text-2 lg:text-xs ${getDateStatusColor(dateStatus.tone)}`}
          >
            {dateStatus.label}
          </time>
        </div>
        <a 
          className="inline-flex min-h-8.75 items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-white font-marathi text-xs font-black no-underline transition-all active:bg-blue-700 active:scale-97 md:min-h-9 md:px-5 md:py-2.5 md:text-sm lg:px-6 lg:py-3"
          href={`/jobs/${job.slug}`}
          aria-label={job.title.en}
        >
          {copy.applyButton} <span aria-hidden="true">→</span>
        </a>
      </footer>
    </article>
  );
}
