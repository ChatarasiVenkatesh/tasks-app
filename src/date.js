export default function dateFormat(task, format) {
  const date = format
    ? formatDate(new Date(task.date).toISOString().split("T")[0])
    : new Date(task.date).toISOString().split("T")[0];
  return date;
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
