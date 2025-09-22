import React, { useState, useEffect } from 'react';
import { Table, Alert, Spinner, Container } from 'react-bootstrap';
import axios from 'axios';
import Sidebar from './Sidebar';
import AdminNavbar from './Navbar';

export default function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all feedback on component mount
  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          window.location.href = '/login';
          return;
        }
        const response = await axios.get('http://localhost:3000/api/feedback', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFeedbacks(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch feedback. Please try again later.');
        setLoading(false);
      }
    };

    fetchFeedbacks();
  }, []);

  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      <Sidebar />
      <div className="flex-grow-1 bg-white">
        <AdminNavbar />
        <Container fluid className="py-4 px-2 px-sm-3 px-md-4">
          <h4 className="mb-3" style={{ fontSize: 'clamp(1.5rem, 5vw, 1.75rem)' }}>User Feedback</h4>
          {loading && <Spinner animation="border" variant="primary" />}
          {error && <Alert variant="danger">{error}</Alert>}
          {!loading && !error && (
            <Table striped bordered hover responsive style={{ minWidth: '600px' }}>
              <thead>
                <tr>
                  <th style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>#</th>
                  <th style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Name</th>
                  <th style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Email</th>
                  <th style={{ maxWidth: '300px', fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Feedback</th>
                  <th style={{ maxWidth: '300px', fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Suggestion</th>
                  <th style={{ fontSize: 'clamp(0.9rem, 3vw, 1rem)' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {feedbacks.length > 0 ? (
                  feedbacks.map((feedback, index) => (
                    <tr key={feedback._id}>
                      <td style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>{index + 1}</td>
                      <td style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>{feedback.name}</td>
                      <td style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>{feedback.email}</td>
                      <td style={{ maxWidth: '300px', overflowWrap: 'break-word', fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
                        {feedback.feedback}
                      </td>
                      <td style={{ maxWidth: '300px', overflowWrap: 'break-word', fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
                        {feedback.suggestion || '-'}
                      </td>
                      <td style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
                        {new Date(feedback.createdAt).toLocaleDateString('en-PK', { timeZone: 'Asia/Karachi' })}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center" style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
                      No feedback available.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          )}
        </Container>
      </div>
    </div>
  );
}