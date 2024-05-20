import Carousel from 'react-bootstrap/Carousel';
import { Image } from 'react-bootstrap';


export default function Carrousel() {
    return (
        <Carousel style={{ display: 'flex' }}>
            <Carousel.Item>
                <Image src="../../public/car2.png" fluid />
            </Carousel.Item>
            <Carousel.Item>
                <Image src="../../public/car1.jpg" fluid />
            </Carousel.Item>
            <Carousel.Item>
                <Image src="../../public/car3.jpg" fluid />
            </Carousel.Item>
        </Carousel>
    );
}

