import React , {useEffect, useState} from 'react'

function BasicFunctionComponentCounterMethod () {
    const [count, setCount] = useState(0);
    


    //useEffect(()=> {
        //document.title = `Count: ${count}`},[count])
  return (
    //<div>
      //<button onClick={() => setCount(count + 1)}>Click</button>
      //<h1>{count}</h1>
    //</div>
  
<div>
    <h2>Counter:{count}</h2>
    <button onClick={()=> setCount(count+1)}>Increment</button>
    <button onClick={()=> setCount(count-1)}>Decrement</button>
</div> 
)
}
export default BasicFunctionComponentCounterMethod;
