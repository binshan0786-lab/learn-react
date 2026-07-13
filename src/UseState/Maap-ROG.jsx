import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Maap = () => {
    // const a = 10
    const [bag, setBag] = useState([
        { name: "scoobiday", color: "blue", prize: 500 },
        { name: "AmericaT", color: "black", prize: 3000 },
        { name: "skyBag", color: "yellow", prize: 499 }
    ])

  
    return (
        <div style={{display: 'flex'}}>
            {bag.map((data, index, array) => (
                <Card style={{ width: '18rem', }}>
                    <Card.Img variant="top" src="holder.js/100px180" />
                    <Card.Body>
                        <Card.Title>{data.name}</Card.Title>
                        <Card.Text>
                            {data.color}           
                            
                        </Card.Text>
                        <p>{data.prize}</p>
                        <Button variant="primary">buy</Button>
                    </Card.Body>
                </Card>
            ))}
        </div>
    )
}

export default Maap
