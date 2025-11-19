// export default function dateFormat(dueDate, format) {
//   // Guard against missing task or date
//   if (!dueDate) return "";

//   const dateObj = new Date(dueDate);
//   if (isNaN(dateObj)) return ""; // invalid date

//   const isoDate = dateObj.toISOString().split("T")[0];

//   return format ? formatDate(isoDate) : isoDate;
// }
// function formatDate(dateString) {
//   if (!dateString) return "";
//   const d = new Date(dateString);
//   if (isNaN(d)) return "";

//   const day = String(d.getDate()).padStart(2, "0");
//   const month = String(d.getMonth() + 1).padStart(2, "0");
//   const year = d.getFullYear();

//   return `${day}-${month}-${year}`;
// }

export default function dateFormat(inputDate, formatted = false) {
  if (!inputDate) return "";

  // Extract just YYYY-MM-DD
  const iso = inputDate.split("T")[0];

  if (!formatted) return iso;

  // Manual format (no timezone nonsense)
  const [year, month, day] = iso.split("-");
  return `${day}-${month}-${year}`;
}
