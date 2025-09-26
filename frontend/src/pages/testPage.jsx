import { useState } from "react";

export default function TestPage(){
    const [count,setCount]=useState(0)
    const[passorfail,setPF]=useState("passed")
    return(
        
        <div className="w-full h-screen  flex flex-col justify-center items-center">

            <div className="w-[300px] h-[200px]  shadow flex justify-center items-center">
            <button onClick={()=>{
                setCount(count -1)
            }} className="bg-blue-900 text-bold w-[70px] h-[30px] text-white">-</button>
            <span className="mx-[20px]">{count}</span>
            <button onClick={()=>{
                setCount(count +1)
            }} className="bg-blue-900 text-bold w-[70px] h-[30px] text-white">+</button>

            

            


            </div>
            
            <div className="w-[300px] h-[200px]  shadow flex  justify-center items-center">
                <span className="mx-[20px]">{passorfail}</span>
            <button onClick={()=>{
                setPF( "FAILED")
            }} className="bg-blue-900 text-bold w-[70px] h-[30px] text-white mx-[10px] cursor-pointer">FAILED</button>
            
            <button onClick={()=>{
                setPF("PASSED")
            }} className="bg-blue-900 text-bold w-[70px] h-[30px] text-white">PASSED</button>
            
            

            


            </div>

            





        </div>
        
    )
}