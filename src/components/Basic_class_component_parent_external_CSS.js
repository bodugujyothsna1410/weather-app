import React, {Component} from 'react'
import BasicClassComponentChildExternalCSS from './Basic_class_component_child_external_CSS';
import './css/sample_external_styles.css';

class BasicClassComponentParentExternalCSS extends Component {
    
    render(){
    return (
        <div>
            <h1 class="headingStyles">This is class component Parent External CSS</h1>
           
           <BasicClassComponentChildExternalCSS></BasicClassComponentChildExternalCSS>     
        </div>
        )
    }
}
export default BasicClassComponentParentExternalCSS;