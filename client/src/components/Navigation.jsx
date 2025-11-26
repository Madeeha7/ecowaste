import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Navigation = () => {
    return (
        <Navbar bg="dark" variant="dark" expand="lg" className="py-3 shadow-sm">
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-bold text-success">
                    🌱 EcoWaste
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/" className="mx-2">Home</Nav.Link>
                        <Nav.Link as={Link} to="/dashboard" className="mx-2">Dashboard</Nav.Link>
                        <Nav.Link as={Link} to="/marketplace" className="mx-2">Marketplace</Nav.Link>
                        <Nav.Link as={Link} to="/grievance" className="mx-2">Grievance</Nav.Link>
                        <Button as={Link} to="/login" variant="outline-light" className="ms-3 rounded-pill px-4">Login</Button>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;
