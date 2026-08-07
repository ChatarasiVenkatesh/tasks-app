import { useNavigate } from "react-router";

import TaskListOverview from "./TaskListOverview";
import { Fragment, useEffect } from "react";
import api from "../../../api/axios";

export default function HomePage({ taskList, setTaskList }) {
  const navigate = useNavigate();

  useEffect(() => {
    async function getTaskList() {
      const response = await api.get("/api/task-lists");
      setTaskList(response.data);
    }
    getTaskList();
  }, []);
  return (
    <div className="flex justify-center items-start flex-col gap-4 w-1/3 h-max ">
      <h1 className="text-ptc text-xl font-bold">My Home Page</h1>
      <button
        className="bg-bbg rounded-md w-full min-h-10 text-ptc"
        onClick={() => navigate("/new-task-list")}
      >
        + Create New Task List
      </button>
      <div>
        {taskList.map((listItem) => (
          <Fragment key={listItem.id}>
            <TaskListOverview listItem={listItem} />
          </Fragment>
        ))}
      </div>
    </div>
  );
}
