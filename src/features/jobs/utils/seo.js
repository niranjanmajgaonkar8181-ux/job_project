import { siteConfig } from "@/src/config/site";

export function createHomePageJsonLd({ jobs }) {
  const siteUrl = siteConfig.url;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteConfig.name,
        alternateName: siteConfig.localName,
        url: siteUrl,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteConfig.name,
        alternateName: siteConfig.localName,
        url: siteUrl,
        inLanguage: ["mr-IN", "en-IN"],
        publisher: { "@id": `${siteUrl}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteUrl}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#latest-jobs`,
        name: "Latest Maharashtra jobs",
        itemListElement: jobs.map((job, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: createJobPostingJsonLd(job, siteUrl),
        })),
      },
    ],
  };
}

function createJobPostingJsonLd(job, siteUrl) {
  return {
    "@type": "JobPosting",
        "@id": `${siteUrl}/jobs/${job.slug}`,
        url: `${siteUrl}/jobs/${job.slug}`,
    title: job.title.en,
    description: `${job.title.en} by ${job.organization}. ${job.vacancies.toLocaleString(
      "en-IN",
    )} posts in ${job.location.en}.`,
    datePosted: job.datePosted,
    validThrough: `${job.lastDate}T23:59:59+05:30`,
    employmentType: job.employmentType,
    hiringOrganization: {
      "@type": "Organization",
      name: job.organization,
      sameAs: siteUrl,
    },
    applicantLocationRequirements: {
      "@type": "Country",
      name: "India",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location.en,
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
  };
}
