import React from 'react';

//function FunctionComponentPropsExample({name,technology}){
	function FunctionComponentPropsExample(props){
	const {name,technology} = props;
	return(
	<div>
		<h1>This is Function Component Class</h1>
		<h2>I am {name}, I am a {technology} student</h2>
	</div>
	
	)
	
}
export default FunctionComponentPropsExample;