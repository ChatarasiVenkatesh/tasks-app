import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { Fragment } from "react";
import { useParams } from "react-router";

export default function TaskDetails({ taskList, setTaskList }) {
  const params = useParams();
  return (
    <>
      <ul className="grid grid-cols-5 gap-2 p-3">
        <li>Completed</li>
        <li>Title</li>
        <li>Priority</li>
        <li>Due</li>
        <li>Actions</li>
      </ul>
      {taskList[params.index].tasks.map((task) => (
        <Fragment key={task.id}>
          <hr />
          <div className="grid grid-cols-5  m-2 gap-2 p-3">
            <span>
              <input
                type="checkbox"
                name="completed"
                id="completed"
                className=" bg-black border"
              />
            </span>
            <span>{task.title}</span>
            <span>{task.priority}</span>
            <span>{task.dueDate}</span>
            <span className="flex gap-2">
              <FontAwesomeIcon
                icon={faPenToSquare}
                className=" border border-stc text-stc rounded-xl px-4 py-2 "
              />
              <FontAwesomeIcon
                icon={faTrash}
                className=" border border-stc text-stc rounded-xl px-4 py-2 "
              />
            </span>
          </div>
        </Fragment>
      ))}
    </>
  );
}
