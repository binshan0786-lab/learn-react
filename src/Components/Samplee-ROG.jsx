import { useState } from "react";

const UseStatee = () => {

    


const [num,setNum] = useState(0)

const numIncrement = () => {
    setNum(num+1)
}

const numDecreament = () => {
     setNum(num-1)
}

const Resete = () => {
    setNum(0)
}



return(
    <div>
        <h1>{num}</h1>
        <button style={{color:"red"}} onClick={numIncrement}>+Click</button>
        <button onClick={numDecreament}>-click</button>
        <button onClick={Resete}>reset click</button>
        

    </div>
)
}
export default UseStatee