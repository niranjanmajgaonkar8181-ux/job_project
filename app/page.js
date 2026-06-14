import { JsonLd } from "@/src/components/seo/json-ld";
import { JobPortalPage } from "@/src/features/jobs/components/job-portal-page";
import { getJobPortalHomePage } from "@/src/features/jobs/services/job-portal-service";
import { createHomePageJsonLd } from "@/src/features/jobs/utils/seo";

export default async function HomePage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const model = await getJobPortalHomePage(resolvedSearchParams);
  const jsonLd = createHomePageJsonLd(model);

  return (
    <>
      <JsonLd data={jsonLd} />
      <JobPortalPage model={model} />
    </>
  );
}
