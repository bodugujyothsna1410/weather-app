import React, {Component} from 'react';
import {Consumer} from './user_context';

class BasicClassComponentF extends Component {
render(){
	return(
	<Consumer>
	{
	(username)=>{
		return(
		<div>
		<h1>This is Class Component F Example</h1>
		<h2>My name is : {username}</h2>
		</div>
			)
		}
	}
	</Consumer>
	)
}
}
export default BasicClassComponentF;