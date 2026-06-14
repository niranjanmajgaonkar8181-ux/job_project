import Link from "next/link";
import { BottomNavigation } from "@/src/features/jobs/components/bottom-navigation";
import { JobCard } from "@/src/features/jobs/components/job-card";
import { createPortalHref } from "@/src/features/jobs/utils/query";

const getTileIconBg = (tone) => {
  const bgMap = {
    results: "bg-blue-50",
    admit: "bg-green-50",
    newJobs: "bg-orange-50",
    district: "bg-purple-50",
  };
  return bgMap[tone] || "bg-blue-50";
};

const getTileCountBg = (tone) => {
  const bgMap = {
    results: "bg-blue-100 text-blue-700",
    admit: "bg-green-200 text-green-900",
    newJobs: "bg-orange-100 text-orange-900",
    district: "bg-purple-100 text-purple-700",
  };
  return bgMap[tone] || "bg-blue-100 text-blue-700";
};

export function JobPortalPage({ model }) {
  const { copy, departments, filters, jobs, locale, options, quickActions, stats } =
    model;
  const localizedHref = (overrides) => createPortalHref(filters, overrides);
  const navItems = [
    { id: "home", icon: "🏠", label: copy.navHome, isMarathi: locale === "mr" },
    { id: "saved", icon: "🔖", label: copy.navSaved },
    { id: "alerts", icon: "💬", label: copy.navWhatsApp },
    { id: "profile", icon: "👤", label: copy.navProfile },
  ];

  return (
    <div 
      className="min-h-screen bg-gradient-to-b from-blue-50 via-slate-50 to-blue-50 text-gray-800"
      style={{
        backgroundImage: `radial-gradient(circle at top left, rgba(249, 115, 22, 0.08), transparent 28rem), linear-gradient(180deg, #eaf2ff 0%, #f8fafc 36%, #eef4fb 100%)`
      }}
      lang={locale === "mr" ? "mr" : "en"}
    >
      <div className="relative w-full min-h-screen flex flex-col bg-white md:rounded-none lg:rounded-lg lg:shadow-2xl lg:mx-auto md:max-w-full lg:max-w-7xl md:flex md:flex-col">
        <header className="sticky top-0 z-100 px-4 pt-2.5 pb-2 bg-white border-b border-gray-100 md:px-6 md:pt-4 md:pb-3 lg:px-8 lg:pt-5 lg:pb-4 shadow-sm">
          <div className="flex items-center justify-between gap-3.5 mb-2.5 md:gap-6 md:mb-4 lg:mb-5">
            <Link href="/" className="inline-flex min-w-0 items-center gap-2 text-inherit no-underline md:gap-3 lg:gap-3.5" aria-label={copy.appName}>
              <span className="inline-flex w-8.5 h-8.5 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 text-white font-marathi text-base font-black md:w-10 md:h-10 md:text-lg lg:w-12 lg:h-12 lg:text-xl">
                न
              </span>
              <span className="grid min-w-0 leading-[1.15] md:leading-tight lg:leading-snug">
                <span className="overflow-hidden text-blue-800 font-marathi text-sm font-black truncate md:text-base lg:text-lg">
                  {copy.appName}
                </span>
                <span className="overflow-hidden text-gray-500 font-english text-xs font-medium truncate md:text-sm lg:text-xs">
                  {copy.tagline}
                </span>
              </span>
            </Link>
            <div className="inline-flex flex-shrink-0 items-center gap-0.5 p-0.75 rounded-full bg-gray-100 md:gap-1 md:p-1 lg:gap-1.5 lg:p-1.25" aria-label="Language">
              <Link
                href={localizedHref({ lang: "mr" })}
                className={`inline-flex min-h-6.5 items-center justify-center rounded-full px-2.5 py-1 font-english text-xs font-bold no-underline transition-all md:px-3 md:py-1.5 md:text-sm lg:px-4 lg:py-2 lg:text-base ${
                  locale === "mr"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                aria-current={locale === "mr" ? "true" : undefined}
              >
                मराठी
              </Link>
              <Link
                href={localizedHref({ lang: "en" })}
                className={`inline-flex min-h-6.5 items-center justify-center rounded-full px-2.5 py-1 font-english text-xs font-bold no-underline transition-all md:px-3 md:py-1.5 md:text-sm lg:px-4 lg:py-2 lg:text-base ${
                  locale === "en"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                aria-current={locale === "en" ? "true" : undefined}
              >
                EN
              </Link>
            </div>
          </div>

          <form action="/" className="flex min-h-12.5 items-center gap-2.5 rounded-3xl bg-gray-100 px-3.5 py-2.25 transition-all focus-within:border-blue-400 focus-within:bg-white focus-within:ring-1 focus-within:ring-blue-400 md:min-h-14 md:gap-3 md:px-4 md:py-3 md:rounded-lg lg:min-h-16 lg:gap-4 lg:px-5 lg:py-3.5 lg:rounded-2xl" role="search">
            <input type="hidden" name="lang" value={locale} />
            <input type="hidden" name="category" value={filters.category} />
            <input type="hidden" name="education" value={filters.education} />
            <input type="hidden" name="district" value={filters.district} />
            <input type="hidden" name="type" value={filters.type} />
            <span className="flex-shrink-0 text-gray-400 text-3.75 md:text-lg lg:text-2xl" aria-hidden="true">
              🔍
            </span>
            <label className="sr-only" htmlFor="job-search">
              {copy.searchAria}
            </label>
            <input
              id="job-search"
              name="q"
              type="search"
              defaultValue={filters.q}
              placeholder={copy.searchPlaceholder}
              className={`w-full min-w-0 border-0 bg-transparent outline-0 font-marathi text-sm placeholder-gray-400 md:text-base lg:text-lg ${
                locale === "en" ? "font-english" : ""
              }`}
            />
            <button
              type="button"
              className="inline-flex w-7.5 h-7.5 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white cursor-pointer text-3.25 md:w-9 md:h-9 md:text-lg lg:w-10 lg:h-10 lg:rounded-xl lg:text-xl hover:bg-blue-700 transition-colors"
              aria-label={copy.voiceSearch}
              title={copy.voiceSearch}
            >
              🎤
            </button>
          </form>
        </header>

        <aside className="flex items-center gap-2.5 px-4 py-2.5 bg-gradient-to-r from-blue-700 to-blue-900 text-white text-xs font-semibold md:px-6 md:py-3 md:text-sm lg:px-12 lg:py-4 lg:text-base" aria-label="Latest update">
          <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse-custom md:w-2 md:h-2 lg:w-2.5 lg:h-2.5" aria-hidden="true" />
          <span className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap flex-1 md:whitespace-normal">
            {copy.newNotice}
          </span>
          <span className="text-base md:text-lg lg:text-xl" aria-hidden="true">→</span>
        </aside>

        <main className="flex-1 pb-24 md:pb-0 lg:pb-0">
          <section className="pt-4 md:pt-6 lg:pt-8" aria-labelledby="quick-actions">
            <div className="flex items-center justify-between gap-3 px-4 pb-2.5 md:px-6 md:gap-4 md:pb-4 lg:px-12 lg:pb-6">
              <h2 id="quick-actions" className="text-gray-800 text-sm font-black leading-tight md:text-lg lg:text-2xl">
                {copy.quickActions}
              </h2>
              <span className="flex-shrink-0 rounded-full bg-blue-100 px-2 py-0.75 font-english text-xs font-bold text-blue-700 md:px-3 md:py-1 md:text-sm lg:px-4 lg:py-1.5 lg:text-base">
                {stats.newJobs} new
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 px-4 md:grid-cols-3 lg:grid-cols-4 md:gap-4 md:px-6 lg:gap-6 lg:px-12">
              {quickActions.map((action) => (
                <Link
                  href={localizedHref(
                    action.id === "admit-card"
                      ? { type: "all", category: "all" }
                      : { category: action.id },
                  )}
                  className="group relative flex min-h-36 flex-col gap-1.5 overflow-hidden rounded-2xl border-1.5 border-gray-100 bg-white p-4 no-underline transition-all hover:border-blue-200 hover:shadow-xl active:scale-98 md:min-h-40 md:p-5 lg:min-h-48 lg:p-7 lg:rounded-3xl lg:hover:shadow-2xl"
                  key={action.id}
                >
                  <span className={`inline-flex w-10 h-10 items-center justify-center rounded-2.5 font-english text-xl md:w-12 md:h-12 md:text-2xl lg:w-16 lg:h-16 lg:text-4xl lg:rounded-3xl ${getTileIconBg(action.tone)}`} aria-hidden="true">
                    {action.icon}
                  </span>
                  <span className="text-gray-800 font-marathi text-sm font-black leading-tight md:text-base lg:text-lg lg:leading-snug">
                    {action.label[locale]}
                  </span>
                  <span className="text-gray-400 font-english text-xs font-semibold md:text-sm lg:text-base">
                    {action.label.en}
                  </span>
                  <span className={`mt-auto self-start rounded-lg px-2 py-0.75 font-english text-xs font-bold md:px-2.5 md:py-1 lg:px-3 lg:py-1.5 lg:text-sm ${getTileCountBg(action.tone)}`}>
                    {action.helper[locale]}
                  </span>
                  <span className="absolute top-3.5 right-3.5 text-gray-300 text-lg leading-none md:text-xl lg:text-3xl">
                    ›
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <Link href={localizedHref({ category: "govt" })} className="group relative mx-4 my-4 flex items-center gap-3.5 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 to-blue-900 px-4 py-4 text-white no-underline md:mx-6 md:my-6 md:gap-5 md:px-6 md:py-5 lg:mx-12 lg:my-8 lg:gap-8 lg:px-10 lg:py-7 lg:rounded-3xl hover:shadow-2xl transition-shadow">
            <span className="flex-shrink-0 text-4xl md:text-5xl lg:text-7xl" aria-hidden="true">
              🏛️
            </span>
            <span className="grid min-w-0 gap-0.75 flex-1 md:gap-1 lg:gap-2">
              <strong className="text-sm font-black leading-tight md:text-base lg:text-xl">
                {copy.promoTitle}
              </strong>
              <span className="font-english text-xs opacity-82 md:text-sm lg:text-base">
                {copy.promoSub}
              </span>
            </span>
            <span className="ml-auto text-2xl opacity-75 md:text-3xl lg:text-4xl flex-shrink-0">
              ›
            </span>
          </Link>

          <section className="pt-1.5 md:pt-3 lg:pt-6" aria-labelledby="job-filters">
            <div className="flex items-center justify-between gap-3 px-4 pb-2.5 md:px-6 md:gap-4 md:pb-4 lg:px-12 lg:pb-6">
              <h2 id="job-filters" className="text-gray-800 text-sm font-black leading-tight md:text-lg lg:text-xl">
                {copy.filterTitle}
              </h2>
            </div>
            <form action="/" className="flex flex-wrap gap-2 px-4 pb-1 md:px-6 md:gap-3 md:pb-2 lg:px-12 lg:gap-4 lg:pb-4">
              <input type="hidden" name="lang" value={locale} />
              <input type="hidden" name="q" value={filters.q} />
              <input type="hidden" name="category" value={filters.category} />
              <FilterSelect
                label={copy.educationLabel}
                name="education"
                options={options.education}
                value={filters.education}
                locale={locale}
              />
              <FilterSelect
                label={copy.districtLabel}
                name="district"
                options={options.districts}
                value={filters.district}
                locale={locale}
              />
              <FilterSelect
                label={copy.typeLabel}
                name="type"
                options={options.types}
                value={filters.type}
                locale={locale}
              />
              <button className="w-full min-h-11 rounded-lg bg-blue-600 text-white cursor-pointer font-marathi text-sm font-black px-4 py-2.75 transition-all active:bg-blue-700 active:scale-99 md:w-auto md:flex-1 md:min-h-12 md:text-base lg:flex-none lg:min-h-14 lg:px-8 lg:py-3 lg:text-lg lg:rounded-xl hover:bg-blue-700">
                🔍 {copy.filterButton}
              </button>
            </form>
          </section>

          <section aria-labelledby="departments">
            <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-2 md:px-6 md:gap-4 md:pt-6 md:pb-3 lg:px-12 lg:pt-8 lg:pb-4">
              <h2 id="departments" className="text-gray-800 text-sm font-black leading-tight md:text-lg lg:text-xl">
                {copy.browseByDepartment}
              </h2>
              <Link href={localizedHref({ category: "all" })} className="flex-shrink-0 border-0 bg-transparent text-blue-600 font-english text-xs font-black no-underline md:text-sm hover:text-blue-700 lg:text-base">
                {copy.seeAll}
              </Link>
            </div>
            <div className="flex gap-2.5 overflow-x-auto px-4 pb-3 scrollbar-hide md:px-6 md:gap-3 md:pb-4 md:overflow-x-visible md:flex-wrap lg:px-12 lg:gap-4 lg:pb-6" aria-label={copy.browseByDepartment}>
              {departments.map((department) => (
                <Link
                  key={department.id}
                  href={localizedHref({ category: department.id })}
                  className="flex w-19 flex-shrink-0 flex-col items-center gap-1.5 rounded-3xl border-1.5 border-gray-100 bg-white px-2 py-3 text-inherit no-underline transition-all hover:border-blue-200 active:scale-97 md:w-auto md:px-4 md:py-4 lg:px-6 lg:py-5 lg:rounded-2xl hover:shadow-md"
                >
                  <span className="text-2xl md:text-3xl lg:text-4xl" aria-hidden="true">
                    {department.icon}
                  </span>
                  <span className="text-gray-700 font-marathi text-xs font-black leading-tight text-center md:text-sm lg:text-base">
                    {department.label[locale]}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <nav className="flex gap-2 overflow-x-auto px-4 pb-2 scrollbar-hide md:px-6 md:gap-2.5 md:pb-3 md:overflow-x-visible md:flex-wrap lg:px-12 lg:gap-3 lg:pb-6" aria-label="Job categories">
            {options.categories.map((category) => (
              <Link
                key={category.id}
                href={localizedHref({ category: category.id })}
                className={`inline-flex min-h-8.5 flex-shrink-0 items-center justify-center rounded-full px-3.5 py-1.5 font-marathi text-xs font-bold no-underline transition-all md:min-h-9 md:px-4 md:py-2 md:text-sm lg:min-h-10 lg:px-6 lg:py-2.5 lg:text-base lg:rounded-xl ${
                  filters.category === category.id
                    ? "border border-blue-600 bg-blue-600 text-white shadow-md"
                    : "border-1.5 border-gray-200 bg-white text-gray-600 hover:border-blue-300"
                }`}
                aria-current={filters.category === category.id ? "page" : undefined}
              >
                {category.label[locale]}
              </Link>
            ))}
          </nav>

          <section id="latest-jobs" aria-labelledby="latest-jobs-title">
            <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-2 md:px-6 md:gap-4 md:pt-6 md:pb-3 lg:px-12 lg:pt-8 lg:pb-4">
              <h2 id="latest-jobs-title" className="text-gray-800 text-sm font-black leading-tight md:text-lg lg:text-xl">
                {copy.latestJobs}
              </h2>
              <Link href={localizedHref({ category: "all" })} className="flex-shrink-0 border-0 bg-transparent text-blue-600 font-english text-xs font-black no-underline md:text-sm hover:text-blue-700 lg:text-base">
                {copy.seeAll}
              </Link>
            </div>
            {jobs.length > 0 ? (
              <div className="grid grid-cols-1 gap-2.5 px-4 pb-2.5 md:px-6 md:gap-3 md:pb-4 lg:px-12 lg:grid-cols-2 lg:gap-5 lg:pb-6">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} locale={locale} copy={copy} />
                ))}
              </div>
            ) : (
              <div className="grid place-items-center gap-2 px-5 py-10 text-gray-500 text-center md:py-16 lg:py-20">
                <span className="text-4xl md:text-5xl lg:text-6xl" aria-hidden="true">🔎</span>
                <h3 className="text-gray-700 text-base font-black md:text-lg lg:text-xl">{copy.noJobsTitle}</h3>
                <p className="text-sm md:text-base lg:text-lg">{copy.noJobsText}</p>
              </div>
            )}
          </section>
        </main>

        <BottomNavigation items={navItems} />
      </div>
    </div>
  );
}

function FilterSelect({ label, locale, name, options, value }) {
  return (
    <label className="relative min-w-23 flex-1 basis-23">
      <span className="block mb-1 text-gray-500 font-english text-2.5 font-black uppercase tracking-wider">
        {label}
      </span>
      <select name={name} defaultValue={value} className="w-full min-h-10 cursor-pointer appearance-none border-1.5 border-gray-200 rounded-lg outline-0 bg-white text-gray-700 font-marathi text-xs font-bold px-2.5 py-2.25 focus:border-blue-400">
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label[locale]}
          </option>
        ))}
      </select>
      <span className="absolute right-2.25 bottom-2.75 text-gray-400 text-xs pointer-events-none" aria-hidden="true">
        ▼
      </span>
    </label>
  );
}
