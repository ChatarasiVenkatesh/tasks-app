import { Fragment } from "react";
import "./App.css";

import { Route, Routes } from "react-router";
import HomePage from "./components/pages/HomePage";
import CreateTaskList from "./components/pages/CreateTaskList";

function App() {
  return (
    <div className="flex  items-center justify-center min-h-screen ">
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/new-task-list" element={<CreateTaskList />} />
      </Routes>
    </div>
  );
}

export default App;
