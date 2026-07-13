import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
// import { context } from './UseContext'

const UseparamsProject = () => {

    const {id} = useParams()

    // const name = useContext(context)

  return (
    <div>
      {/* <h1>binshan {id}</h1> */}
      {/* <h1> {name}</h1> */}
    </div>
  )
}

export default UseparamsProject
 