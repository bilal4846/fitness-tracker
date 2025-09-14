import React from 'react';
import { Navbar, Nav, Dropdown } from 'react-bootstrap';

export default function AdminNavbar() {
  return (
    <Navbar bg="white" className="shadow-sm px-2 px-sm-3 px-md-4 py-3" style={{ minHeight: '60px' }}>
      <Navbar.Text style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Hi, Welcome back 👋</Navbar.Text>
      <Nav className="ms-auto align-items-center">
        <Dropdown>
          <Dropdown.Toggle
            variant="link"
            id="language-selector"
            style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)', padding: '8px' }}
          >
            EN
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>EN</Dropdown.Item>
            <Dropdown.Item style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>UK</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
        <Nav.Link>
          <i className="bi bi-bell" style={{ fontSize: 'clamp(20px, 5vw, 24px)', padding: '8px' }}></i>
        </Nav.Link>
        <Nav.Link>
          <span
            className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center"
            style={{ width: 'clamp(28px, 8vw, 32px)', height: 'clamp(28px, 8vw, 32px)', fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}
          >
            A
          </span>
        </Nav.Link>
      </Nav>
    </Navbar>
  );
}