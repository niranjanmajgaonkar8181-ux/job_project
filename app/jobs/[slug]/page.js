import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/src/components/seo/json-ld";
import { siteConfig } from "@/src/config/site";
import {
  getAllJobSlugs,
  getJobBySlug,
} from "@/src/features/jobs/services/job-portal-service";
import { getApplicationDateStatus } from "@/src/features/jobs/utils/date";
import { createHomePageJsonLd } from "@/src/features/jobs/utils/seo";

const getDateStatusColor = (tone) => {
  const colorMap = {
    safe: "text-green-600",
    warning: "text-amber-600",
    urgent: "text-red-600",
    expired: "text-red-600",
  };
  return colorMap[tone] || "text-red-600";
};

export async function generateStaticParams() {
  return getAllJobSlugs();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    return {};
  }

  return {
    title: `${job.title.en} - ${job.organizationShort}`,
    description: `${job.vacancies.toLocaleString("en-IN")} posts for ${
      job.title.en
    } in ${job.location.en}. Last date: ${job.lastDate}.`,
    alternates: {
      canonical: `/jobs/${job.slug}`,
    },
    openGraph: {
      title: `${job.title.en} - ${siteConfig.name}`,
      description: `${job.vacancies.toLocaleString("en-IN")} posts in ${
        job.location.en
      }.`,
      url: `/jobs/${job.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${job.title.en} - ${siteConfig.name}`,
      description: `${job.vacancies.toLocaleString("en-IN")} posts in ${
        job.location.en
      }.`,
    },
  };
}

export default async function JobDetailPage({ params }) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const dateStatus = getApplicationDateStatus(job.lastDate, "en-IN");
  const jsonLd = createHomePageJsonLd({ jobs: [job] });

  return (
    <div 
      className="min-h-screen bg-gradient-to-b from-blue-50 via-slate-50 to-blue-50 text-gray-800"
      style={{
        backgroundImage: `radial-gradient(circle at top left, rgba(249, 115, 22, 0.08), transparent 28rem), linear-gradient(180deg, #eaf2ff 0%, #f8fafc 36%, #eef4fb 100%)`
      }}
    >
      <JsonLd data={jsonLd} />
      <main className="relative w-full min-h-screen overflow-x-hidden bg-gray-50 md:shadow-2xl lg:max-w-4xl lg:mx-auto">
        <div className="sticky top-0 z-100 px-4 pt-2.5 pb-2 bg-white border-b border-gray-100 md:px-6 md:pt-4 md:pb-3 lg:px-8">
          <Link href="/" className="inline-flex min-w-0 items-center gap-2 text-inherit no-underline md:gap-3" aria-label={siteConfig.localName}>
            <span className="inline-flex w-8.5 h-8.5 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 text-white font-marathi text-base font-black md:w-10 md:h-10 md:text-lg">
              न
            </span>
            <span className="grid min-w-0 leading-[1.15] md:leading-tight">
              <span className="overflow-hidden text-blue-800 font-marathi text-sm font-black truncate md:text-base">
                {siteConfig.localName}
              </span>
              <span className="overflow-hidden text-gray-500 font-english text-xs font-medium truncate md:text-sm">
                {siteConfig.name}
              </span>
            </span>
          </Link>
        </div>

        <article className="flex flex-col gap-2.5 px-4 py-4.5 md:px-6 md:py-6 lg:px-8 lg:py-8">
          <section className="overflow-hidden rounded-2xl border-1.5 border-gray-100 bg-white px-3.5 py-3.5 md:px-4 md:py-4 lg:px-6 lg:py-6" aria-labelledby="job-detail-title">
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
                      ✓ Verified
                    </span>
                  ) : null}
                </p>
                <h1 id="job-detail-title" className="overflow-hidden text-gray-800 font-marathi text-sm font-black leading-tight text-ellipsis md:text-base md:line-clamp-2 lg:text-lg">
                  {job.title.mr}
                </h1>
              </div>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed md:text-base lg:text-lg lg:leading-relaxed">
              {job.organization} is accepting applications for {job.title.en}.
              This mock detail page is server-rendered and ready to be connected
              to a database-backed job record later.
            </p>

            <dl className="flex flex-wrap gap-1.25 mt-3.5 md:gap-2 md:mt-4 lg:gap-3 lg:mt-5">
              <div className="inline-flex items-center gap-0.75 rounded bg-blue-50 px-2 py-0.75 font-english text-2.75 font-bold text-blue-700 md:px-2.5 md:py-1 md:text-xs lg:px-3 lg:py-1.25 lg:text-sm">
                <dt>👥</dt>
                <dd>{job.vacancies.toLocaleString("en-IN")} Posts</dd>
              </div>
              <div className="inline-flex items-center gap-0.75 rounded bg-gray-100 px-2 py-0.75 font-english text-2.75 font-bold text-gray-600 md:px-2.5 md:py-1 md:text-xs lg:px-3 lg:py-1.25 lg:text-sm">
                <dt>📍</dt>
                <dd>{job.location.en}</dd>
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

            <footer className="flex items-center justify-between gap-2.5 border-t border-gray-100 mt-2.5 pt-2.5 md:gap-3 md:mt-3 md:pt-3 lg:gap-4 lg:mt-4 lg:pt-4">
              <div className="grid gap-0.25 md:gap-0.5">
                <span className="text-gray-400 font-english text-2.5 font-bold md:text-xs lg:text-sm">
                  Last Date to Apply
                </span>
                <time
                  dateTime={job.lastDate}
                  className={`font-english text-xs font-black md:text-2 lg:text-xs ${getDateStatusColor(dateStatus.tone)}`}
                >
                  {dateStatus.label}
                </time>
              </div>
              <Link href="/" className="inline-flex min-h-8.75 items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-white font-marathi text-xs font-black no-underline transition-all active:bg-blue-700 active:scale-97 md:min-h-9 md:px-5 md:py-2.5 md:text-sm lg:px-6 lg:py-3">
                Back Home
              </Link>
            </footer>
          </section>
        </article>
      </main>
    </div>
  );
}
