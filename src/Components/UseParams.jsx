import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { ThemeContext } from './ThemeProvider'

const UseParams = () => {

    const {place} = useParams()

    const theme = useContext(ThemeContext)


  return (
    <div>
      <button onClick={theme}>On click</button>
      {/* <input type="text" value={place} /> */}
    </div>
  )
}

export default UseParams
