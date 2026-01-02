import { useState } from "react";

// const App = () => {
  
//   const [text,settext]=useState("");
//   return (
//     <div>
//         <input type="text" placeholder="Enter any text" onChange={e=>settext(e.target.value)}/>
//         <h2>Before string : {text}</h2>
//         <h2>After string : {text.split("").reverse().join("")}</h2>
//     </div>
//   )
// }

// export default App;


const App = () => {
  
  const [text,settext]=useState("");
  return (
    <div>
        <input type="text" placeholder="Enter any text" onChange={e=>settext(e.target.value)}/>
       <h2>Total {text.trim().length}</h2>
        <h2>After string : {text.trim()?text.trim().split("").length:0}</h2>
    </div>
  )
}

export default App;

// import React from 'react'

// const App = () => {
//         const [text,settext]=useState("Confidential data");

//   return (
//     <div>
//       <button>Hide</button>
//       <h2>{text}</h2>
//     </div>
//   )
// }

// export default App;
