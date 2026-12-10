/** Format date in Japanese locale in JST (e.g. 2026年8月24日) */
export const getFormattedDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("ja-JP", {
        timeZone: "Asia/Tokyo",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
