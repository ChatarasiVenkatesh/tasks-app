import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { v4 as uuidv4 } from "uuid";
export default function TaskListCrud({ text, taskList, setTaskList }) {
  const params = useParams();

  const Navigate = useNavigate();

  function taskListCrud(formData) {
    setTaskList((prev) => [
      ...prev,
      {
        id: uuidv4(),
        title: formData.get("title"),
        description: formData.get("description"),
        tasks: [],
        count: 0,
      },
    ]);
    Navigate("/");
  }
  return (
    <div className="flex justify-center items-start flex-col gap-4 w-1/3 h-56 ">
      <div className="flex items-center gap-4">
        <button
          onClick={() => Navigate(-1)}
          className=" border border-stc text-stc rounded-md px-8 py-2"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h1 className="text-ptc text-xl font-bold">{text}</h1>
      </div>
      <form action={taskListCrud} className="flex flex-col gap-4 w-full">
        <div className="bg-sbg rounded-md text-stc p-3">
          Title
          <br />
          <input
            type="text"
            name="title"
            placeholder="Enter task list title "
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
            placeholder="Enter task list description (Optional)"
            className="bg-transparent w-full focus:outline-none"
          ></textarea>
        </div>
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
