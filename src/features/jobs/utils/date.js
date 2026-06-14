const DAY_IN_MS = 1000 * 60 * 60 * 24;

export function getApplicationDateStatus(dateString, locale = "en-IN") {
  const today = startOfDay(new Date());
  const lastDate = startOfDay(new Date(dateString));
  const daysLeft = Math.ceil((lastDate.getTime() - today.getTime()) / DAY_IN_MS);
  const formatted = new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: daysLeft > 30 ? "2-digit" : undefined,
  }).format(lastDate);

  if (daysLeft < 0) {
    return { tone: "expired", label: "Expired" };
  }

  if (daysLeft <= 10) {
    return { tone: "urgent", label: `${daysLeft} days left` };
  }

  if (daysLeft <= 30) {
    return { tone: "warning", label: formatted };
  }

  return { tone: "safe", label: formatted };
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
