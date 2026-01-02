import './mycss.css/';
// import { useState } from 'react';
// function App(){
    
//     const [count,setCount]=useState(0);
//     return(
//     <>
//         <div>
//             <h1 style={{textAlign:'center'}}>{count}</h1>
//         <button onClick={()=>setCount(count+1)}>+</button>
//         <button onClick={()=>setCount(count-1)}>-

//         </button>
//         </div>
//     </>     
//     )
// }
// export default App;


// function App(){
    
//    const [name,setNAme]=useState("");
//     return(
//     <>
//         <div>
//          <input type="text" placeholder='Enter any name please'  value={name}
//          onChange={(e)=>setNAme(e.target.value)}
//          />
//          <h1>Your typed name :<span style={{color:'brown'}}>{name}</span> </h1>

            
      
//         </div>
//     </>     
//     )
// }
// export default App;
// function App(){
    
//    const [x,setx]=useState(0);
// //    const [y,sety]=useState(0);
//    const [result,setresult]=useState("")
//     if(x%2==="0"){
//         setresult("even")}
//     else{
//             setresult("odd") 
//         };

//     return(
//     <>
//         <div>
//          <input type="text" placeholder='Enter first number' 
//          onChange={(e)=>setx(e.target.value)}
//          />      
//          <h2>result: {result}</h2>
//         </div>
//     </>     
//     )
   
// }
// export default App;





// function Evenodd() {
//     const [num,Setnum]=useState(0);
//   return (
//     <div>
//         <input type="number" name="a1" id="a1" onChange={(e)=>Setnum(e.target.value)} />
//         <h2>The Number Is {num%2==0?"Even":"Odd"}</h2>
//     </div>
//   )
// }

// export default Evenodd;

// function App(){
   
//     const [color,setcolor]=useState("green");
//    return(
// <div style={{backgroundColor:color,padding:200}}>
//     <button onClick={()=>setcolor("red")}>red</button>
//     <button onClick={()=>setcolor("green")}>green</button>
//     <button onClick={()=>setcolor("white")}>white</button>
//     <button onClick={()=>setcolor("lightblue")}>lightblue</button>
//     <button onClick={()=>setcolor("pink")}>pink</button>
// </div>
//     )
// }
// export default App;

// function App(){

//     const [show,setshow]=useState(false);
//     return(
//         <>
//         <input type={show?"text":"password"} placeholder='Enter Password' />
//             <button onClick={()=>setshow(!show)}>{show?"Hide":"Show"}</button>
//         </>
//     )
// }
// export default App;




// const App = () => {
//     const [show,setshow]=useState(true);
//   return (
//     <div>
//         <h1 style={{display:show?"none":"block"}}>Welcome to Echo</h1>
//         <button onClick={()=>setshow(!show)}>{show?"show":"hide"}</button>
//     </div>
//   )
// }

// export default App;


// const app3 = () => {
//     const [size,setsize]=useState(16);
    
//     return(
//     <div>
//         <p style={{fontSize:size}}>Hello we are going in 2026......</p>
//         <button onClick={()=>setsize(size+2)}>+</button>
//         <button onClick={()=>setsize(size-2)}>-</button>
//         <p> current font size : {size}</p>
//     </div>
//   )
// }

// export default app3;

// const app3 = () => {
//     const [num,setnum]=useState(0);
//     return(
//     <div>
        // <button onClick={()=>setnum(Math.floor(Math.random()*10000))}>generate</button>
//         <h1>{num}</h1>
//         </div>
//   );
// }

// export default app3;



// const app3 = () => {
//     const [num,setnum]=useState(0);

//   return (
//     <div>
//          <button onClick={()=>setnum(Math.floor(999999+Math.random()*999999))}>generate</button>
//       <h1>{num}</h1>
//     </div>
//   )
// }

// export default app3;


// const app3 = () => {

  
//   const [z,sum]=useState(0);
//   return (
//     <div>
//         <input type="number" placeholder='Enter first number' id='a1'/>
//         <input type="number" placeholder='Enter second number' id='a2'/>
//         <button onClick={()=>sum(parseInt(document.querySelector("#a1").value)+parseInt(document.querySelector("#a2").value))}>+</button>
//         <button onClick={()=>sum(parseInt(document.querySelector("#a1").value-document.querySelector("#a2").value))}>-</button>
//         <button onClick={()=>sum(parseInt(document.querySelector("#a1").value*document.querySelector("#a2").value))}>*</button>
//         <button onClick={()=>sum(parseInt(document.querySelector("#a1").value/document.querySelector("#a2").value))}>/</button>
//         <h1>{z}</h1>
//     </div>  
//   )
// }

// export default app3;

// import React from 'react'

// const app3 = () => {

//     let  [cap,captcha]=useState(0);
  
//     const generate=(type)=>{
//     const a="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz@#$%^&*";
//     let x;
//     switch(type){
//       case 1:
//       x=a.substring(0,10);
//       // alert(x);
//       break;

//       case 2:
//       x=a.substring(10,36);
//       // alert(x);
//       break;

//       case 3:
//       x=a.substring(36,62);
//       // alert(x);
//       break;

//       case 4:
//          x=a.substring(62,69);
//       // alert(x);
//        break;
//       case 5:
//          x=a.substring(0,a.length-1);
//       // alert(x);
//        break;
//       case 6:
//          x=a.substring(0,10)+a.substring(36,62);
//       // alert(x);
//        break;

//     }

//     let z="";
//     let i;
//     for(i=1;i<=6;i++){
//       z=z+x.charAt(Math.floor(Math.random()*x.length));
//     }
//     captcha(z);

//     }
//   return (
//     <div>
//         <button onClick={()=>generate(1)}>num</button>
//         <button onClick={()=>generate(2)}>upper</button>
//         <button onClick={()=>generate(3)}>Lower</button>
//         <button onClick={()=>generate(4)}>Special</button>
//         <button onClick={()=>generate(5)}>mix</button>
//         <button onClick={()=>generate(6)}>num+low</button>


//         <h1>{cap||"ok"}</h1>
//     </div>
//   )
// }

// export default app3

// const app3 = () => {
//     const [x,setx]=useState(0);
//   return (
//     <div> 
//         <input type="text" placeholder='Enter any number'  onChange={e=>setx(e.target.value)}/>
//         <h1>{x && ((x%2==0)?"Even":"Odd") || "give input"}</h1>
//     </div>
//   )
// }

// export default app3;



// const app3 = () => {
//     const [x,setx]=useState("");
//     const  generate=()=>{
//    const a="0123456789ABCDEF";
       

//   let z="";
//   let i
//         for(i=1;i<=6;i++){
//            z=z+a.charAt(Math.floor(Math.random()*a.length)); 
//         }
//      let    m="#"+z;
//         setx(m);
//      }
//   return (
//     <div>
//         <button onClick={()=>generate()}>Generate</button>
//         <h1 style={{backgroundColor:x, padding:100}}>{x}</h1>
//     </div>
//   );
// }

// export default app3





// const app3 = () => {

//     const [z,setz]=useState()
//   const generate=(x)=>{
//         const a="0123456789";
// let b;
//       switch(x)
//       {
//         case 1: 
//           b="02468"
          

            


//       }
//   } 
//   return (
//     <div>
//         <button onClick={()=>generate(1)}>Generate Even</button>
//         <button onClick={()=>generate(2)}>Generate Odd</button>
//         <button onClick={()=>generate(3)}>Generate Any Random</button>
//         <h1>{z}</h1>
//     </div>
//   )
// }

// export default app3;






