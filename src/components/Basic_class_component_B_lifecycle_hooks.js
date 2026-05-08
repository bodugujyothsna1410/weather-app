import React, { Component } from 'react';

class BasicClassComponentBLifecycle extends Component {
    constructor(){
        super();
        this.state = {
            name : "Jyothsna"
        };
        console.log(" B related Constructor method");
    }
    static getDerivedStateFromProps(){
        console.log(" B related getDerivedStateFromProps method");
        return null;
    }
    componentDidMount(){
        console.log(" B related componentDidMount method");
    } 
    shouldComponentUpdate(nextProps, nextState){
        console.log("B related shouldComponentUpdate method" );
        return true;
    } 
    getSnapshotBeforeUpdate(prevProps, prevState) {
        console.log(prevState);
        console.log("B related getSnapshotBeforeUpdate method");
        return null;
    }
    componentDidUpdate(){
        console.log("B related componentDidUpdate Method")
    }
    changeName(){
        this.setState({
            name:"bodugu"
        });
    }
    
    render(){
        console.log(" B related Render method");
        return(
            <div>
                <h1>I am {this.state.name}</h1>
                <button onClick = {()=> this.changeName()}>changeName</button>
            </div>
        )
    }
}
export default BasicClassComponentBLifecycle;