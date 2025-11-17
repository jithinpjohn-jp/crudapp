import React from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="md" className="px-3">
      <Container className="d-flex justify-content-between">
        <Navbar.Brand>Expense Tracker</Navbar.Brand>

        <Nav className="d-flex gap-3">
          <Nav.Link as={Link} to="/" className="text-white">
            Home
          </Nav.Link>

          <Nav.Link as={Link} to="/transactions" className="text-white">
            Transactions
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default NavBar;
