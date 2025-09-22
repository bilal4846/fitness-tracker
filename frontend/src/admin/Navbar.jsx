import React from 'react';
import { Navbar, Nav, Dropdown, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom'; // CHANGE 1: Added useNavigate

export default function AdminNavbar() {
  const navigate = useNavigate(); // CHANGE 2: Initialize navigate

  const handleLogout = () => {
    localStorage.removeItem('token'); // Remove token
    window.dispatchEvent(new Event('authChange')); // Trigger auth change
    navigate('/login'); // Redirect to login
  };

  return (
    <Navbar bg="white" className="shadow-sm px-2 px-sm-3 px-md-4 py-3" style={{ minHeight: '60px' }}>
      <Navbar.Text style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Hi, Welcome back 👋</Navbar.Text>
      <Nav className="ms-auto align-items-center gap-2"> {/* CHANGE 3: Added gap-2 for spacing */}
        {/* CHANGE 4: Added Home Button */}
        <Button
          variant="outline-primary"
          size="sm"
          onClick={() => navigate('/')}
          style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)', padding: '6px 12px' }}
        >
          Home
        </Button>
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
        {/* CHANGE 5: Added Logout Button */}
        <Button
          variant="primary"
          size="sm"
          onClick={handleLogout}
          style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)', padding: '6px 12px' }}
        >
          Logout
        </Button>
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