import React, { useState } from 'react'
import Proops2 from './Proops2'

const Proops1 = () => {
    const [name,setname] = useState('Neymar')
    
  return (
    <div>
        <h1>prop1</h1>
        
      <Proops2 footballer={name}/>
    </div>
  )
}

export default Proops1
