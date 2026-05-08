import React, {useEffect, useState} from 'react';

function Countdown () {
    const[seconds, setSeconds] = useState(0);
    const[isRunning, setIsRunning] = useState(false);

useEffect(() => {
    let timer;

if (isRunning && seconds > 0) {
    timer = setInterval(()=>{
        setSeconds((prev)=> prev - 1);
    }, 1000);
} 
    return () => clearInterval(timer);
}, [isRunning, seconds]);

      return (
    <div>
        <h2>Countdown Timer</h2>
      <input
            type="number"
            placeholder="enter seconds"
            onChange={(e)=> setSeconds(Number(e.target.value))}
      ></input>
      <button onClick={()=> setIsRunning(true)}>Start</button>

      <h2>{seconds > 0 ? seconds : "Time's up!"}</h2>
      </div>
  )
}

export default Countdown;
