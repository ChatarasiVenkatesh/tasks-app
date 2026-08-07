import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import PrioritySelector from "./PrioritySelector";
import dateFormat from "../../../date";
import api from "../../../api/axios";
export default function TaskCrud({ text }) {
  const [taskItem, setTaskItem] = useState({});
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const params = useParams();
  const listId = params.listId;
  const taskId = params.taskId;
  const navigate = useNavigate();
  useEffect(() => {
    if (taskId) {
      async function getTask() {
        const response = await api.get(
          `/api/task-lists/${listId}/tasks/${taskId}`,
        );
        const data = response.data;
        setTaskItem(data);
        setTaskTitle(data.title || "");
        setTaskDescription(data.description || "");
        setPriority(data.priority || "");
        setDueDate(dateFormat(data.dueDate));
      }
      getTask();
    }
  }, []);
  async function taskCrud(formData) {
    if (taskItem.id) {
      await api.put(`/api/task-lists/${listId}/tasks/${taskId}`, {
        ...taskItem,
        title: formData.get("title"),
        description: formData.get("description"),
        dueDate: formData.get("dueDate")
          ? `${formData.get("dueDate").slice(-10)}T00:00:00`
          : null,
        priority,
      });
    } else {
      await api.post(`/api/task-lists/${listId}/tasks`, {
        title: formData.get("title"),
        description: formData.get("description"),
        dueDate: formData.get("dueDate")
          ? `${formData.get("dueDate").slice(-10)}T00:00:00`
          : null,
        priority,
      });
    }
    navigate(-1);
  }
  return (
    <div className="flex justify-center items-start flex-col gap-4 w-1/3 h-56 ">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/")}
          className=" border border-stc text-stc rounded-md px-8 py-2"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h1 className="text-ptc text-xl font-bold">{text}</h1>
      </div>
      <form action={taskCrud} className="flex flex-col gap-4 w-full">
        <div className="bg-sbg rounded-md text-stc p-3">
          Title
          <br />
          <input
            type="text"
            name="title"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="Enter task title "
            className="bg-transparent w-full focus:outline-none"
            required
          />
        </div>
        <div className="bg-sbg rounded-md text-stc p-3">
          Description
          <br />
          <textarea
            name="description"
            id="description"
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            placeholder="Enter task description (Optional)"
            className="bg-transparent w-full focus:outline-none"
          ></textarea>
        </div>
        <div className="bg-sbg rounded-md text-stc p-3">
          Due date(optional)
          <br />
          <input
            type="date"
            name="dueDate"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="bg-transparent w-full focus:outline-none"
          />
        </div>
        <PrioritySelector priority={priority} setPriority={setPriority} />

        <button type="submit" className="bg-bbg rounded-md w-2/5 h-10 text-ptc">
          {text}
        </button>
      </form>
    </div>
  );
}
