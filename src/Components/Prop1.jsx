import React, { useState } from 'react'
import Props2 from './Props2'

const Prop1 = () => {
    const [name, setname] = useState("jareesha moya")
    return (
        <div>
            <Props2 calling={name}/>
        </div>
    )
}

export default Prop1
