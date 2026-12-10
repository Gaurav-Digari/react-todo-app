import { useState } from "react";
import DisplayTask from "./DisplayTask";

export default function Task({ addtask, setAddTask }) {
  const [input, setInput] = useState("");

  const handleInput = (event) => {
    setInput(event.target.value);
  };
  const Display = () => {
    if (input.trim()) {
      setAddTask([
        ...addtask,
        {
          id: addtask.length + 1,
          name: input,
          completed: false,
        },
      ]);

      setInput("");
    }
  };

  const [filterType, setFilterType] = useState("all");

  let filteredTasks = addtask;
  if (filterType === "pending") {
    filteredTasks = addtask.filter((item) => item.completed === false);
  } else if (filterType === "completed") {
    filteredTasks = addtask.filter((item) => item.completed === true);
  }
  return (
    <div>
      <div className="add">
        <input
          value={input}
          onChange={handleInput}
          className="taskinp"
          type="text"
          name="task"
          placeholder="Enter a new task..."
        />
        <button onClick={Display} className="btn">
          + Add Task
        </button>
      </div>
      <div className="tasknav">
        <button className="tasknav" onClick={() => setFilterType("all")}>
          All
        </button>

        <button className="tasknav" onClick={() => setFilterType("pending")}>
          Pending
        </button>

        <button className="tasknav" onClick={() => setFilterType("completed")}>
          Completed
        </button>
      </div>
      <div>
        {filteredTasks.map((item) => (
          <DisplayTask key={item.id} task={item} setAddTask={setAddTask} />
        ))}
      </div>
    </div>
  );
}
