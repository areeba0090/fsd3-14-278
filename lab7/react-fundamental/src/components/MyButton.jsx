import { useState } from "react";

const MyButton=()=>{
    const[counter,setCounter]=useState(0);
    const handleClick=()=>{
        setCounter(counter+1);
    };
    return (
        <>
        <div style={{ display: "flex", justifyContent: "center" }}>
        <button style={{fontWeight:"bold",backgroundColor: "blue",color: "white", padding: "10px 20px",border: "none",borderRadius: "5px",cursor: "pointer",fontSize: "16px",width:"100px",textAlign:"center"}} onClick={handleClick}>
            Clicked {counter}
        </button>
        </div>
        </>
    );
};
export default MyButton;