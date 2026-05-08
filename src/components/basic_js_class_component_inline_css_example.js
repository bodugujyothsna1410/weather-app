import React, {Component} from 'react';

class BasicClassComponentinlineCSSExample extends Component{
	render(){
		let headingstyles={
			backgroundColor:"blue",
			border:"2px solid black",
			color:"white"
		}
		
		return(
		<div>
	<h1 style={headingstyles}>This is inline css example</h1>
		</div>
	)
}
	
}
export default BasicClassComponentinlineCSSExample;