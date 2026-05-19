/**
 * Formats an ISO date string to "DD MMM YYYY"
 * Example: 2026-02-24T... => 24 Feb 2026
 */
export const formatDate = (dateString: string | null | undefined): string => {
  if (!dateString) return "N/A";

  const date = new Date(dateString);
  
  // Check if date is valid
  if (isNaN(date.getTime())) return "Invalid Date";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",   // "02" or "24"
    month: "short",   // "Feb"
    year: "numeric",  // "2026"
  }).format(date);
};