import React, { Component } from 'react';

class  BasicClassComponentConditionalRendering extends Component{
    constructor() {
        super();
        this.state = {
            isLoggedIn : true
        }
    }
    render(){
        if(this.state.isLoggedIn){
            return(
                <div>
                    <h1>Welcome, Jyothsna</h1>
                </div>
            )
        } else {
            return(
                <div>
                    <h2>Welcome, guest</h2>
                </div>
            )
        }
    }
}
export default BasicClassComponentConditionalRendering;