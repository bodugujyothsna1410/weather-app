
import React from 'react'

function BasicFunctionComponentListRendering () {
    const fruits=["apple", "banana", "mango", "grapes"]
  return (
    <ul>
      {fruits.map((fruits)=>(
        <li >{fruits}</li>
      ))}
    </ul>
  );

}

export default BasicFunctionComponentListRendering
