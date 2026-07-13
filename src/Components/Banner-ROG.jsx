import Carousel from 'react-bootstrap/Carousel';
// import ExampleCarouselImage from 'components/ExampleCarouselImage';
// import offer1 from '../assets/offer1.jpg'
// import jareesha from '../assets/offer2.jpg'
import messi from '../assets/messi.jpg'
import neymar from '../assets/neymar.jpg'
import binshan from '../assets/ronaldo.jpg'




 const Banner = () => {
    

    return (
        <Carousel>
            <Carousel.Item>
                <img  src={messi} alt="" style={{width:"50%",height:"400px",alignItems:'center'}} />
                <Carousel.Caption>
                    <h3>First slide label</h3>
                    <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img src={neymar} alt="" style={{width:"50%",height:"400px"}} />
                <Carousel.Caption>
                    <h3>Second slide label</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img src={binshan} alt=""  style={{width:"50%",height:"400px"}}/>
                <Carousel.Caption>
                    <h3>Third slide label</h3>
                    <p>
                        Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                    </p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    )
}

export default Banner