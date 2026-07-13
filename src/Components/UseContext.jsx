import React, { createContext, useState } from 'react'
import NavBar from './NavBar'


const context = createContext()

const UseContext = ({ children }) => {

    const [name, setname] = useState(<NavBar />)

    return (
        <div>
            <context.Provider value={name}>
                {children}
            </context.Provider>
        </div>
    )
}


export default UseContext

export { context }
