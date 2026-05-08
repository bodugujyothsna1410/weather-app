import React, {Component} from 'react';
import BasicClassComponentChildElementRefExample from './basic_class_component_element_child_ref_example';

class BasicClassComponentParentElementRefExample extends Component{
	constructor(){
		super();
		this.childCompRef=React.createRef();
	}
	focusOnChildComponent(){
		this.childCompRef.current.focusOnChildCompTextbox();
	}
	render(){
		return(
		<div>
		<h1>This is Basic Class Component Parent Element Ref Example</h1>
		<BasicClassComponentChildElementRefExample ref={this.childCompRef} ></BasicClassComponentChildElementRefExample>
		<button onClick={()=> this.focusOnChildComponent()}>Click</button>
		</div>
		)
	}
	
}
export default BasicClassComponentParentElementRefExample;