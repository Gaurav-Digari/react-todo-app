import { useState } from "react";
import Header from "./Header";
import Task from "./Task";
export default function App() {
  const [addtask, setAddTask] = useState([]);

  const totalTask = addtask.length;

  const completedTask = addtask.filter(
    (item) => item.completed === true,
  ).length;

  return (
    <div className="main">
      <Header totalTask={totalTask} completedTask={completedTask} />
      <Task
        addtask={addtask}
        setAddTask={setAddTask}
      />
    </div>
  );
}
