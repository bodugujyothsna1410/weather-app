import react from 'react';

function BasicFunctionComponentProps(props) {
    const {name, technology} =  props;
    return(
        <div>
            <h1>This is a Basic Function Component with Props</h1>
            <h2>My name is {name} I am a {technology} developer</h2>
        </div>
    )
}
export default BasicFunctionComponentProps;