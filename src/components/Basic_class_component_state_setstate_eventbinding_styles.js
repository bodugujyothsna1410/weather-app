import React, {Component} from 'react';

class BasicClassComponentStateEventBinding extends Component{
    constructor(){
        super();
        this.state = {
            name : "Jyothsna",
        }
    }
    
    changeName = ()=> {
        this.setState({
            name : "Jyothsna Bodugu"
        })
    }
    render() {
        return(
            <div>   
                <h1>This is a Basic Class Component State and setState Event Binding Example</h1>
                <h2>my name is {this.state.name}</h2>
                <button onClick={this.changeName}>Change name</button>

            </div>
        )
    }
}

export default BasicClassComponentStateEventBinding;
