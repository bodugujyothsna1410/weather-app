import React, { useState, useCallback } from 'react';

// Child component optimized with React.memo
const Button = React.memo(({ onClick, children }) => {
  console.log(`Rendering Button: ${children}`);
  return <button onClick={onClick}>{children}</button>;
});

function ParentUseCallBackComponent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // Without useCallback, handleIncrement would be recreated on every render
  // const handleIncrement = () => {
  //   setCount(prevCount => prevCount + 1);
  // };

  // With useCallback, handleIncrement is memoized and only recreated if its dependencies change
  const handleIncrement = useCallback(() => {
    setCount(prevCount => prevCount + 1);
  }, []); // Empty dependency array means this function never changes its reference

  const handleInputChange = useCallback((e) => {
    setText(e.target.value);
  }, []); // Empty dependency array means this function never changes its reference

  console.log('Rendering ParentComponent');

  return (
    <div>
      <p>Count: {count}</p>
      <Button onClick={handleIncrement}>Increment Count</Button>
      <input type="text" value={text} onChange={handleInputChange} />
      <p>Input Text: {text}</p>
    </div>
  );
}

export default ParentUseCallBackComponent;