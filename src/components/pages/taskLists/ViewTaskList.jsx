import { useNavigate, useParams } from "react-router";
import TaskDetails from "./TaskDetails";
import TaskListHeader from "./TaskListHeader";
import progress from "../../../progress";
import { useEffect, useState } from "react";
import api from "../../../api/axios";
export default function ViewTaskList() {
  const [listItem, setListItem] = useState({});
  const params = useParams();
  const listId = params.listId;

  useEffect(() => {
    async function getListItem() {
      const response = await api.get(`/api/task-lists/${listId}`);
      setListItem(response.data);
    }
    getListItem();
  }, []);
  const navigate = useNavigate();
  async function deleteTaskList() {
    await api.delete(`/api/task-lists/${listItem.id}`);
    navigate("/");
  }
  return (
    <div className="flex justify-center items-start flex-col gap-4 w-fit h-56 ">
      <TaskListHeader listItem={listItem} />
      <div className="h-3 bg-sbg w-full rounded-md visible">
        <div
          className="h-3 bg-bbg rounded-md"
          style={{
            width: `${listItem.tasks ? progress(listItem.tasks) : 0}%`,
          }}
        ></div>
      </div>
      <button
        className="bg-sbg rounded-md w-full min-h-10 text-stc"
        onClick={() => {
          navigate(`/task-list/${params.listId}/new-task`);
        }}
      >
        + Add
      </button>
      <div className="text-ptc p-5 border bg-sbg w-full rounded-lg">
        <TaskDetails setListItem={setListItem} />
      </div>
      <button
        className="text-ptc bg-red-600 p-2 rounded-lg self-end"
        onClick={deleteTaskList}
      >
        - Delete TaskList
      </button>
    </div>
  );
}
