import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Navbar, Nav, Button, Badge } from 'react-bootstrap';

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(window.innerWidth < 768);

  return (
    <div
      className={`bg-light d-flex flex-column vh-100 p-3`}
      style={{
        maxWidth: collapsed ? '80px' : '250px',
        width: '100%',
        transition: 'max-width 0.3s',
        backgroundColor: '#f9fafc',
        overflowY: 'auto'
      }}
    >
      <Navbar.Brand className="mb-3 d-flex align-items-center" style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)' }}>
        {!collapsed ? <span>Fitness Tracker</span> : <span>FT</span>}
      </Navbar.Brand>
      <div className="d-flex align-items-center mb-3">
        {!collapsed && (
          <>
            <span style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>Team 1</span>
            <Badge bg="secondary" className="ms-2" style={{ fontSize: 'clamp(0.8rem, 2vw, 0.9rem)' }}>Free</Badge>
          </>
        )}
      </div>
      <Nav className="flex-column">
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            `nav-link mb-2 ${isActive ? 'bg-primary bg-opacity-10 text-primary' : ''}`
          }
          style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/admin/users"
          className="nav-link mb-2"
          style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}
        >
          User
        </NavLink>
        <NavLink
          to="/admin/user-details"
          className="nav-link mb-2"
          style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}
        >
          User Details
        </NavLink>
      </Nav>
      <div className="mt-auto text-center">
        {!collapsed && (
          <div className="mb-3">
            <h6 style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>More features?</h6>
            <Button
              variant="primary"
              className="w-100"
              style={{
                background: 'linear-gradient(45deg, #0288D1, #B3E5FC)',
                border: 'none',
                fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)'
              }}
            >
              Upgrade to Pro
            </Button>
          </div>
        )}
        <Button
          variant="outline-secondary"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="w-100"
          style={{ fontSize: 'clamp(0.8rem, 2vw, 0.9rem)' }}
        >
          {collapsed ? '>>' : '<<'}
        </Button>
      </div>
    </div>
  );
}