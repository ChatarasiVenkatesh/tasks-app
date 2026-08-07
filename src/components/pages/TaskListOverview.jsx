import { faBars, faEllipsisVertical } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router";
import progress from "../../progress";
import api from "../../../api/axios";
export default function TaskListOverview({ listItem }) {
  const navigate = useNavigate();
  async function getTaskList() {
    await api.get(`/api/task-lists/${listItem.id}`);
    navigate(`/task-lists/${listItem.id}`);
  }

  return (
    <div
      key={listItem.id}
      className="flex flex-col gap-4 bg-sbg w-96 m-2  rounded-md p-4 hover:cursor-pointer "
      onClick={() => getTaskList()}
    >
      <h2 className=" flex items-center gap-4 text-ptc font-semibold">
        <FontAwesomeIcon
          icon={(faEllipsisVertical, faBars)}
          className="text-stc"
        />
        {listItem.title}
        <p className="ml-auto text-stc">
          {progress(listItem.tasks) === 100 ? "Completed" : "Pending..."}
        </p>
      </h2>

      <p className="text-stc ">{listItem.tasks?.length} tasks</p>

      <div className="h-3 bg-stc w-full rounded-md self-center">
        <div
          className="h-3 bg-bbg rounded-md"
          style={{ width: `${progress(listItem.tasks)}%` }}
        ></div>
      </div>
    </div>
  );
}
