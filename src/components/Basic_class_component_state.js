import React, {Component} from 'react';

class BasicClassComponentState extends Component{
    constructor(){
        super();
        this.state = {
            name : "Jyothsna",
            age : 22
        }
    }
    render(){
        return(
            <div>
                <h1>This is a Basic Class Component with State</h1>
                <h2>my name is {this.state.name} and I am {this.state.age} years old</h2>
            </div>
        )               
    }
}
export default BasicClassComponentState;