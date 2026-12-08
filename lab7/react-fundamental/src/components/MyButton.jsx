import { useState } from "react";

const MyButton=()=>{
    const[counter,setCounter]=useState(0);
    const handleIncrement=()=>{
        setCounter(counter+1);
    };
    const handleDecrement=()=>{
    if (counter==0) return;
    setCounter(counter-1);
    };
    return (
        <>
        <h2>Counter: {counter}</h2>
        <div style={{ display: "flex", justifyContent: "center" }}>
        <button style={{fontWeight:"bold",backgroundColor: "skyblue",color: "white", padding: "10px 20px",border: "none",borderRadius: "5px",cursor: "pointer",fontSize: "16px",width:"100px",textAlign:"center"}} onClick={handleIncrement}>+</button>
         <button style={{fontWeight:"bold",backgroundColor: "skyblue",color: "white", padding: "10px 20px",border: "none",borderRadius: "5px",cursor: "pointer",fontSize: "16px",width:"100px",textAlign:"center"}} onClick={handleDecrement}>-</button>
        </div>
        </>
    );
};
export default MyButton;
// site named DummyJSON provides fake API