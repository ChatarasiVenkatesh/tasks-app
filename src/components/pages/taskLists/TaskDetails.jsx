import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { Fragment } from "react";
import { useNavigate, useParams } from "react-router";
import dateFormat from "../../../date";

export default function TaskDetails({ taskList, setTaskList }) {
  const params = useParams();
  const navigate = useNavigate();
  const index = Number(params.index);
  function statusChange(taskId) {
    setTaskList((prev) =>
      prev.map((listItem) =>
        listItem.id === prev[Number(params.index)].id
          ? {
              ...listItem,
              tasks: listItem.tasks.map((task) =>
                task.id === taskId
                  ? {
                      ...task,
                      status: task.status === "DONE" ? "OPEN" : "DONE",
                    }
                  : task
              ),
            }
          : listItem
      )
    );
  }
  function deleteTask(id) {
    setTaskList((prev) =>
      prev.map((listItem, index) => {
        if (index != params.index) {
          return listItem;
        } else {
          return {
            ...listItem,
            tasks: listItem.tasks.filter((task) => task.id != id),
          };
        }
      })
    );
  }

  return (
    <>
      <ul className="grid grid-cols-5 gap-2 p-3 place-items-center">
        <li>Completed</li>
        <li>Title</li>
        <li>Priority</li>
        <li>Due</li>
        <li>Actions</li>
      </ul>
      {taskList[index].tasks.map((task) => (
        <Fragment key={task.id}>
          <hr />
          <div className="grid grid-cols-5 m-2 gap-2 p-3 place-items-center">
            <input
              type="checkbox"
              name="status"
              id="status"
              checked={task.status === "DONE"}
              onChange={() => statusChange(task.id)}
              className=" appearance-none  border-2 border-sbg w-5 h-5 p-2 rounded-md checked:bg-bbg  relative
    before:content-['✔︎'] before:absolute before:text-white before:text-sm before:inset-0 before:flex before:items-center before:justify-center
    checked:before:opacity-100 before:opacity-0
    transition-all duration-200 cursor-pointer"
            />

            <span>{task.title}</span>
            <span>{task.priority}</span>
            <span>{dateFormat(task, true)}</span>
            <span className="flex gap-2">
              <FontAwesomeIcon
                icon={faPenToSquare}
                onClick={() =>
                  navigate(`/task-list/${index}/edit-task/${task.id}`)
                }
                className=" hover:cursor-pointer border border-stc text-stc rounded-xl px-4 py-2 "
              />
              <FontAwesomeIcon
                icon={faTrash}
                onClick={() => deleteTask(task.id)}
                className="hover:cursor-pointer border border-stc text-stc rounded-xl px-4 py-2 "
              />
            </span>
          </div>
        </Fragment>
      ))}
    </>
  );
}
