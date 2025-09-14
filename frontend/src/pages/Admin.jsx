import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import { Container, Row, Col, Card, Table, Button, Form } from 'react-bootstrap';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode'; // Added for token decode
import 'bootstrap/dist/css/bootstrap.min.css';

// Particles configuration (same as home)
const particlesOptions = {
  particles: {
    number: { value: 50, density: { enable: true, value_area: 800 } },
    color: { value: '#B3E5FC' },
    shape: { type: 'circle' },
    opacity: { value: 0.5, random: true },
    size: { value: 3, random: true },
    move: { enable: true, speed: 2, random: true, out_mode: 'out' },
    links: { enable: true, distance: 150, color: '#B3E5FC', opacity: 0.4, width: 1 },
  },
  interactivity: {
    events: { onhover: { enable: true, mode: 'repulse' } },
    modes: { repulse: { distance: 200, duration: 0.4 } },
  },
  retina_detect: true,
  background: { color: 'transparent' },
};
function AdminPanel() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  // Fetch users from backend
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }
        const res = await axios.get('http://localhost:3000/api/auth/users', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data.users);
        setLoading(false);
      } catch (err) {
        console.error('Fetch users error:', err.response?.data || err);
        localStorage.removeItem('token');
        navigate('/login');
      }
    };
    fetchUsers();
  }, [navigate]);

  // Update user role
  const updateUserRole = async (userId, newRole) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const decoded = jwtDecode(token);
      if (userId === decoded.id.toString()) { // Prevent self-role change
        alert('You cannot change your own role');
        return;
      }
      const res = await axios.put(
        `http://localhost:3000/api/auth/users/${userId}/role`,
        { role: newRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Instant state update without reload
      setUsers(users.map(user => user._id === userId ? { ...user, role: res.data.user.role } : user));
      alert('Role updated successfully');
    } catch (err) {
      console.error('Role update error:', err.response?.data || err);
      alert(`Failed to update role: ${err.response?.data?.message || 'Server error'}`);
    }
  };

  // Filter users based on search
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) || user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="position-relative min-vh-100"
      style={{
        background: 'linear-gradient(to bottom, #E3F2FD, #FFFFFF)',
        paddingTop: '64px',
        paddingBottom: '2rem',
        overflowX: 'hidden',
        fontFamily: '"Poppins", sans-serif',
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesOptions}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -10 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ position: 'relative', zIndex: 1 }}
      >
        {/* Admin Dashboard Header */}
        <Container className="py-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1
              className="display-4 fw-bold text-center"
              style={{ color: '#0288D1', fontSize: '2rem' }}
            >
              Admin Panel - Fitness Tracker
            </h1>
            <p
              className="text-muted text-center mb-4"
              style={{ fontSize: '1.1rem', color: '#424242' }}
            >
              Manage users, view stats, and oversee the app.
            </p>
          </motion.div>
        </Container>

        {/* Stats Cards */}
        <Container className="py-3">
          <Row>
            <Col xs={12} sm={4} className="mb-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ scale: 1.03, boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}
              >
                <Card
                  className="h-100 shadow-sm border-0 text-center"
                  style={{
                    padding: '1.5rem',
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(5px)',
                  }}
                >
                  <Card.Title style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}>
                    Total Users
                  </Card.Title>
                  <Card.Text style={{ fontSize: '2rem', color: '#424242' }}>
                    {users.length}
                  </Card.Text>
                </Card>
              </motion.div>
            </Col>
            <Col xs={12} sm={4} className="mb-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                whileHover={{ scale: 1.03, boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}
              >
                <Card
                  className="h-100 shadow-sm border-0 text-center"
                  style={{
                    padding: '1.5rem',
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(5px)',
                  }}
                >
                  <Card.Title style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}>
                    Active Admins
                  </Card.Title>
                  <Card.Text style={{ fontSize: '2rem', color: '#424242' }}>
                    {users.filter(u => u.role === 'admin').length}
                  </Card.Text>
                </Card>
              </motion.div>
            </Col>
            <Col xs={12} sm={4} className="mb-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                whileHover={{ scale: 1.03, boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}
              >
                <Card
                  className="h-100 shadow-sm border-0 text-center"
                  style={{
                    padding: '1.5rem',
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(5px)',
                  }}
                >
                  <Card.Title style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}>
                    Total Workouts
                  </Card.Title>
                  <Card.Text style={{ fontSize: '2rem', color: '#424242' }}>
                    1,234 {/* Fetch from API */}
                  </Card.Text>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </Container>

        {/* User Management Table */}
        <Container className="py-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2
              className="fw-bold mb-4"
              style={{ color: '#0288D1', fontSize: '1.8rem' }}
            >
              User Management
            </h2>
            <Form className="mb-3">
              <Form.Control
                type="text"
                placeholder="Search by name or email"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ fontSize: '1rem' }}
              />
            </Form>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <Form.Select
                          value={user.role}
                          onChange={(e) => updateUserRole(user._id, e.target.value)}
                          style={{ fontSize: '0.9rem' }}
                        >
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </Form.Select>
                      </td>
                      <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td>
                        <Button
                          variant="primary"
                          size="sm"
                          className="me-2"
                          style={{ backgroundColor: '#0288D1', borderColor: '#0288D1' }}
                          onClick={() => navigate(`/admin/users/${user._id}`)}
                        >
                          Edit
                        </Button>
                        <Button variant="danger" size="sm">
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </motion.div>
        </Container>

        {/* Logout */}
        <Container className="py-5 text-center">
          <Button
            variant="primary"
            size="lg"
            onClick={() => {
              localStorage.removeItem('token');
              navigate('/login');
            }}
            className="shadow-sm"
            style={{
              backgroundColor: '#0288D1',
              borderColor: '#0288D1',
              fontSize: '0.9rem',
              fontWeight: '600',
              padding: '0.6rem 1.8rem',
            }}
            as={motion.button}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Logout
          </Button>
        </Container>
      </motion.div>
    </div>
  );
}

export default AdminPanel;