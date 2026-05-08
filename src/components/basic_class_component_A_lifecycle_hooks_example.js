import React, {Component} from 'react';
import BasicClassComponentBLifecycle from './basic_class_component_B_lifecycle_hooks_example';

class BasicClassComponentALifecycle extends Component{
	constructor(){
		super();
		this.state={
			name:"jyothsna"
		}
		console.log('This is Component A related Constructor Method');
	}
	
	static getDerivedStateFromProps(){
		console.log('This is Component A getDerivedStateFromProps Method');
		return null;
	}
	
	componentDidMount(){
		console.log('This is Component A componentDidMount Method');
	}

render(){
	console.log('This is Component A Render Method');
	return(
	<div>
	<BasicClassComponentBLifecycle></BasicClassComponentBLifecycle>
	
	</div>
	)
}
}
export default BasicClassComponentALifecycle;