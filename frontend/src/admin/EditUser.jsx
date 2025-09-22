import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import Sidebar from './Sidebar';
import AdminNavbar from './Navbar';

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('No authentication token found. Please login again.');
          navigate('/login');
          return;
        }
        // Fetch specific user data
        const res = await axios.get(`http://localhost:3000/api/auth/users`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const user = res.data.users.find(u => u._id === id);
        if (!user) {
          setError('User not found');
          setLoading(false);
          return;
        }
        setFormData({
          name: user.name,
          email: user.email,
          password: '',
          role: user.role,
        });
        setLoading(false);
      } catch (err) {
        console.error('Fetch user error:', err.response?.data || err);
        setError(err.response?.data?.message || 'Failed to fetch user data. Please try again.');
        setLoading(false);
      }
    };
    fetchUser();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('No authentication token found. Please login again.');
        navigate('/login');
        return;
      }
      await axios.put(
        `http://localhost:3000/api/auth/users/${id}`,
        { ...formData, password: formData.password || undefined },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('User updated successfully');
      navigate('/admin/users');
    } catch (err) {
      console.error('Edit user error:', err.response?.data || err);
      setError(err.response?.data?.message || 'Failed to update user. Please try again.');
    }
  };

  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      <Sidebar />
      <div className="flex-grow-1 bg-white">
        <AdminNavbar />
        <Container fluid className="py-4 px-2 px-sm-3 px-md-4">
          <h4 className="mb-3" style={{ fontSize: 'clamp(1.5rem, 5vw, 1.75rem)' }}>Edit User</h4>
          {error && <Alert variant="danger">{error}</Alert>}
          {loading ? (
            <p>Loading...</p>
          ) : (
            <Form onSubmit={handleSubmit} style={{ maxWidth: '500px' }}>
              <Form.Group className="mb-3">
                <Form.Label style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Name</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Password (leave blank to keep unchanged)</Form.Label>
                <Form.Control
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Enter new password"
                  style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Role</Form.Label>
                <Form.Select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </Form.Select>
              </Form.Group>
              <Button
                variant="primary"
                type="submit"
                style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}
              >
                Save Changes
              </Button>
            </Form>
          )}
        </Container>
      </div>
    </div>
  );
}