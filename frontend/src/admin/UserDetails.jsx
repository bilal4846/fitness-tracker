import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Accordion, Card, Table, Button, Alert } from 'react-bootstrap';
import Sidebar from './Sidebar';
import AdminNavbar from './Navbar';

export default function UserDetails() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [userData, setUserData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsersAndData = async () => {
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

        // Fetch data for each user
        const data = {};
        for (const user of usersList) {
          console.log(`Fetching data for user: ${user._id} (${user.name})`);
          try {
            const [resWorkouts, resNutrition, resProgress] = await Promise.all([
              axios.get(`http://localhost:3000/api/workouts?userId=${user._id}`, {
                headers: { Authorization: `Bearer ${token}` },
              }).catch(err => {
                console.error(`Error fetching workouts for user ${user._id}:`, err.response?.data || err.message);
                return { data: [] };
              }),
              axios.get(`http://localhost:3000/api/nutrition?userId=${user._id}`, {
                headers: { Authorization: `Bearer ${token}` },
              }).catch(err => {
                console.error(`Error fetching nutrition for user ${user._id}:`, err.response?.data || err.message);
                return { data: [] };
              }),
              axios.get(`http://localhost:3000/api/progress?userId=${user._id}`, {
                headers: { Authorization: `Bearer ${token}` },
              }).catch(err => {
                console.error(`Error fetching progress for user ${user._id}:`, err.response?.data || err.message);
                return { data: [] };
              }),
            ]);

            data[user._id] = {
              profile: user,
              workouts: groupByDate(Array.isArray(resWorkouts.data) ? resWorkouts.data : []),
              nutrition: groupByDate(Array.isArray(resNutrition.data) ? resNutrition.data : []),
              progress: groupByDate(Array.isArray(resProgress.data) ? resProgress.data : []),
            };
            console.log(`Data for user ${user._id}:`, data[user._id]);
          } catch (err) {
            console.error(`Error processing data for user ${user._id}:`, err.response?.data || err.message);
            setError(`Failed to process data for user ${user.name}. Check console for details.`);
            data[user._id] = { profile: user, workouts: {}, nutrition: {}, progress: {} };
          }
        }
        setUserData(data);
        setLoading(false);
      } catch (err) {
        console.error('Fetch users error:', err.response?.data || err.message);
        setError(err.response?.data?.message || 'Failed to fetch users. Please try again.');
        setLoading(false);
      }
    };
    fetchUsersAndData();
  }, [navigate]);

  const groupByDate = (items) => {
    const grouped = {};
    if (!Array.isArray(items)) {
      console.warn('groupByDate received non-array items:', items);
      return grouped;
    }
    items.forEach(item => {
      if (!item || !item.date && !item.createdAt) {
        console.warn('Invalid item in groupByDate:', item);
        return;
      }
      const date = new Date(item.date || item.createdAt).toLocaleDateString('en-PK', {
        timeZone: 'Asia/Karachi',
      });
      if (!grouped[date]) grouped[date] = [];
      grouped[date].push(item);
    });
    return grouped;
  };

  const handleDelete = async (userId, type, itemId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:3000/api/${type}/${itemId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserData(prev => ({
        ...prev,
        [userId]: {
          ...prev[userId],
          [type]: {
            ...prev[userId][type],
            [Object.keys(prev[userId][type]).find(date =>
              prev[userId][type][date].some(item => item._id === itemId)
            )]: prev[userId][type][Object.keys(prev[userId][type]).find(date =>
              prev[userId][type][date].some(item => item._id === itemId)
            )].filter(item => item._id !== itemId),
          },
        },
      }));
      alert(`${type.charAt(0).toUpperCase() + type.slice(1)} entry deleted successfully`);
    } catch (err) {
      console.error(`Delete ${type} error:`, err.response?.data || err.message);
      setError(err.response?.data?.message || `Failed to delete ${type} entry`);
    }
  };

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
                    <Card className="mb-3 shadow-sm border-0 rounded-3 p-3">
                      <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>Workouts</h5>
                      {Object.keys(userData[user._id]?.workouts || {}).length === 0 ? (
                        <p>No workouts recorded</p>
                      ) : (
                        Object.keys(userData[user._id].workouts).map(date => (
                          <div key={date}>
                            <h6 style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)' }}>{date}</h6>
                            <Table striped bordered hover responsive style={{ minWidth: '600px', fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
                              <thead>
                                <tr>
                                  <th>Exercise</th>
                                  <th>Category</th>
                                  <th>Sets</th>
                                  <th>Reps</th>
                                  <th>Weight</th>
                                  <th>Notes</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {userData[user._id].workouts[date].map((workout, index) => (
                                  <tr key={index}>
                                    <td>{workout.name}</td>
                                    <td>{workout.category}</td>
                                    <td>{workout.sets}</td>
                                    <td>{workout.reps}</td>
                                    <td>{workout.weight || '-'}</td>
                                    <td>{workout.notes || '-'}</td>
                                    <td>
                                      <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() => handleDelete(user._id, 'workouts', workout._id)}
                                      >
                                        Delete
                                      </Button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </Table>
                          </div>
                        ))
                      )}
                    </Card>
                    <Card className="mb-3 shadow-sm border-0 rounded-3 p-3">
                      <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>Nutrition</h5>
                      {Object.keys(userData[user._id]?.nutrition || {}).length === 0 ? (
                        <p>No nutrition recorded</p>
                      ) : (
                        Object.keys(userData[user._id].nutrition).map(date => (
                          <div key={date}>
                            <h6 style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)' }}>{date}</h6>
                            <Table striped bordered hover responsive style={{ minWidth: '600px', fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
                              <thead>
                                <tr>
                                  <th>Meal Type</th>
                                  <th>Food Item</th>
                                  <th>Quantity</th>
                                  <th>Calories</th>
                                  <th>Macros</th>
                                  <th>Notes</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {userData[user._id].nutrition[date].map((nutrition, index) => (
                                  <tr key={index}>
                                    <td>{nutrition.mealType}</td>
                                    <td>{nutrition.items.map(item => item.name).join(', ')}</td>
                                    <td>{nutrition.items.map(item => item.quantity).join(', ')}</td>
                                    <td>{nutrition.items.reduce((sum, item) => sum + (item.calories || 0), 0)}</td>
                                    <td>
                                      {nutrition.items.map(item =>
                                        `P: ${item.protein || 0}g, C: ${item.carbs || 0}g, F: ${item.fat || 0}g`
                                      ).join(', ')}
                                    </td>
                                    <td>{nutrition.notes || '-'}</td>
                                    <td>
                                      <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() => handleDelete(user._id, 'nutrition', nutrition._id)}
                                      >
                                        Delete
                                      </Button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </Table>
                          </div>
                        ))
                      )}
                    </Card>
                    <Card className="mb-3 shadow-sm border-0 rounded-3 p-3">
                      <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>Progress</h5>
                      {Object.keys(userData[user._id]?.progress || {}).length === 0 ? (
                        <p>No progress recorded</p>
                      ) : (
                        Object.keys(userData[user._id].progress).map(date => (
                          <div key={date}>
                            <h6 style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)' }}>{date}</h6>
                            <Table striped bordered hover responsive style={{ minWidth: '600px', fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
                              <thead>
                                <tr>
                                  <th>Weight</th>
                                  <th>Body Measurements</th>
                                  <th>Performance Metrics</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {userData[user._id].progress[date].map((progress, index) => (
                                  <tr key={index}>
                                    <td>{progress.weight || '-'}</td>
                                    <td>
                                      {progress.bodyMeasurements
                                        ? `Chest: ${progress.bodyMeasurements.chest || '-'}cm, Arms: ${progress.bodyMeasurements.arms || '-'}cm, Hips: ${progress.bodyMeasurements.hips || '-'}cm, Legs: ${progress.bodyMeasurements.legs || '-'}cm`
                                        : '-'}
                                    </td>
                                    <td>{progress.performanceMetrics || '-'}</td>
                                    <td>
                                      <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() => handleDelete(user._id, 'progress', progress._id)}
                                      >
                                        Delete
                                      </Button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </Table>
                          </div>
                        ))
                      )}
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