import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { Container, Form, Button } from 'react-bootstrap';
import Sidebar from './Sidebar';
import AdminNavbar from './Navbar';

export default function AdminUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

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

  const updateUserRole = async (userId, newRole) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const decoded = jwtDecode(token);
      if (userId === decoded.id.toString()) {
        alert('You cannot change your own role');
        return;
      }
      const res = await axios.put(
        `http://localhost:3000/api/auth/users/${userId}/role`,
        { role: newRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUsers(users.map(user => (user._id === userId ? { ...user, role: res.data.user.role } : user)));
      alert('Role updated successfully');
    } catch (err) {
      console.error('Role update error:', err.response?.data || err);
      alert(`Failed to update role: ${err.response?.data?.message || 'Server error'}`);
    }
  };

  const deleteUser = async (userId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const decoded = jwtDecode(token);
      if (userId === decoded.id.toString()) {
        alert('You cannot delete your own account');
        return;
      }
      await axios.delete(`http://localhost:3000/api/auth/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(users.filter(user => user._id !== userId));
      alert('User deleted successfully');
    } catch (err) {
      console.error('Delete user error:', err.response?.data || err);
      alert(`Failed to delete user: ${err.response?.data?.message || 'Server error'}`);
    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) || user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      <Sidebar />
      <div className="flex-grow-1 bg-white">
        <AdminNavbar />
        <Container fluid className="py-4 px-2 px-sm-3 px-md-4">
          <h4 className="mb-3" style={{ fontSize: 'clamp(1.5rem, 5vw, 1.75rem)' }}>User Management</h4>
          <Form.Control
            type="text"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-3"
            style={{ maxWidth: '100%', width: 'min(400px, 100%)' }}
          />
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="table table-striped table-bordered table-hover" style={{ minWidth: '600px' }}>
                <thead>
                  <tr>
                    <th style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Name</th>
                    <th style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Email</th>
                    <th style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Role</th>
                    <th style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Joined</th>
                    <th style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user._id}>
                      <td style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>{user.name}</td>
                      <td style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>{user.email}</td>
                      <td>
                        <Form.Select
                          value={user.role}
                          onChange={(e) => updateUserRole(user._id, e.target.value)}
                          style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}
                        >
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </Form.Select>
                      </td>
                      <td style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td>
                        <Button
                          variant="danger"
                          size="sm"
                          className="w-100 w-md-auto mt-2 mt-md-0"
                          onClick={() => deleteUser(user._id)}
                          style={{ fontSize: 'clamp(0.8rem, 2vw, 0.9rem)' }}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Container>
      </div>
    </div>
  );
}