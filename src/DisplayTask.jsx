import { useState } from "react";

export default function DisplayTask({task})
{
   const [Completed,setCompleted]=useState(false)
   const handleClick=()=>
   {
    setCompleted(!Completed)
   }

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