import { cache } from "react";
import {
  categoryOptions,
  departments,
  districtOptions,
  educationOptions,
  jobPostings,
  portalCopy,
  quickActions,
  supportedLocales,
  typeOptions,
} from "@/src/features/jobs/data/job-portal.mock";
import { normalizePortalFilters } from "@/src/features/jobs/utils/query";

export const getJobPortalHomePage = cache(async function getJobPortalHomePage(
  searchParams = {},
) {
  const filters = normalizePortalFilters(searchParams);
  const locale = supportedLocales.includes(filters.lang) ? filters.lang : "mr";
  const filteredJobs = filterJobs(jobPostings, filters);
  const totalVacancies = filteredJobs.reduce((sum, job) => sum + job.vacancies, 0);

  return {
    locale,
    copy: portalCopy[locale],
    filters,
    options: {
      categories: categoryOptions,
      education: educationOptions,
      districts: districtOptions,
      types: typeOptions,
    },
    departments,
    quickActions,
    jobs: filteredJobs,
    stats: {
      totalJobs: filteredJobs.length,
      totalVacancies,
      newJobs: filteredJobs.filter((job) => job.isNew).length,
    },
  };
});

export const getAllJobSlugs = cache(async function getAllJobSlugs() {
  return jobPostings.map((job) => ({ slug: job.slug }));
});

export const getJobBySlug = cache(async function getJobBySlug(slug) {
  return jobPostings.find((job) => job.slug === slug) || null;
});

function filterJobs(jobs, filters) {
  const query = filters.q.toLowerCase();

  return jobs.filter((job) => {
    const matchesQuery =
      !query ||
      [
        job.organization,
        job.organizationShort,
        job.title.mr,
        job.title.en,
        job.location.mr,
        job.location.en,
        job.education,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

    const matchesCategory =
      filters.category === "all" || job.categoryKeys.includes(filters.category);
    const matchesEducation =
      filters.education === "all" || job.educationKeys.includes(filters.education);
    const matchesDistrict =
      filters.district === "all" || job.districts.includes(filters.district);
    const matchesType = filters.type === "all" || job.typeKeys.includes(filters.type);

    return (
      matchesQuery &&
      matchesCategory &&
      matchesEducation &&
      matchesDistrict &&
      matchesType
    );
  });
}
