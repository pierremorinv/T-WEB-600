import { Image } from 'react-bootstrap';
import {
    Navbar,
    Container,
    Nav,
    Offcanvas,
    Form,
    FormControl,
    Button
} from 'react-bootstrap';
import { BiLogIn } from "react-icons/bi";
import { LuShoppingBasket } from "react-icons/lu";

export default function Header() {
    return (
        <>
            <Navbar style={{ backgroundColor: '#E6E6DD' }} expand={false}>
                <Container fluid>

                    <Navbar.Brand href="/home">
                        <Image src="../../public/logo.png" fluid className="img-fluid" style={{ maxWidth: '8rem' }} />
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="offcanvasNavbar" />
                    <Navbar.Offcanvas
                        id="offcanvasNavbar"
                        aria-labelledby="offcanvasNavbarLabel"
                        placement="end"
                    >
                        <Offcanvas.Header closeButton>
                            <Offcanvas.Title id="offcanvasNavbarLabel">Menu</Offcanvas.Title>
                        </Offcanvas.Header>
                        <Offcanvas.Body>
                            <Form className="d-flex">
                                <FormControl
                                    type="search"
                                    placeholder="Search"
                                    className="me-2"
                                    aria-label="Search"
                                />
                                <Button variant="outline-success">Search</Button>
                            </Form>
                            <div style={{ height: '3rem' }} />
                            <Nav className="justify-content-end flex-grow-1 pe-3">
                                <Nav.Link href="/"> <BiLogIn />   Log In</Nav.Link>
                                <Nav.Link href="/panier"> <LuShoppingBasket />  Shopping cart</Nav.Link>
                                <Nav.Link href="/command"> <LuShoppingBasket />  Your command</Nav.Link>

                            </Nav>
                        </Offcanvas.Body>
                    </Navbar.Offcanvas>
                </Container>
            </Navbar>

            {/* Le reste du contenu de votre application */}
        </>
    );
}

