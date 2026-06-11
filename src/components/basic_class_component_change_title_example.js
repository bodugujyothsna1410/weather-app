import React, {Component} from 'react';

class BasicClassComponentChangeTitleExample extends Component{
	constructor(){
		super();
		this.state = {
			count:5
		}
	}
	componentDidMount(){
		document.title = `Clicked ${this.state.count} Times`;
	}
	changeCount(){
		this.setState({
			count:this.state.count+1
		})
	}
	componentDidUpdate(){
		document.title=`Clicked ${this.state.count} Times`;
	}
	render(){
		return(
		<div>
		<h1>This is Basic Class Component Change Title</h1>
		<button onClick = {()=> this.changeCount()}>Clicked {this.state.count} Times</button>
		</div>
		)
	}
	
}

export default BasicClassComponentChangeTitleExample;