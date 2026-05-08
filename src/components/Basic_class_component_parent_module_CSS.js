import React, {Component} from 'react'
import BasicClassComponentChildModuleCSS from './Basic_class_component_child_module_CSS';
import modulestyles from './css/sample.module.css';

class BasicClassComponentParentModuleCSS extends Component {
    
    render(){
    return (
        <div>
            <h1 className={modulestyles.headingStyles}>This is class component Parent Module CSS</h1>
           
           <BasicClassComponentChildModuleCSS></BasicClassComponentChildModuleCSS>     
        </div>
        )
    }
}
export default BasicClassComponentParentModuleCSS;