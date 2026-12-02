/** Format date in Japanese locale (e.g. 2026年8月24日) */
export const getFormattedDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("ja-JP", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
