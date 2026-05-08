import React, {useState, useEffect} from 'react'

function BasicFunctionComponentChangeTitle () {
    const [count, setCount] = useState(0);
    const[name, setName] = useState('');
    useEffect(()=> {
        document.title=`Clicked ${count} times`;
        console.log("hello");

    }, [count]);

  return (
    <div>
       Enter Data:<input type="text" value={name} onChange={(event)=>setName(event.target.value)} /><br/>
      <button onClick = {()=> setCount(count+1)}>Cliked {count} times</button>
      
    </div>
  )
}

export default BasicFunctionComponentChangeTitle;
