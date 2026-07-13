import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'


const UsenavigateProject = () => {

  const Navigate = useNavigate()

 

  const nav = () => {
    Navigate("/paramss/next")
  }

  return (

    <div>
      
      <button onClick={nav}>click here</button>
    </div>
  )
}

export default UsenavigateProject
