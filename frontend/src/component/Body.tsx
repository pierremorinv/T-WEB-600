import React, { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import '../assets/Body.css';

const [Product, setProduct] = useState([]);

useEffect(() => {
    const fetchData = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/product');
            const data = await response.json();
            console.log(data);
            setProduct(data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    fetchData();
}, []);


export default function Body() {
    return (
        <Container className='cont' style={{ paddingRight: '5rem', marginBottom: '5rem' }}>
            {/* {Product.map((product, index) => (
                <Row key={index} style={{ borderBottom: '1px solid #ccc', paddingTop: '4rem', paddingBottom: '4rem' }}>
                    <Col style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column' }}>
                        <h1>
                            {product}
                        </h1>
                        <p>
                            {product}
                        </p>
                    </Col>
                    <Col xs lg="2">
                        <img src={product} alt="featurette" />
                    </Col>
                </Row>
            ))} */}
        </Container>
    );
}

{/* <Row style={{ borderBottom: '1px solid #ccc', paddingTop: '4rem', paddingBottom: '4rem' }}>
                <Col style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column' }}>
                    <h1>
                        First featurette heading. It’ll blow <br />
                        your mind.
                    </h1>
                    <p>
                        Some great placeholder content for the first featurette here. Imagine some exciting prose here.
                    </p>
                </Col>
                <Col xs lg="2">
                    <img src="../../public/cat.png" alt="featurette" />
                </Col>
            </Row> */}

