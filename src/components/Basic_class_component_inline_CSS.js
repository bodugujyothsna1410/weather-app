import React, {Component} from 'react'

class BasicClassComponentInlineCSS extends Component {
    
    render(){
        const headingStyles = {
        color:"white",
        backgroundColor:"violet",
        border:"5px solid black"
        

    }
    return (
        <div>
            <h1 style= {headingStyles}>This is Inline CSS</h1>
                
        </div>
    )
}
}
export default BasicClassComponentInlineCSS;