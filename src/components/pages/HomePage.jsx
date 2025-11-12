import { useNavigate, useParams } from "react-router";

import TaskListOverview from "./TaskListOverview";
import { useEffect } from "react";
import axios from "axios";

export default function HomePage({ taskList, setTaskList }) {
  const navigate = useNavigate();

  useEffect(() => {
    async function getTaskList() {
      const response = await axios.get("/api/task-lists");
      setTaskList(response.data);
    }
    getTaskList();
  }, []);
  return (
    <div className="flex justify-center items-start flex-col gap-4 w-1/3 h-56">
      <h1 className="text-ptc text-xl font-bold">My Home Page</h1>
      <button
        className="bg-bbg rounded-md w-full min-h-10 text-stc"
        onClick={() => navigate("/new-task-list")}
      >
        + Create New Task List
      </button>
      {console.log("home", taskList)}
      {taskList.map((listItem, index) => (
        <div key={listItem.id}>
          <TaskListOverview listItem={listItem} index={index} />
        </div>
      ))}
    </div>
  );
}
