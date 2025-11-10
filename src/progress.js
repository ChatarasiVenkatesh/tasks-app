export default function progress(tasksArray) {
  let status_count = tasksArray.filter((task) => task.status === "DONE").length;

  return (status_count / tasksArray.length) * 100;
}
