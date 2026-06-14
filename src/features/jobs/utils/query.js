const DEFAULT_FILTERS = {
  lang: "mr",
  q: "",
  category: "all",
  education: "all",
  district: "all",
  type: "all",
};

export function getFirstParam(value) {
  if (Array.isArray(value)) {
    return value[0] || "";
  }

  return value || "";
}

export function normalizePortalFilters(searchParams = {}) {
  return {
    lang: getFirstParam(searchParams.lang) === "en" ? "en" : "mr",
    q: getFirstParam(searchParams.q).trim(),
    category: getFirstParam(searchParams.category) || DEFAULT_FILTERS.category,
    education: getFirstParam(searchParams.education) || DEFAULT_FILTERS.education,
    district: getFirstParam(searchParams.district) || DEFAULT_FILTERS.district,
    type: getFirstParam(searchParams.type) || DEFAULT_FILTERS.type,
  };
}

export function createPortalHref(currentFilters, overrides = {}) {
  const nextFilters = { ...DEFAULT_FILTERS, ...currentFilters, ...overrides };
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(nextFilters)) {
    if (!value || value === DEFAULT_FILTERS[key]) {
      continue;
    }

    params.set(key, value);
  }

  const query = params.toString();
  return query ? `/?${query}` : "/";
}
