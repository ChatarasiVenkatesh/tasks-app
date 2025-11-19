import { Fragment, useState } from "react";
import "./App.css";

import { Route, Routes } from "react-router";
import HomePage from "./components/pages/HomePage";
import TaskListCrud from "./components/pages/taskLists/TaskListCrud";
import ViewTaskList from "./components/pages/taskLists/ViewTaskList";
import PageNotFound from "./components/PageNotFound";
import TaskCrud from "./components/pages/tasks/TaskCrud";
import tasksData from "../db.json";
import DarkModeToggle from "./components/DarkModeToggle";

function App() {
  const [taskList, setTaskList] = useState(tasksData.taskLists);
  return (
    <>
      <DarkModeToggle />
      <div className="flex  items-center justify-center min-h-screen ">
        <Routes>
          <Route
            path="/"
            element={<HomePage taskList={taskList} setTaskList={setTaskList} />}
          />
          <Route
            path="/new-task-list"
            element={<TaskListCrud text="Create Task List" />}
          />
          <Route path="/task-lists/:listId" element={<ViewTaskList />} />
          <Route
            path="/edit-task-list/:listId"
            element={
              <TaskListCrud text="Update Task List" setTaskList={setTaskList} />
            }
          />
          <Route
            path="/task-list/:listId/new-task"
            element={
              <TaskCrud
                text="Create Task"
                taskList={taskList}
                setTaskList={setTaskList}
              />
            }
          />
          <Route
            path="/task-list/:listId/edit-task/:taskId"
            element={
              <TaskCrud
                text="Update Task"
                taskList={taskList}
                setTaskList={setTaskList}
              />
            }
          />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
