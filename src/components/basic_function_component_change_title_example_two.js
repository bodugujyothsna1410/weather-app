import React, {useState, useEffect} from 'react';

function BasicFunctionComponentChangeTitleTwo(){
	const [count, setCount] = useState(0);
	const [name, setName] = useState('');
	
	useEffect(()=> {
		console.log("Hi");
		document.title=`Clicked ${count} Times`;
	},[count]);
	return(
	<div>
	<h1>This is Function Component Change Title Two</h1>
	Enter name : <input type = "text" value={name} onChange={(event)=> setName(event.target.value)}/><br/><br/>
	<button onClick={()=> setCount(count+1)}>Clicked {count} Times</button>
	</div>
	)

}
export default BasicFunctionComponentChangeTitleTwo;