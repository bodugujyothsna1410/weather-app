// import React , {useEffect, useState} from 'react';

// function BasicFunctionComponentCounterMethod () {
//     const [count, setCount] = useState(0);
//     useEffect(()=> {
//         document.title = `Count: ${count}`},[count])
//   return (
// <div>
//     <h2>Counter:{count}</h2>
//     <button onClick={()=> setCount(count+1)}>Increment</button>
//     <button onClick={()=> setCount(count-1)}>Decrement</button>
// </div> 
// )
// }
// export default BasicFunctionComponentCounterMethod;



import React, {useState, useEffect} from 'react'

function BasicFunctionComponentCounterMethod () {
    const[count, setCount] = useState(0)
    useEffect(()=>{
        document.title=`Count: ${count}`},[count])
  return (
    <div>
        <h2>Counter:{count}</h2>
        <button onClick={()=> setCount(count+1)}>Increase</button>
        <button onClick={()=> setCount(count-1)}>Decrease</button>
    </div>
  )
}

export default BasicFunctionComponentCounterMethod;
