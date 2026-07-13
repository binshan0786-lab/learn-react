import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


const Fetching = () => {

  const [product, setproduct] = useState([])

  const getFetch = async () => {
    const response = await axios.get('https://dummyjson.com/recipes')
    console.log("respose :", response.data.recipes);
    setproduct(response.data.recipes)

  }



  useEffect(() => {
    getFetch()
  }, [])

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '3px', border: '4px' }}>
      {product.map((data) => (

        <Card style={{ width: '18rem', margin: "30px", marginTop: "50px", border: "2px solid black", backgroundColor: "red" }}>
          <Card.Img variant="top" src={data.image} />
          <Card.Body>
            <Card.Title>{data.name}</Card.Title>
            <Card.Text>
              <h3>Ingredients</h3>
              <ol>
                {data.ingredients.map((ingredients) => (
                  <li> {ingredients}</li>
                ))}
              </ol>
              <h3>
                Instructions
              </h3>
              <ol>
                {data.instructions.map((inst) => (
                  <li>{inst}</li>
                ))}
              </ol>
            </Card.Text>
            <Button variant="primary"></Button>
          </Card.Body>
        </Card>

      ))}

    </div>
  )
}

export default Fetching
