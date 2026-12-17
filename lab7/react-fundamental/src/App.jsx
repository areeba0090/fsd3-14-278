import React, { useState } from 'react'
// import BookList from './components/BookList';
// import MyButton from './components/MyButton';
import Products from './components/Products';
import Login19 from './components/Login19';
// Function must return single element
//<> </>:fragement can be used to group multiple element
// component: any js function returns HTML directly
// component can be called as HTML tag
// The tag must be closed
// component's first character must be capital


// export default function App() {
//   // let counter=10;
//   const[counter,setCounter]=useState(10);
//   // Function is always created before return
//   function HandleClick(){
//     // counter++;
//     setCounter(counter+1);
//     console.log("Counter:",counter);
//   }
//   return (
//   <>
//   <h1>Hello React</h1>
//   {/* <BookList/>    */}
//   <h2>Counter:{counter}</h2>  
//   <button onClick={HandleClick}>Click Me</button>           
//   {/* Calling HandleClick is called binding     
//   // while rendering HTML it doesn't save its changes so it will show the same output repeatedly and to solve this problem we use hook                                                                                                                                                                                                                               */}
//   </>
//   );
// }

export default function App() {
  return (
    <>
    {/* <MyButton/> */}
    {/* <Products/> */}
    return <Login19/>
    </>
  );
}