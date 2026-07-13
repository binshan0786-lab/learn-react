import React from 'react'
import { useState, useEffect } from 'react'


const UseEffecttExample = () => {

    // const [count, setCount] = useState(0);
     
    const [first, setfirst] = useState("second")

    const changee = () => {
        setfirst("third")
    }

 





    // useEffect(() => {                //useEffect(f(setTimoeut(workingFun,timer)),[])
    //     setTimeout(() => {
    //         setCount((count) =>  count + 1);     //setCount((count)=>count+1)
    //     }, 1000);
    // },[first]);
    


    // const simple = num =>  console.log("hello world",num);
        
    

    // simple(10)

   



    // useEffect(()=>{
    //     setTimeout(() => {
    //    setfirst(changee)
    //     },5000)
        
    // },[first])


    useEffect(()=>{
        console.log('====================================');
        console.log("started.............................");
        console.log('====================================');
        
    },[first])





    return (
        <div>
            <button onClick={changee}> Click</button>
            <h1>{first}</h1>
        </div>
    )
}

export default UseEffecttExample
