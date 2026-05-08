import React from 'react';
import {useWindowSize} from './basic_custom_hook_example';

function MyComponent() {
  const { width, height } = useWindowSize();
  return (
    <p>Window size: {width}x{height}</p>
  );
}

export default MyComponent;