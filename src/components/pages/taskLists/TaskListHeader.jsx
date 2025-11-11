import { faArrowLeft, faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { useNavigate, useParams } from "react-router";

export default function TaskListHeader({ taskList }) {
  const params = useParams();
  const navigate = useNavigate();
  return (
    <div className="flex items-center w-full justify-between">
      <button
        onClick={() => navigate("/")}
        className=" border border-stc text-stc rounded-xl px-8 py-2"
      >
        <FontAwesomeIcon icon={faArrowLeft} />
      </button>
      <h1 className="text-ptc text-xl font-bold">
        {taskList.length != 0 && taskList[params.index]?.title}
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
  );
}
