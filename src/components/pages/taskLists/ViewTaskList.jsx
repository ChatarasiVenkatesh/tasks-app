import { useNavigate, useParams } from "react-router";
import TaskDetails from "./TaskDetails";
import TaskListHeader from "./TaskListHeader";
import progress from "../../../progress";
export default function ViewTaskList({ taskList, setTaskList }) {
  const params = useParams();
  const index = Number(params.index);

  const navigate = useNavigate();
  function deleteTaskList() {
    setTaskList((prev) => prev.filter((_, index) => index != params.index));
    navigate("/");
  }
  return (
    <div className="flex justify-center items-start flex-col gap-4 w-fit h-56 ">
      <TaskListHeader taskList={taskList} />
      <div className="h-3 bg-sbg w-full rounded-md visible">
        <div
          className="h-3 bg-bbg rounded-md"
          style={{
            width: `${progress(taskList[index].tasks)}%`,
          }}
        ></div>
      </div>
      <button
        className="bg-sbg rounded-md w-full min-h-10 text-stc"
        onClick={() => {
          navigate(`/task-list/${params.index}/new-task`);
        }}
      >
        + Add
      </button>
      <div className="text-stc p-5 border bg-slate-800 w-full rounded-lg">
        <TaskDetails taskList={taskList} setTaskList={setTaskList} />
      </div>
      <button
        className="text-ptc bg-red-600 p-2 rounded-lg self-end"
        onClick={deleteTaskList}
      >
        - Delete TaskList
      </button>
    </div>
  );
}
