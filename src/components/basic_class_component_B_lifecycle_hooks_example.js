import React, {Component} from 'react';

class BasicClassComponentBLifecycle extends Component{
	constructor(){
		super();
		this.state={
			name:"jyothsna"
		}
		console.log('This is Component B related Constructor Method');
	}
	
	static getDerivedStateFromProps(){
		console.log('This is Component B getDerivedStateFromProps Method');
		return null;
	}
	
	componentDidMount(){
		console.log('This is Component B componentDidMount Method');
	}
	
	shouldComponentUpdate(nextProps,nextState){
		console.log(nextState);
		console.log('This is Component B related shouldComponentDidUpdate  method');
		return true;
	}
	
	getSnapshotBeforeUpdate(PrevProps,prevState){
		console.log(prevState);
		console.log('This is Component B related getSnapshotBeforeUpdate  method');
		return null;
	}
	
	componentDidUpdate(){
		console.log('This is Component B related componentDidUpdate  method')
	}
	changeName(){
		this.setState({
			name:"bodugu jyothsna"
		})
	}

render(){
	console.log('This is Component B Render Method');
	return(
	<div>
	<h1>My name is {this.state.name}</h1>
	<button onClick={()=>this.changeName()}>Click me</button>
	</div>
	)
}
}
export default BasicClassComponentBLifecycle;