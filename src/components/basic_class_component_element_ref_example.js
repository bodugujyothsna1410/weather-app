import React, {Component} from 'react';

class BasicClassComponentElementRefExample extends Component{
	constructor(){
		super();
		this.inputRef = React.createRef();
	}
	componentDidMount(){
		this.inputRef.current.focus();
	}
	render(){
		return(
		<div>
		<h1>This is Basic Class Component Element Ref Example</h1>
		Enter Name: <input type = "text" ref={this.inputRef}  />
		</div>
		)
	}
	
}
export default BasicClassComponentElementRefExample;