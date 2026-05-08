import React, { Component } from 'react';
import BasicClassComponentBLifecycle from './Basic_class_component_B_lifecycle_hooks';

class BasicClassComponentALifecycle extends Component{
    constructor(){
        super();
        this.state={
            name:"jyo"
        }
        console.log(" A related Constructor method");
    }
    static getDerivedStateFromProps(){
        console.log(" A related getDerivedStateFromProps method");
        return null;
    }
    componentDidMount(){
        console.log(" A related componentDidMount method");
    }
    render(){
        console.log(" A related Render method");
        return(
            <div>
                <BasicClassComponentBLifecycle></BasicClassComponentBLifecycle>
            
            </div>
        )
    }
}
export default BasicClassComponentALifecycle;