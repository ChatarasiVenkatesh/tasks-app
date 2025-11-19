export default function progress(tasksArray) {
  if (!Array.isArray(tasksArray) || tasksArray.length === 0) return 0;
  let status_count = tasksArray.filter(
    (task) => task.status === "CLOSED"
  ).length;

  return (status_count / tasksArray.length) * 100;
}
