import React, { useState } from 'react'

const OObject = () => {

    
    const [a,setA] = useState(10)

    const [person,setPero] = useState({
        name:"sajid",
        age:25,
        place:"kappad"
        

    })

    console.log(person.place);
    


  return (
    <div>
      {a}
      <h1>{person.name}</h1>
    </div>
  )
}

export default OObject
