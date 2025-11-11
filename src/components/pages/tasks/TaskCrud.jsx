import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import PrioritySelector from "./PrioritySelector";
import { v4 as uuidv4 } from "uuid";
import dateFormat from "../../../date";
export default function TaskCrud({ text, taskList, setTaskList }) {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState("HIGH");
  const params = useParams();
  const index = Number(params.index);
  const id = params.taskId;
  const navigate = useNavigate();

  useEffect(() => {
    if (index >= 0 && id) {
      const task = taskList[index].tasks.find((i) => i.id === id);
      if (task) {
        setTaskTitle(task.title || "");
        setTaskDescription(task.description || "");
        setPriority(task.priority || "");
        if (task.date) setDate(dateFormat(task, false));
        else setDate("");
      }
    }
  }, []);
  function taskCrud(formData) {
    setTaskList((prev) =>
      prev.map((ListItem, i) => {
        if (i != index) return { ListItem };
        if (id)
          return {
            ...ListItem,
            tasks: ListItem.tasks.map((task) =>
              task.id == id
                ? {
                    ...task,
                    title: formData.get("title"),
                    description: formData.get("description"),
                    date: formData.get("date"),
                    priority,
                  }
                : task
            ),
          };
        else
          return {
            ...ListItem,
            tasks: [
              ...ListItem.tasks,
              {
                id: uuidv4(),
                title: formData.get("title"),
                description: formData.get("description"),
                date: formData.get("date"),
                priority,

                status: "OPEN",
              },
            ],

            count: ListItem.tasks.length + 1,
          };
      })
    );

    console.log(taskList);
    navigate(-1);
  }
  return (
    <div className="flex justify-center items-start flex-col gap-4 w-1/3 h-56 ">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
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
            name="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="bg-transparent w-full focus:outline-none"
            required
          />
        </div>
        <PrioritySelector priority={priority} setPriority={setPriority} />

        <button
          type="submit"
          className="bg-bbg rounded-md w-2/5 h-10 text-slate-300"
        >
          {text}
        </button>
      </form>
    </div>
  );
}
