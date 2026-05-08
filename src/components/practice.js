//even or odd
// import React, { useState } from 'react';

// function EvenOdd() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//     <h1>This is React App</h1>
//     <h2>
//         {count} is {count % 2 === 0 ? "Even" : "Odd"}
//     </h2>

//     <button onClick={() => setCount(count + 1)}>Increment </button>
//     </div>
//   );
// }

// export default EvenOdd;


//change text
// import React, {useState} from 'react';

// function ChangeText(){
// const[text, setText]= useState("hello");

//   return(
//     <div>
//     <h2>{text}</h2>
//     <button onClick={()=> setText("hi")}>changeText</button>
//     </div>
// )
// }
// export default ChangeText;

//Onchange evnt
// import React, { useState } from 'react';

// function OnchangeEvent() {
//   const [text, setText] = useState("");

//   return (
//     <div>
//     <h2>{text}</h2>
//      <input 
//         type="text"
//         onChange={(e) => setText(e.target.value)}
//       />
//     </div>
//   );
// }

// export default OnchangeEvent;

//map method
import React from 'react';

function Practice() {
  const students = [
    { id: 429, name: "jyosh" },
    { id: 420, name: "subbu" },
    { id: 428, name: "siri" },
    { id: 412, name: "nithya" },
    { id: 419, name: "rakshi" },
    { id: 448, name: "rishi" }
  ];

  return (
    <ul>
      {students.map((student) => (
        <li key={student.id}>
          {student.id} - {student.name}
        </li>
      ))}
    </ul>
  );
}

export default Practice;
