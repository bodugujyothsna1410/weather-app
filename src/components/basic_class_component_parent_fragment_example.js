import React, {Component} from 'react';
import BasicClassComponentChildFragmentExample from './basic_class_component_child_fragment_example';

class BasicClassComponentParentFragmentExample extends Component{
	render(){
		return(
		<table width="100%" border="1" cellSpacing="0">
				<thead>
					<tr>
						<td>S.No</td>
						<td>Firstname</td>
						<td>Lastname</td>
						<td>Email</td>
					</tr>
				</thead>
				<tbody>
		<BasicClassComponentChildFragmentExample></BasicClassComponentChildFragmentExample>
		</tbody>
		</table>
		)
	}
}
export default BasicClassComponentParentFragmentExample;