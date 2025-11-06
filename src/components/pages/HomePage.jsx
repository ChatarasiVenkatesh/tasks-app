import React from "react";
import Header from "../header/Header";
import { useNavigate } from "react-router";

export default function HomePage() {
  const navigate = useNavigate();
  function createTaskList() {
    navigate("/new-task-list");
  }
  return (
    <div className="flex justify-center items-start flex-col gap-4 w-1/3 h-56">
      <Header text="My Task Lists" />
      <button
        className="bg-blue-500 rounded-md w-full h-10 text-slate-300"
        onClick={createTaskList}
      >
        + Create New Task List
      </button>
    </div>
  );
}
