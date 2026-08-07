import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import api from "../../../api/axios";
import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router";
export default function TaskListCrud({ text }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [listItem, setListItem] = useState("");
  const navigate = useNavigate();
  const params = useParams();
  const listId = params.listId;
  useEffect(() => {
    async function getTaskList() {
      if (listId) {
        const response = await api.get(`/api/task-lists/${listId}`);
        const data = response.data;
        setListItem(data);
        setTitle(data.title);
        setDescription(data.description);
      }
    }
    getTaskList();
  }, []);
  async function taskListCrud(formData) {
    if (listItem.id) {
      await api.put(`/api/task-lists/${listId}`, {
        ...listItem,
        title: formData.get("title"),
        description: formData.get("description"),
      });

      // setTaskList((prev) =>
      //   prev.map((item) => (item.id == listItem.id ? response.data : item))
      // );
    } else {
      await api.post("/api/task-lists", {
        title: formData.get("title"),
        description: formData.get("description"),
      });
    }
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
        <button type="submit" className="bg-bbg rounded-md w-2/5 h-10 text-ptc">
          {text}
        </button>
      </form>
    </div>
  );
}
