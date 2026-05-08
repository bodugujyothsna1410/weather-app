import React, {Component} from 'react';

class BasicClassComponentChildElementRefExample extends Component{
	constructor(){
		super();
		this.inputRef=React.createRef();
	}
	focusOnChildCompTextbox(){
		this.inputRef.current.focus();
	}
	
	render(){
		return(
		<div>
		Enter Name:<input type = "text" ref={this.inputRef}/><br/><br/>
		</div>
		)
	}
	
}
export default BasicClassComponentChildElementRefExample;