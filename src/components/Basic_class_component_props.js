import React, {Component} from 'react';

class BasicClassComponentProps extends Component {
    render(props) {
        const {name} = this.props;
        return (
            <div>
                <h1>This is a Basic Class Component with Props</h1>
                <h2>Hello {this.props.name}!</h2>
            </div>
        );
    }
}
export default BasicClassComponentProps;