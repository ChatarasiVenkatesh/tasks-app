export default function dateFormat(task) {
  return new Date(task.date).toISOString().split("T")[0];
}
