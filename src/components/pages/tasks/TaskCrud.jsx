import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import PrioritySelector from "./PrioritySelector";
import { v4 as uuidv4 } from "uuid";
export default function TaskCrud({ text, taskList, setTaskList }) {
  const params = useParams();
  const [priority, setPriority] = useState("High");
  const navigate = useNavigate();
  function taskCrud(formData) {
    console.log(taskList);
    setTaskList((prev) =>
      prev.map((ListItem, i) =>
        i == params.index
          ? {
              ...ListItem,
              tasks: [
                ...ListItem.tasks,
                {
                  id: uuidv4(),
                  title: formData.get("title"),
                  description: formData.get("description"),
                  date: formData.get("date"),
                  priority,
                  dueDate: "2030-12-01T08:00:00",
                  status: "OPEN",
                },
              ],
              count: ListItem.tasks.length + 1,
            }
          : ListItem
      )
    );
    //   {
    //     title: formData.get("title"),
    //     description: formData.get("description"),
    //     date: formData.get("date"),
    //     priority,
    //   },
    // );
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
