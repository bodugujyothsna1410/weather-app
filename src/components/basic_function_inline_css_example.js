import React from 'react';

function FunctionComponentinlineCSSExample() {
	const headingstyles={
		backgroundColor:"blue",
		border:"2px solid black",
		color:"white"
	}
	return(
	<div>
	<h1 style={headingstyles}>This is Inline CSS Example</h1>
	</div>
	)
	
}
export default FunctionComponentinlineCSSExample;