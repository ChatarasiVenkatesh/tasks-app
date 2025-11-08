import { Fragment, useState } from "react";
import "./App.css";

import { Route, Routes } from "react-router";
import HomePage from "./components/pages/HomePage";
import TaskListCrud from "./components/pages/TaskListCrud";
import ViewTaskList from "./components/pages/ViewTaskList";

import PageNotFound from "./components/PageNotFound";
import TaskCrud from "./components/pages/tasks/TaskCrud";

function App() {
  const [taskList, setTaskList] = useState([]);
  return (
    <div className="flex  items-center justify-center min-h-screen ">
      <Routes>
        <Route index element={<HomePage taskList={taskList} />} />
        <Route
          path="/new-task-list"
          element={
            <TaskListCrud
              text="Create Task List"
              taskList={taskList}
              setTaskList={setTaskList}
            />
          }
        />
        <Route
          path="/task-list/:index"
          element={
            <ViewTaskList taskList={taskList} setTaskList={setTaskList} />
          }
        />
        <Route
          path="/edit-task-list/:index"
          element={
            <TaskListCrud
              text="Update Task List"
              taskList={taskList}
              setTaskList={setTaskList}
            />
          }
        />
        <Route
          path="/task-list/:index/new-task"
          element={
            <TaskCrud
              text="Create Task"
              taskList={taskList}
              setTaskList={setTaskList}
            />
          }
        />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  );
}

export default App;
