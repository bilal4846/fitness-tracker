import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { Container, Row, Col, ListGroup } from 'react-bootstrap';
import { Pie, Bar, Radar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, PointElement, LineElement, RadialLinearScale, Tooltip, Legend } from 'chart.js';
import Sidebar from './Sidebar';
import AdminNavbar from './Navbar';
import KpiCard from './KpiCard';
import NewsItem from './NewsItem';
import TimelineItem from './TimelineItem';
import TrafficCard from './TrafficCard';
import TaskChecklist from './TaskChecklist';
import axios from 'axios';
ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, PointElement, LineElement, RadialLinearScale, Tooltip, Legend);

export default function Dashboard() {
    const navigate = useNavigate();
    const [userStats, setUserStats] = useState({ newUsers: 0, dailyTraffic: 0, trafficGrowth: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    navigate('/login');
                    return;
                }
                const decoded = jwtDecode(token);
                if (decoded.role !== 'admin') {
                    navigate('/');
                    return;
                }

                // Fetch dynamic stats from backend (assume /api/auth/stats endpoint)
                const res = await axios.get('http://localhost:3000/api/auth/stats', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setUserStats({
                    newUsers: res.data.newUsers,
                    dailyTraffic: res.data.dailyTraffic,
                    trafficGrowth: res.data.trafficGrowth,
                });
            } catch (err) {
                console.error('Fetch stats error:', err);
            }
        };

        fetchStats();
        const interval = setInterval(fetchStats, 30000); // Poll every 30 seconds for real-time updates
        return () => clearInterval(interval);
    }, [navigate]);

    const pieData = {
        labels: ['America', 'Asia', 'Europe', 'Africa'],
        datasets: [{
            data: [300, 200, 150, 100],
            backgroundColor: ['#0288D1', '#FDD835', '#AB47BC', '#FF5722'],
        }],
    };

    const barData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
        datasets: [
            { label: 'Team A', data: [30, 40, 35, 50, 49, 60, 70, 91, 125], backgroundColor: '#0288D1' },
            { label: 'Team B', data: [20, 30, 25, 40, 39, 50, 60, 81, 115], backgroundColor: '#FDD835' },
        ],
    };

    const horizontalBarData = {
        labels: ['Italy', 'Japan', 'China', 'Canada', 'France'],
        datasets: [{
            label: 'Conversion Rate',
            data: [65, 59, 80, 81, 56],
            backgroundColor: '#0288D1',
        }],
    };

    const radarData = {
        labels: ['English', 'Math', 'History', 'Physics', 'Geography', 'Chinese'],
        datasets: [
            { label: 'Series 1', data: [65, 59, 90, 81, 56, 55], borderColor: '#0288D1', fill: true },
            { label: 'Series 2', data: [28, 48, 40, 19, 96, 27], borderColor: '#FDD835', fill: true },
            { label: 'Series 3', data: [18, 38, 30, 29, 76, 37], borderColor: '#AB47BC', fill: true },
        ],
    };

    const chartOptions = {
        maintainAspectRatio: false,
        plugins: { legend: { position: 'top', labels: { font: { size: 'clamp(10px, 2vw, 12px)' } } } },
        scales: { x: { ticks: { font: { size: 'clamp(10px, 2vw, 12px)' } } }, y: { ticks: { font: { size: 'clamp(10px, 2vw, 12px)' } } } }
    };

    return (
        <div className="d-flex" style={{ minHeight: '100vh' }}>
            <Sidebar />
            <div className="flex-grow-1 bg-white">
                <AdminNavbar />
                <Container fluid className="py-4 px-2 px-sm-3 px-md-4">
                    <Row className="mb-4">
                        <Col xs={12} sm={6} md={4} lg={3} className="mb-3">
                            <KpiCard title="Weekly Sales" value="714k" growth="+2.6%" bgColor="#dbeafe" iconClass="bi-currency-dollar" />
                        </Col>
                        <Col xs={12} sm={6} md={4} lg={3} className="mb-3">
                            <KpiCard title="New Users" value={userStats.newUsers} growth="-0.1%" bgColor="#e9d5ff" iconClass="bi-people" />
                        </Col>
                        <Col xs={12} sm={6} md={4} lg={3} className="mb-3">
                            <KpiCard title="Purchase Orders" value="1.72m" growth="+2.8%" bgColor="#fef9c3" iconClass="bi-cart" />
                        </Col>
                        <Col xs={12} sm={6} md={4} lg={3} className="mb-3">
                            <KpiCard title="Messages" value="234" growth="+3.6%" bgColor="#fee2e2" iconClass="bi-chat" />
                        </Col>
                        <Col xs={12} sm={6} md={4} lg={3} className="mb-3">
                            <KpiCard title="Daily Visitors" value={userStats.dailyTraffic} growth={userStats.trafficGrowth} bgColor="#d1fae5" iconClass="bi-people-fill" />
                        </Col>
                    </Row>
                    <Row className="mb-4">
                        <Col xs={12} md={6} className="mb-3">
                            <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>Current Visits</h5>
                            <div style={{ height: 'clamp(150px, 50vw, 200px)' }}>
                                <Pie data={pieData} options={{ ...chartOptions, plugins: { legend: { position: 'right' } } }} />
                            </div>
                        </Col>
                        <Col xs={12} md={6} className="mb-3">
                            <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>Website Visits</h5>
                            <div style={{ height: 'clamp(150px, 50vw, 200px)' }}>
                                <Bar data={barData} options={chartOptions} />
                            </div>
                        </Col>
                        <Col xs={12} md={6} className="mb-3">
                            <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>Conversion Rates</h5>
                            <div style={{ height: 'clamp(150px, 50vw, 200px)' }}>
                                <Bar
                                    data={horizontalBarData}
                                    options={{
                                        ...chartOptions,
                                        indexAxis: 'y',
                                        plugins: { legend: { display: false } },
                                        scales: { x: { beginAtZero: true, ticks: { font: { size: 'clamp(10px, 2vw, 12px)' } } } }
                                    }}
                                />
                            </div>
                        </Col>
                        <Col xs={12} md={6} className="mb-3">
                            <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>Current Subject</h5>
                            <div style={{ height: 'clamp(150px, 50vw, 200px)' }}>
                                <Radar data={radarData} options={chartOptions} />
                            </div>
                        </Col>
                    </Row>
                    <Row className="mb-4">
                        <Col xs={12}>
                            <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>News</h5>
                            <NewsItem
                                title="New Feature Released"
                                summary="We’ve added new analytics tools to track user progress."
                            />
                            <NewsItem
                                title="System Update"
                                summary="Improved performance and bug fixes."
                            />
                            <NewsItem
                                title="User Feedback"
                                summary="Positive reviews on our latest update."
                            />
                            <NewsItem
                                title="New Partnership"
                                summary="Collaborating with top fitness brands."
                            />
                            <NewsItem
                                title="Upcoming Event"
                                summary="Join our fitness webinar next week."
                            />
                        </Col>
                    </Row>
                    <Row className="mb-4">
                        <Col xs={12}>
                            <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>Order Timeline</h5>
                            <ListGroup>
                                <TimelineItem id="12345" amount="$500" date="2025-09-01" isLatest={true} />
                                <TimelineItem id="12346" amount="$300" date="2025-08-30" />
                                <TimelineItem id="12347" amount="$700" date="2025-08-29" />
                            </ListGroup>
                        </Col>
                    </Row>
                    <Row>
                        <Col xs={12} md={6} className="mb-3">
                            <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>Traffic by Site</h5>
                            <Row>
                                <Col xs={12} sm={6} className="mb-3">
                                    <TrafficCard site="Facebook" visits="19.5k" iconClass="bi-facebook" />
                                </Col>
                                <Col xs={12} sm={6} className="mb-3">
                                    <TrafficCard site="Google" visits="91.2k" iconClass="bi-google" />
                                </Col>
                                <Col xs={12} sm={6} className="mb-3">
                                    <TrafficCard site="LinkedIn" visits="69.8k" iconClass="bi-linkedin" />
                                </Col>
                                <Col xs={12} sm={6} className="mb-3">
                                    <TrafficCard site="Twitter" visits="84.9k" iconClass="bi-twitter" />
                                </Col>
                            </Row>
                        </Col>
                        <Col xs={12} md={6}>
                            <TaskChecklist tasks={[
                                'Prepare Monthly Report',
                                'Design New Marketing Campaign',
                                'Update User Database',
                                'Review Product Listings',
                            ]} />
                        </Col>
                    </Row>
                </Container>
            </div>
        </div>
    );
}