import { useState } from "react";
import DisplayTask from "./DisplayTask";
import { useEffect } from "react";

export default function Task({ addtask, setAddTask, setCompletedTask }) {
  const [input, setInput] = useState("");

  const handleInput = (event) => {
    setInput(event.target.value);
  };
  const Display = () => {
    if (input) {
      setAddTask([...addtask, input]);
      setInput("");
    }
  };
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
        <button className="btn" onClick={() => setFilterType("all")}>All</button>

        <button className="btn" onClick={() => setFilterType("pending")}>Pending</button>

        <button className="btn" onClick={() => setFilterType("completed")}>Completed</button>
      </div>
      <div>
        {addtask.map((item, index) => (
          <DisplayTask
            key={index}
            task={item}
            setCompletedTask={setCompletedTask}
          />
        ))}
      </div>
    </div>
  );
}
