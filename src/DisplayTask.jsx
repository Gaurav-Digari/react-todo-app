import { useState } from "react";

export default function DisplayTask({task,setCompletedTask})
{
   const [Completed,setCompleted]=useState(false)
   const handleClick=()=>
   {
     if (Completed === false) {
      setCompletedTask((prev) => prev + 1);
    } else {
      setCompletedTask((prev) => prev - 1);
    }

    setCompleted(!Completed);
   };

   return(
    <div className="Container">
        <div className={Completed? 'comcircle' : 'circle'}
        onClick={handleClick}>
            {Completed? '✔' : null}
        </div>
        <p onClick={handleClick} className={Completed? 'completed' :''}>{task}</p>
    </div> 
   )
}