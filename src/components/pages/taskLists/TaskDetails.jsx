import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { Fragment, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import dateFormat from "../../../date";
import api from "../../../api/axios";
export default function TaskDetails({ setListItem }) {
  const params = useParams();
  const listId = params.listId;
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    async function getTasks() {
      await api
        .get(`/api/task-lists/${params.listId}/tasks`)
        .then((response) => setTasks(response.data));
    }
    getTasks();
  }, []);
  async function statusChange(task) {
    if (task.id) {
      const response = await api.put(
        `/api/task-lists/${params.listId}/tasks/${task.id}`,
        {
          ...task,
          status: `${task.status === "CLOSED" ? "OPEN" : "CLOSED"}`,
        },
      );
      setTasks((prev) =>
        prev.map((item) => (item.id == task.id ? response.data : item)),
      );
      setListItem((prev) => {
        return {
          ...prev,
          tasks: prev.tasks.map((item) =>
            item.id == task.id ? response.data : item,
          ),
        };
      });
    }
  }
  async function deleteTask(id) {
    await api.delete(`/api/task-lists/${listId}/tasks/${id}`);
    navigate(0);
  }

  return (
    <>
      <ul className="grid grid-cols-5 gap-2 p-3 place-items-center">
        <li>Completed</li>
        <li>Title</li>
        <li>Priority</li>
        <li>Due Date</li>
        <li>Actions</li>
      </ul>
      {tasks?.map((task) => (
        <Fragment key={task.id}>
          <hr />
          <div className="grid grid-cols-5 m-2 gap-2 p-3 place-items-center">
            <input
              type="checkbox"
              name="status"
              id="status"
              checked={task.status === "CLOSED"}
              onChange={() => statusChange(task)}
              className=" appearance-none  border-2 border-stc w-5 h-5 p-2 rounded-md checked:bg-bbg  relative
    before:content-['✔︎'] before:absolute before:text-white before:text-sm before:inset-0 before:flex before:items-center before:justify-center
    checked:before:opacity-100 before:opacity-0
    transition-all duration-200 cursor-pointer"
            />

            <span>{task.title}</span>
            <span>{task.priority}</span>
            <span>{dateFormat(task.dueDate, true)}</span>
            <span className="flex gap-2">
              <FontAwesomeIcon
                icon={faPenToSquare}
                onClick={() =>
                  navigate(`/task-list/${params.listId}/edit-task/${task.id}`)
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
