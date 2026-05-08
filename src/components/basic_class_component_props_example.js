import React, {Component} from 'react';

class BasicClassComponentProps extends Component {
  render() {
    return (
      <div>
        <h1>I am {this.props.name}</h1>
        <p>I am a {this.props.technology} student </p>
      </div>
    )
  }
}

export default BasicClassComponentProps;