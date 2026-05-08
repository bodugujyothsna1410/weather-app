import React, {Component} from 'react';
class BasicClassComponentStateEventBindingExample extends Component{
	constructor(){
		super();
		this.state={
			name:"jyosh",
			gender:"Female"
		}
	}
	changeName(username){
		this.setState({
			name:username
		})
	}
	

render(){
	return(
	<div>
	<h1>This is Basic Class Component State Event Binding Example</h1>
	<h2>My name is {this.state.name} I am from {this.state.gender}</h2>
		{/*<button onClick={()=> {return this.changeName()}}>Clickme</button>*/}
			{/*<button onClick={()=>  this.changeName()}>Clickme</button>*/}
	<button onClick={()=> this.changeName("bodugu jyothsna")}>Clickme</button>
	</div>
	)
}
}
export default  BasicClassComponentStateEventBindingExample;