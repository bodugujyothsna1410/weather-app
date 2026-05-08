import React, {Component} from 'react';

class BasicClassComponentChangeTitleExampleTwo extends Component{
	constructor(){
      super();
	  this.state={
		  count:0, 
		  name:''
	  }
	}
	componentDidMount(){
		document.title=`Clicked ${this.state.count} Times`;
	}
	changeCount(){
		this.setState({
			count:this.state.count+1
		})
	}
	componentDidUpdate(prevProps, prevState){
		if(prevState.count != this.state.count){
		console.log("Hi");
		document.title=`Clicked ${this.state.count} Times`;	
		}
		
	}
	
	render(){
		return(
		<div>
		<h1>This is Basic Class Component Change Title Two</h1>
		Enter Name : <input type = "text" value={this.state.name} onChange={(event)=> this.setState({...this.state.count, name:event.target.value})}/><br/><br/>
		<button onClick={()=> this.changeCount()}>Clicked {this.state.count} Times</button>
		</div>
		)
	}
	
}
export default BasicClassComponentChangeTitleExampleTwo;