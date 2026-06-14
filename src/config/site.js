export const siteConfig = {
  name: "Nokari Maharashtra",
  localName: "नोकरी महाराष्ट्र",
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  description:
    "Find latest Maharashtra government jobs, private jobs, admit cards, results, and district-wise recruitment updates in Marathi and English.",
  locale: "mr-IN",
  alternateLocale: "en-IN",
  socialHandle: "@nokarimaharashtra",
};

function normalizeSiteUrl(value) {
  const fallback = "https://nokarimaharashtra.example";
  const candidate = value || fallback;

  try {
    return new URL(candidate).origin;
  } catch {
    return fallback;
  }
}
