import { Image } from 'react-bootstrap';
import {
    Navbar,
    Container,
    Nav,
    NavDropdown,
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
                                <Nav.Link href="login"> <BiLogIn />   Log In</Nav.Link>
                                <Nav.Link href="/panier"> <LuShoppingBasket />  Shopping cart</Nav.Link>
                                <NavDropdown title="Dropdown" id="offcanvasNavbarDropdown">
                                    <NavDropdown.Item href="#action3">Dropdown Item 1</NavDropdown.Item>
                                    <NavDropdown.Item href="#action4">Dropdown Item 2</NavDropdown.Item>
                                    <NavDropdown.Divider />
                                    <NavDropdown.Item href="#action5">
                                        Divided Item
                                    </NavDropdown.Item>
                                </NavDropdown>
                            </Nav>
                        </Offcanvas.Body>
                    </Navbar.Offcanvas>
                </Container>
            </Navbar>

            {/* Le reste du contenu de votre application */}
        </>
    );
}

