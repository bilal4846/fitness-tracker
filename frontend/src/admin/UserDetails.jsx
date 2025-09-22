import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Accordion, Card, Alert } from 'react-bootstrap';
import Sidebar from './Sidebar';
import AdminNavbar from './Navbar';

export default function UserDetails() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('No authentication token found. Please login again.');
          navigate('/login');
          return;
        }

        // Fetch all users
        console.log('Fetching users from /api/auth/users');
        const resUsers = await axios.get('http://localhost:3000/api/auth/users', {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log('Users response:', resUsers.data);
        const usersList = resUsers.data.users || [];
        setUsers(usersList);
        setLoading(false);
      } catch (err) {
        console.error('Fetch users error:', err.response?.data || err.message);
        setError(err.response?.data?.message || 'Failed to fetch users. Please try again.');
        setLoading(false);
      }
    };
    fetchUsers();
  }, [navigate]);

  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      <Sidebar />
      <div className="flex-grow-1 bg-white">
        <AdminNavbar />
        <Container fluid className="py-4 px-2 px-sm-3 px-md-4">
          <h4 className="mb-3" style={{ fontSize: 'clamp(1.5rem, 5vw, 1.75rem)' }}>User Details</h4>
          {error && <Alert variant="danger">{error}</Alert>}
          {loading ? (
            <p>Loading...</p>
          ) : (
            <Accordion alwaysOpen>
              {users.map(user => (
                <Accordion.Item eventKey={user._id} key={user._id}>
                  <Accordion.Header style={{ fontSize: 'clamp(1rem, 3vw, 1.1rem)' }}>
                    {user.name} ({user.email})
                  </Accordion.Header>
                  <Accordion.Body>
                    <Card className="mb-3 shadow-sm border-0 rounded-3 p-3">
                      <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>Profile</h5>
                      <p>Name: {user.name}</p>
                      <p>Email: {user.email}</p>
                      <p>Joined: {new Date(user.createdAt).toLocaleDateString('en-PK')}</p>
                      <p>Role: {user.role}</p>
                    </Card>
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          )}
        </Container>
      </div>
    </div>
  );
}