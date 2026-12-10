
import { useState } from "react";
import Header from "./Header";
import Task from "./Task";
export default  function App()
{
  const [addtask, setAddTask] = useState([]);
  const [completedTask, setCompletedTask] = useState(0);
  const totalTask = addtask.length;
 
  return(
    <div className="main">
    <Header  totalTask={totalTask}
     completedTask={completedTask}/>
    <Task addtask={addtask} setAddTask={setAddTask} setCompletedTask={setCompletedTask}/>
    
    </div>
  )
}