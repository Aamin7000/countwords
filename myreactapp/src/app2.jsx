// array of names 
// function App(){
//     const a=["Ajay","vijay","Aamin","Vijay","deepak"];
//     return(
//         <div>
//             <ul>
//                 {a.map((d,i)=>(
//                     <li key={i}>{d}</li>
//             ))}
//             </ul>
//             <p>Total names found : {a.length}</p>
//         </div>
//     )

// }
// export default App;


// 2............


// function App(){
// const input=["Keyboard","Mouse","Joystick","LightPen"];
// const output=["LCD","LED","Printer","Monitor"];
// const i=[...input].sort();
// const o=[...output].sort();
// return(
//     <>
//         <div className="abc">
//             <h3>Input Devices</h3>
//             <ul> 
//                 {i.map((a)=>(<li>{a}</li>))}
//             </ul>
//         </div>
//         <div className="abc"> 
//             <h3>Output Devices</h3>
//             <ul> 
//                 {o.map((b)=>(<li>{b}</li>))}
//             </ul>
//         </div>
//     </>
// )

// }
// export default App;


// function App(){
//     const empdata=[
//         {id:101,ename:"Aamin Mansuri",city:"Mandsaur",salary:12000},
//         {id:102,ename:"Am",city:"Mandsaur",salary:129320},
//         {id:101,ename:"Aamin ",city:"Mandsaur",salary:10000},
//         {id:101,ename:"Aa m",city:"Mandsaur",salary:1389300},
//         {id:101,ename:"Aauri",city:"Mandsaur",salary:187920}
//     ];
//     return(
//         <div>
//             <table border="1px" cellPadding="10px" align="center">
//                 <tr bgcolor='yellow'>
//                     <th>Employee id</th>
//                     <th>Employee Name</th>
//                     <th>Employee city</th>
//                     <th>Employee salary</th>
//                 </tr>

//                {empdata.map(emp=>(
//                 <tr>
//                     <td>{emp.id}</td>
//                     <td>{emp.ename}</td>
//                     <td>{emp.city}</td>
//                     <td>{emp.salary}</td>
//                 </tr>
//                ))}
//             </table>
//         </div>
//     )
// }   
// export default App;



// function App(){
    
//     const data=[
//        {id:101,ename:"Aamin Mansuri",city:"Mandsaur",salary:12000},
//         {id:102,ename:"Amit",city:"Budha",salary:1220},
//         {id:103,ename:"Nitesh ",city:"Nimach",salary:10000},
//         {id:104,ename:"Vishal",city:"Ujjain",salary:1380},
//         {id:105,ename:"Abhay",city:"Mandsaur",salary:1920},
//         {id:106,ename:"Ram",city:"Indore",salary:1879},
//         {id:107,ename:"nilesh",city:"ratlam",salary:18720}
//     ];
//     //    const xyz=[...data].sort((a,b)=>a.ename.localeCompare(b.ename));
//        const xyz=[...data].sort((a,b)=>a.ename-b.ename);
//     //    const xyz=[...data].filter((a)=>a.salary<10000);

//     //    const sum=[...data].reduce((a,b)=>b.salary+a,0);
//     //    const count=[...data].reduce
//     return(
//         <div className='a3'>
//             {/* <table border="1px">
//                 <tr>
//                     <th>Id</th>
//                     <th>Name</th>
//                     <th>City</th>
//                     <th>Salary</th>
//                     <th>sum</th>

//                 </tr> */}

//                 {xyz.map(emp=>
//                   <div className='a2'>
//                         <div className="abc"></div>
//                         <h3>Eid :{emp.id} </h3>
//                         <h3>Ename :{emp.ename} </h3>
//                         <h3>city :{emp.city} </h3>
//                         <h3>salary :{emp.salary} </h3>
//                   </div>
//                 )};     
      
        
//           {/* <tr>
//                     <td>Salary : {sum}</td>
//                     <td>Count : {xyz.length}</td>
//                     <td>Avg : {Math.floor(sum/xyz.length)}</td>
//                 </tr>
//             </table> */}
//         </div>
//     )
// }
// export default App;



// state management..............
