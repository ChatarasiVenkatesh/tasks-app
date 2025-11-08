import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import PrioritySelector from "./PrioritySelector";

export default function TaskCrud({ text, taskList, setTaskList }) {
  const [priority, setPriority] = useState("High Priority");
  const navigate = useNavigate();
  function taskCrud(formData) {
    setTaskList((prev) => [
      ...prev,
      {
        title: formData.get("title"),
        description: formData.get("description"),
        date: formData.get("date"),
        priority,
      },
    ]);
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
