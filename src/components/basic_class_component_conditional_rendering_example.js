import React, {Component} from 'react';

class BasicClassComponentConditionalRender extends Component{
	constructor(){
		super();
		this.state={
			isLoggedIn:true
			
		}
	}
	/*render(){
		if(this.state.isLoggedIn){
		return(
		<div>
		<h1>Welcome Jyothsna</h1>
		</div>
		)	
		}else{
		return(
		<div>
		<h1>Welcome Guest</h1>
		</div>
		)	
		}
		
	}*/
	/*render(){
		let message;
		if(this.state.isLoggedIn){
			message="Welcome Jyothsna";
		}else{
			message="Welcome Guest";
		}
		return(
		<div>
		<h1>{message}</h1>
		</div>
		)
	}*/
	/*render(){
		let message;
		this.state.isLoggedIn?message="Welcome Jyothsna":message="Welcome Guest"
		return(
		<div>
		<h1>{message}</h1>
		</div>
		)
	}*/
	render(){
		return(
		(this.state.isLoggedIn)&&(
		<div>
		<h1>Welcome Jyothsna</h1>
		</div>
		)
		)
	}
}
export default BasicClassComponentConditionalRender;