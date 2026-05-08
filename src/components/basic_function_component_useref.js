import React, {useRef} from 'react';

function BasicFunctionComponentUseRef() {
  const inputRef = useRef(0);

  const handleClick = () => {
    inputRef.current.focus();
};

  return (
    <div>
      <input ref= {inputRef} type="text" />
      <button onClick={handleClick}>Focus Input</button>
    </div>
  );
}
export default BasicFunctionComponentUseRef;