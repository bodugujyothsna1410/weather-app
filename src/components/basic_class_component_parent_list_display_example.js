import React, {Component} from 'react';
import BasicClassComponentChildListDisplay from './basic_class_component_child_list_display_example';

class BasicClassComponentParentListDisplay extends Component{
	render(){
		var studentsObj=[
		{
			"id":1,
			"firstname":"jyothsna",
			"lastname":"d",
			"email":"test@test.com"
		},
		{
			"id":2,
			"firstname":"kousalya",
			"lastname":"d",
			"email":"test2@test.com"
		},
		{
			"id":3,
			"firstname":"sugan",
			"lastname":"p",
			"email":"test3@test.com"
		},
		{
			"id":4,
			"firstname":"kumar",
			"lastname":"raja",
			"email":"test4@test.com"
		}
		];
		var map_results = studentsObj.map((stuObj)=>{
			return <h2 key={stuObj.id}>{stuObj.firstname}</h2>
		})
		return(
		<div>
		<h1>This is Basic Class Component Parent List Display</h1>
		<BasicClassComponentChildListDisplay students_results={map_results}></BasicClassComponentChildListDisplay>
		</div>
		)
	}
}
export default BasicClassComponentParentListDisplay;
