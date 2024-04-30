import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import '../assets/Body.css';

export default function Body() {
    return (
        <Container className='cont' style={{ paddingRight: '5rem', marginBottom: '5rem' }}>
            <Row style={{ borderBottom: '1px solid #ccc', paddingTop: '4rem', paddingBottom: '4rem' }}>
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
            </Row>
            <Row style={{ borderBottom: '1px solid #ccc', paddingTop: '4rem', paddingBottom: '4rem' }}>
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
            </Row>
        </Container>
    );
}

