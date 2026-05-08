import React, {Component} from 'react';

class BasicClassComponentListDisplay extends Component{
	/*render(){
		var students = ["bhanupriaya","satya praveen","kumar","sreekanth","gopi"];
		var map_results=students.map((stu_name)=>{
			return <h2>{stu_name}</h2>
		});
		return(
			<div>
				<h1>This is List Display</h1>
				{map_results}
			</div>
		)
	}*/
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
			return <h2>{stuObj.firstname}</h2>	
		
		})
		return(
		<div>
		<h1>This is Basic Class Component List Display</h1>
		{map_results}
		</div>
		)
	}
}
export default BasicClassComponentListDisplay;
