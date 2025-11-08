import { faBars } from "@fortawesome/free-solid-svg-icons/faBars";
import { faEllipsisVertical } from "@fortawesome/free-solid-svg-icons/faEllipsisVertical";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useNavigate } from "react-router";
import TaskListCrud from "./taskLists/TaskListCrud";
import { Fragment } from "react";

export default function HomePage({ taskList }) {
  console.log(taskList);
  const navigate = useNavigate();
  return (
    <div className="flex justify-center items-start flex-col gap-4 w-1/3 h-56">
      <h1 className="text-ptc text-xl font-bold">My Home Page</h1>
      <button
        className="bg-bbg rounded-md w-full min-h-10 text-stc"
        onClick={() => navigate("/new-task-list")}
      >
        + Create New Task List
      </button>

      {taskList.map((listItem, index) => (
        <div
          key={index}
          className="flex flex-col gap-4 bg-sbg w-96 m-2  rounded-md p-4 hover:cursor-pointer"
          onClick={() => navigate(`/task-list/${index}`)}
        >
          <h2 className="flex items-center gap-4 text-ptc font-semibold">
            <FontAwesomeIcon
              icon={(faEllipsisVertical, faBars)}
              className="text-stc"
            />
            {listItem.title}
          </h2>
          <p className="text-stc">{listItem.count} tasks</p>

          <div className="h-3 bg-stc w-full rounded-md self-center">
            <div
              className="h-3 bg-bbg rounded-md"
              style={{ width: `${listItem.progress}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}
