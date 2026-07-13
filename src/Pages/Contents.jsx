import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Image from '../assets/offer1.jpg';

const content = () => {

    return (
        // <div className='d-flex justify-content-around pt-5'>
        <div style={{display:"flex",justifyContent:"space-around",padding:"50px",background:"black"}}>
            {/* card1 */}
            <Card style={{ width: '18rem' }}>
                 <Card.Img variant="top" src={Image} />
                <Card.Body>
                    <Card.Title>Card Title</Card.Title>
                    <Card.Text>
                        Some quick example text to build on the card title and make up the
                        bulk of the card's content.
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                </Card.Body>
            </Card>

            {/* card2 */}
            <Card style={{ width: '18rem' }}>
                 <Card.Img variant="top" src={Image} />
                <Card.Body>
                    <Card.Title>Card Title</Card.Title>
                    <Card.Text>
                        Some quick example text to build on the card title and make up the
                        bulk of the card's content.
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                </Card.Body>
            </Card>

            {/* card3 */}
            <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={Image} />
                <Card.Body>
                    <Card.Title>Card Title</Card.Title>
                    <Card.Text>
                        Some quick example text to build on the card title and make up the
                        bulk of the card's content.
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                </Card.Body>
            </Card>
        </div>


    )
}
export default content