import React, {Component} from 'react';
class BasicClassComponentStateExample extends Component{
	constructor(){
		super();
		this.state={
			name:"jyosh"
		}
	}
	render(){
		return(
	<div>
		<h1>This is Class Component State Example</h1>
		<h2>My name is {this.state.name}</h2>
	</div>
	)
	}
}
export default BasicClassComponentStateExample;