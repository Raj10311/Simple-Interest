import {useState,useEffect} from "react";
function HookCounter(){
    const[count,setCount] =useState(0)
    useEffect(()=>{
        document.title=`you click ${count} times`
    },[count])
    function handlehook(){
        setCount(
            count+1

        )
    }
    return (
        <div>
        <button onClick=
            {handlehook}
        >        click {count} times 
        </button>


        </div>
    );
    
}
export default HookCounter
        
        