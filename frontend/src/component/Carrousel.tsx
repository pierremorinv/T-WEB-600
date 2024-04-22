import Carousel from 'react-bootstrap/Carousel';
import { Image } from 'react-bootstrap';


export default function Carrousel() {
    return (
        <Carousel style={{ display: 'flex' }}>
            <Carousel.Item>
                <Image src="../../public/prod.png" fluid />
                <Carousel.Caption style={{ color: 'black' }}>
                    <h3>First slide label</h3>
                    <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <Image src="../../public/prod.png" fluid />
                <Carousel.Caption style={{ color: 'black' }}>
                    <h3>Second slide label</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <Image src="../../public/prod.png" fluid />
                <Carousel.Caption style={{ color: 'black' }}>
                    <h3>Third slide label</h3>
                    <p>
                        Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                    </p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
}

