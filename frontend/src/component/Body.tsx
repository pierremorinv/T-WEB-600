import { useEffect, useState } from 'react';
import { BodyProductModel } from '../Model/BodyProductModel';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import '../assets/Body.css';
import { Link } from 'react-router-dom';

export default function Body() {
    const [Product, setProduct] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/product');
                const data = await response.json();
                setProduct(data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);
    return (
        <Container className='cont' style={{ paddingRight: '5rem', marginBottom: '5rem' }}>
            {Product.map((product: BodyProductModel, index) => (
                <Link key={index} to={`/produit/${product.id}`}>
                    <Row style={{ borderBottom: '1px solid #ccc', paddingTop: '4rem', paddingBottom: '4rem' }}>
                        <Col style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column' }}>
                            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'black' }}>
                                {product.name}
                            </h1>
                            <p>
                                {product.price} €
                            </p>
                        </Col>
                        <Col xs lg="2">
                            <div style={{ width: '200px', height: '150px' }}>
                                <img
                                    src={`http://localhost:8000/uploads/${product.imagePath}`}
                                    alt="featurette"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                        </Col>
                    </Row>
                </Link>
            ))
            }
        </Container >
    );
}

