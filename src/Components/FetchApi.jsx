// import React, { useEffect, useState } from 'react'   //rafce


// const FetchApi = () => {

//   const [product, setproduct] = useState([])

//   const getApi = async () => {


//     console.log("this is a getApi functioin");

//     const response = await axios.get("https://dummyjson.com/products")
//     console.log("response : ", response);


//   }



//     getApi()



//   return (
//     <div>

//     </div>
//   )
// }

// export default FetchApi







// import React, { useEffect, useState } from 'react'
// import axios from 'axios'

// const FetchApi = () => {

//   const [data, setdata] = useState([])

//   const getApi = async () => {

//     const response = await axios.get("https://dummyjson.com/products")
//     console.log("good", response.data.products);
//     setdata(response.data.products)

//     useEffect(() => {
//       getApi()

//     }, [])





//   }
//   return (
//     <div>

//     </div>
//   )
// }

// export default FetchApi



import React, { useEffect, useState } from 'react'
import axios, { } from 'axios'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const FetchApi = () => {

  const [data, setdata] = useState([])



  const getData = async () => {
    const response = await axios.get("https://dummyjson.com/products")
    console.log("good: ", response.data.products);
    setdata(response.data.products)

  }

  useEffect(() => {
    getData()
  }, [])


  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '3px', backgroundColor: "black" }}>
      {data.map((data, index) => (
        <Card style={{ width: '18rem', margin: "10px" }}>
          <Card.Img style={{ backgroundColor: "grey" }} variant="top" src={data.thumbnail} />
          <Card.Body>
            <Card.Title>{data.title}</Card.Title>
            <Card.Text style={{ overflow: "auto", maxHeight: "100px" }}>{data.description}

            </Card.Text>
            <Card.Text>
              {data.category}
            </Card.Text>
            <Card.Text>{data.price}</Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>

      ))}
    </div>
  )
}

export default FetchApi


