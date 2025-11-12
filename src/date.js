export default function dateFormat(task, format) {
  // Guard against missing task or date
  if (!task || !task.date) return "";

  const dateObj = new Date(task.date);
  if (isNaN(dateObj)) return ""; // invalid date

  const isoDate = dateObj.toISOString().split("T")[0];

  return format ? formatDate(isoDate) : isoDate;
}
function formatDate(dateString) {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (isNaN(d)) return "";

  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${day}-${month}-${year}`;
}
