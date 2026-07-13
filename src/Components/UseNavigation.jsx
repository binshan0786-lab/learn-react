import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const UseNavigation = () => {


    const Navigate = useNavigate()

    const Nav = useNavigate()


    return (
        <div>
            <button onClick={() => { Navigate("/name") }} style={{backgroundColor:"red"}}>Click here</button>
            <br /><br />
            <button onClick={()=> {Nav("/fetching")}}>Click</button>
        </div>
    )
}

export default UseNavigation
