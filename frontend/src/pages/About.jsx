import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

// Particles configuration (same as Home.js for consistency)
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

function About() {
    const navigate = useNavigate();

    const particlesInit = async (engine) => {
        await loadSlim(engine);
    };

    // Team members data (replace images with your own)
    const teamMembers = [
        {
            name: 'Bilal Khan',
            role: 'Founder & Developer',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        },
        {
            name: 'Sarah Ahmed',
            role: 'UI/UX Designer',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        },
        {
            name: 'Ali Raza',
            role: 'Backend Developer',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        },
    ];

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
                {/* Hero Section */}
                <Container className="py-5">
                    <Row className="align-items-center justify-content-center">
                        <Col xs={12} className="text-center mb-4">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <h1
                                    className="display-4 fw-bold"
                                    style={{ color: '#0288D1', fontSize: 'clamp(1.8rem, 5vw, 2.5rem)' }}
                                >
                                    About Fitness Tracker
                                </h1>
                                <p
                                    className="text-muted mb-4"
                                    style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)', color: '#424242' }}
                                >
                                    Discover the story behind our mission to empower your fitness journey with cutting-edge tools and personalized insights.
                                </p>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>

                {/* Who We Are Section */}
                <Container className="py-5">
                    <Row className="align-items-center">
                        <Col xs={12} md={7} className="mb-4 mb-md-0 order-1 order-md-1">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                <h2
                                    className="fw-bold mb-3"
                                    style={{ color: '#0288D1', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}
                                >
                                    Who We Are
                                </h2>
                                <p
                                    className="text-muted"
                                    style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', color: '#424242' }}
                                >
                                    Fitness Tracker was created by <span style={{ color: '#0288D1', fontWeight: '600' }}>Bilal Khan</span>, a passionate student of programming and coding who loves experimenting with new technologies. This is my first official, professional website, and I'm thrilled to share it with the world. Fitness Tracker is a fully functional, completely free platform designed to help you achieve your fitness goals with ease.
                                </p>
                            </motion.div>
                        </Col>
                        <Col xs={12} md={5} className="order-2 order-md-2">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
                                }}
                            >
                                <div
                                    className="rounded-3 shadow"
                                    style={{
                                        backgroundImage: 'url("https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80")',
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        height: 'clamp(150px, 40vw, 250px)',
                                        width: '100%',
                                        maxWidth: '350px',
                                        margin: '0 auto',
                                    }}
                                />
                            </motion.div>
                        </Col>
                    </Row>
                </Container>

                {/* Our Mission Section */}
                <Container className="py-5">
                    <Row>
                        <Col xs={12}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <h2
                                    className="fw-bold mb-3 text-center"
                                    style={{ color: '#0288D1', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}
                                >
                                    Our Mission
                                </h2>
                                <p
                                    className="text-muted text-center"
                                    style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', color: '#424242' }}
                                >
                                    At Fitness Tracker, we believe in making fitness accessible, measurable, and achievable for everyone. Our platform is designed to help you take control of your health by providing intuitive tools to track your workouts, nutrition, and progress. Whether you're a beginner or a seasoned athlete, we’re here to support you every step of the way.
                                </p>
                                <p
                                    className="text-muted text-center"
                                    style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', color: '#424242' }}
                                >
                                    Founded by a team of fitness enthusiasts and tech innovators, our goal is to bridge the gap between technology and wellness. We use data-driven insights to help you understand your body better, set realistic goals, and celebrate your achievements. Join our community and start your journey towards a healthier, stronger you.
                                </p>
                                <div className="text-center">
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        onClick={() => navigate('/register')}
                                        className="shadow-sm mt-3"
                                        style={{
                                            backgroundColor: '#0288D1',
                                            borderColor: '#0288D1',
                                            fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                                            fontWeight: '600',
                                            padding: '0.6rem 1.8rem',
                                        }}
                                        as={motion.button}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        Join Now
                                    </Button>
                                </div>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>

                {/* Video Section */}
                <Container className="py-5">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h2
                            className="text-center fw-bold mb-4"
                            style={{ color: '#0288D1', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}
                        >
                            See Fitness Tracker in Action
                        </h2>
                        <Row className="justify-content-center">
                            <Col xs={12} md={8}>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.6, delay: 0.4 }}
                                    whileHover={{
                                        scale: 1.03,
                                        boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
                                    }}
                                >
                                    <Card className="shadow border-0 rounded-3 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0288D1, #B3E5FC)' }}>
                                        <div
                                            style={{
                                                position: 'relative',
                                                paddingTop: '56.25%', // 16:9 aspect ratio
                                            }}
                                        >
                                            <video
                                                controls
                                                muted
                                                style={{
                                                    position: 'absolute',
                                                    top: 0,
                                                    left: 0,
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    borderRadius: '0.5rem 0.5rem 0 0',
                                                }}
                                                className="shadow-sm"
                                            >
                                                <source
                                                    src="https://assets.mixkit.co/videos/preview/mixkit-man-doing-push-ups-in-the-gym-1294-large.mp4"
                                                    type="video/mp4"
                                                />
                                                Your browser does not support the video tag.
                                            </video>
                                        </div>
                                        <Card.Body className="text-center p-4">
                                            <Card.Text
                                                style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', color: '#FFFFFF' }}
                                            >
                                                Experience how Fitness Tracker simplifies your fitness journey with real-time insights and intuitive tools.
                                            </Card.Text>
                                        </Card.Body>
                                    </Card>
                                </motion.div>
                            </Col>
                        </Row>
                    </motion.div>
                </Container>

                {/* Team Section */}
                <Container className="py-5">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h2
                            className="text-center fw-bold mb-4"
                            style={{ color: '#0288D1', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}
                        >
                            Meet Our Team
                        </h2>
                        <p
                            className="text-center text-muted mb-5"
                            style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', color: '#424242' }}
                        >
                            Our dedicated team of innovators and fitness enthusiasts is here to make your experience exceptional.
                        </p>
                        <Row className="justify-content-center">
                            {teamMembers.map((member, index) => (
                                <Col xs={12} sm={6} md={4} className="mb-4 text-center" key={index}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 0.4 + index * 0.2 }}
                                        whileHover={{
                                            scale: 1.05,
                                        }}
                                    >
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            style={{
                                                width: 'clamp(120px, 30vw, 150px)',
                                                height: 'clamp(120px, 30vw, 150px)',
                                                borderRadius: '50%',
                                                objectFit: 'cover',
                                                marginBottom: '1rem',
                                                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                                            }}
                                        />
                                        <h4
                                            style={{ fontSize: 'clamp(1.1rem, 3vw, 1.3rem)', color: '#0288D1', fontWeight: '600' }}
                                        >
                                            {member.name}
                                        </h4>
                                        <p
                                            style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)', color: '#424242' }}
                                        >
                                            {member.role}
                                        </p>
                                    </motion.div>
                                </Col>
                            ))}
                        </Row>
                    </motion.div>
                </Container>

                {/* CTA Section */}
                <Container className="py-5 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h2
                            className="fw-bold mb-4"
                            style={{ color: '#0288D1', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}
                        >
                            Ready to Transform Your Fitness?
                        </h2>
                        <p
                            className="text-muted mb-4"
                            style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', color: '#424242' }}
                        >
                            Join our community today and start tracking your workouts, nutrition, and progress with ease.
                        </p>
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={() => navigate('/register')}
                            className="shadow-sm"
                            style={{
                                backgroundColor: '#0288D1',
                                borderColor: '#0288D1',
                                fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                                fontWeight: '600',
                                padding: '0.6rem 1.8rem',
                            }}
                            as={motion.button}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Get Started
                        </Button>
                    </motion.div>
                </Container>
            </motion.div>
        </div>
    );
}

export default About;