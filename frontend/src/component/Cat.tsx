import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import '../assets/Cat.css';

export default function Cat() {
    return (
        <Container style={{ borderBottom: '1px solid #ccc', display: 'flex', justifyContent: 'center', paddingBottom: '4rem', marginTop: '1rem' }}>
            <Row>
                <Col >
                    <Card style={{ width: '18rem', margin: '2rem', padding: '0%' }}>
                        <Card.Img style={{ marginTop: "0%" }} variant="top" src="../../public/cat.png" />
                        <Card.Body className='card'>
                            <Card.Title>Card Title</Card.Title>
                            <Card.Text style={{ display: 'none' }}>
                                <p>
                                    Some quick example text to build on the card title and make up the
                                    bulk of the card's content.
                                </p>
                            </Card.Text>
                            <Button variant="primary">Go somewhere</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col>
                    <Card style={{ width: '18rem', margin: '2rem', padding: '0%' }}>
                        <Card.Img variant="top" src="../../public/cat.png" />
                        <Card.Body className='card'>
                            <Card.Title>Card Title</Card.Title>
                            <Card.Text style={{ display: 'none' }}>
                                <p>
                                    Some quick example text to build on the card title and make up the
                                    bulk of the card's content.
                                </p>
                            </Card.Text>
                            <Button variant="primary">Go somewhere</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col>
                    <Card style={{ width: '18rem', margin: '2rem', padding: '0%' }}>
                        <Card.Img variant="top" src="../../public/cat.png" />
                        <Card.Body className='card'>
                            <Card.Title>Card Title</Card.Title>
                            <Card.Text style={{ display: 'none' }}>
                                <p>
                                    Some quick example text to build on the card title and make up the
                                    bulk of the card's content.
                                </p>
                            </Card.Text>
                            <Button variant="primary">Go somewhere</Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>

    );
}

