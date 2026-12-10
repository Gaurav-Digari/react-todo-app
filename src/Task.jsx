import { useState } from "react";
import DisplayTask from "./DisplayTask";

export default function Task(value) {
  const [input, setInput] = useState("");
const [addtask, setAddTask] = useState([]);

  const handleInput = (event) => {
    setInput(event.target.value);
  };
  const Display = () => {
    
    if(input)
    {
      setAddTask([...addtask, input]);
      setInput("");
    }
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
        <button onClick={Display} className="btn">+ Add Task</button>
      </div>
      <div>
        {addtask.map((item, index) => (
          <DisplayTask key={index} task={item}/>
        ))}
      </div>
    </div>
  );
}
