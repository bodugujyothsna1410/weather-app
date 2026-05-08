import React, {Component} from 'react'

class BasicClassComponentChildModuleCSS extends Component {
    
    render(){
 
    return (
        <div>
        <h2 className={modulestyles.success} >Everything is fine</h2>
        <h2 className={modulestyles.error} >Something went wrong</h2>
            
    </div>
                

    )
}
}
export default BasicClassComponentChildModuleCSS;