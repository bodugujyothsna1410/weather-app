import React, {useState, useEffect} from 'react';

function BasicFunctionComponentChangeTitle(){
	const[count, setCount] = useState(0)
	useEffect(()=> {
		document.title=`Clicked ${count} Times`
	})
	return(
	<div>
	<h1>This is Function Component Change Title</h1>
	<button onClick = {()=> setCount(count+1)}>Clicked {count} Times</button>
	</div>
	
	)
}
export default BasicFunctionComponentChangeTitle;