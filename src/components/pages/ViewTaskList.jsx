import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons/faPenToSquare";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link, useNavigate, useParams } from "react-router";
import TaskDetails from "./TaskDetails";

export default function ViewTaskList({ taskList, setTaskList }) {
  const params = useParams();
  const navigate = useNavigate();
  function deleteTaskList() {
    setTaskList((prev) => prev.filter((_, index) => index != params.index));
    navigate("/");
  }
  return (
    <div className="flex justify-center items-start flex-col gap-4 w-fit h-56 ">
      <div className="flex items-center w-full justify-between">
        <button
          onClick={() => navigate(-1)}
          className=" border border-stc text-stc rounded-xl px-8 py-2"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h1 className="text-ptc text-xl font-bold">
          {taskList.length != 0 && taskList[params.index].title}
        </h1>
        <button
          onClick={() => {
            navigate(`/edit-task-list/${params.index}`);
          }}
          className=" border border-stc text-stc rounded-xl px-8 py-2 "
        >
          <FontAwesomeIcon icon={faPenToSquare} />
        </button>
      </div>
      <div className="h-3 bg-sbg w-full rounded-md self-center "></div>
      <button
        className="bg-sbg rounded-md w-full min-h-10 text-stc"
        onClick={() => {
          navigate(`/task-list/${params.index}/new-task`);
        }}
      >
        + Add
      </button>
      <div className="text-stc p-5 border bg-slate-800 w-full rounded-lg">
        <TaskDetails taskList={taskList} setTaskList={setTaskList} />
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
