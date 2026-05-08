import React, {Component} from 'react';

class BasicClassComponentChildListDisplay extends Component{
	
	render(props){
		const results = this.props.students_results;
			return(
				<div>
				{results}
				</div>
			)
		
	}
}
export default BasicClassComponentChildListDisplay;
