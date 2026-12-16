export function formatClosingTime(time, { showMinutes = true } = {}) {
  if (!time) return "";
  const [hour, minute] = time.split(":").map(Number);
  const suffix = hour >= 12 ? "pm" : "am";
  const hour12 = hour % 12 || 12;

  return showMinutes && minute
    ? `${hour12}:${String(minute).padStart(2, "0")}${suffix}`
    : `${hour12}${suffix}`;
}

export function formatTimeAgo(date, { showMinutes = false } = {}) {
  if (showMinutes) {
    const minutes = Math.floor((Date.now() - new Date(date)) / 60000);
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  }

  const hours = Math.floor((Date.now() - new Date(date)) / 3600000);
  if (hours < 1) return "less than 1h ago";
  return `${hours}h ago`;
}
