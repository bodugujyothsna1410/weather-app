import React, {Component} from 'react';

class BasicClassComponentChildFragmentExample extends Component{
	render(){
		/*return(
		<React.Fragment>
		<tr>
		<td>1</td>
		<td>Jyothsna</td>
		<td>Bodugu</td>
		<td>abc@gmail.com</td>
		</tr>
		<tr>
		<td>2</td>
		<td>kousalya</td>
		<td>K</td>
		<td>bbc@gmail.com</td>
		</tr>
		</React.Fragment>
		)*/
		
		return(
		<>
		<tr>
		<td>1</td>
		<td>Jyothsna</td>
		<td>Bodugu</td>
		<td>abc@gmail.com</td>
		</tr>
		<tr>
		<td>2</td>
		<td>kousalya</td>
		<td>K</td>
		<td>bbc@gmail.com</td>
		</tr>
		</>
		)
		
		
	}
}
export default BasicClassComponentChildFragmentExample;