import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";

import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router";
import { v4 as uuidv4 } from "uuid";
export default function TaskListCrud({ text, taskList, setTaskList }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const Navigate = useNavigate();
  const params = useParams();
  const index = Number(params.index);
  console.log(params.index);
  useEffect(() => {
    if (index >= 0) {
      setTitle(taskList[index].title);
      setDescription(taskList[index].description);
    } else {
      setTitle("");
      setDescription("");
    }
  }, [index, taskList]);
  async function taskListCrud(formData) {
    await axios
      .post("/api/task-lists", {
        title: formData.get("title"),
        description: formData.get("description"),
      })
      .then((response) => console.log(response.data));
    // setTaskList((prev) => {
    //   return index >= 0
    //     ? prev.map((listItem, i) =>
    //         i === index
    //           ? {
    //               ...listItem,
    //               title: formData.get("title"),
    //               description: formData.get("description"),
    //             }
    //           : listItem
    //       )
    //     : [
    //         ...prev,
    //         {
    //           id: uuidv4(),
    //           title: formData.get("title"),
    //           description: formData.get("description"),
    //           tasks: [],
    //           count: 0,
    //           progress: 0,
    //         },
    //       ];
    // });
    Navigate(-1);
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
            value={title}
            onChange={(e) => setTitle(e.target.value)}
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
            value={description}
            onChange={(e) => setDescription(e.target.value)}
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
