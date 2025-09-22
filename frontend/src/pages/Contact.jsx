import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import { Container, Row, Col, Button, Card, Form } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

// Particles configuration (same as About.js for consistency)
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

function Contact() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        feedback: '',
        suggestion: '',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // Validation state
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        feedback: '',
        suggestion: '',
    });

    // Simple email regex (reasonable for client-side)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateField = (name, value) => {
        const trimmed = String(value || '').trim();

        switch (name) {
            case 'name':
                if (!trimmed) return 'Name is required';
                if (trimmed.length < 2) return 'Name must be at least 2 characters';
                if (trimmed.length > 60) return 'Name is too long';
                return '';
            case 'email':
                if (!trimmed) return 'Email is required';
                if (!emailRegex.test(trimmed)) return 'Enter a valid email address';
                return '';
            case 'feedback':
                if (!trimmed) return 'Feedback is required';
                if (trimmed.length < 10) return 'Feedback must be at least 10 characters';
                if (trimmed.length > 1000) return 'Feedback is too long';
                return '';
            case 'suggestion':
                // optional but if provided apply limit
                if (!trimmed) return '';
                if (trimmed.length < 5) return 'Suggestion (if provided) should be at least 5 characters';
                if (trimmed.length > 1000) return 'Suggestion is too long';
                return '';
            default:
                return '';
        }
    };

    const validateAll = () => {
        const newErrors = {
            name: validateField('name', formData.name),
            email: validateField('email', formData.email),
            feedback: validateField('feedback', formData.feedback),
            suggestion: validateField('suggestion', formData.suggestion),
        };
        setErrors(newErrors);

        // valid if all values are empty strings
        return Object.values(newErrors).every((err) => !err);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // live-validate this field
        setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        // final trim on submit
        const trimmedData = {
            name: formData.name.trim(),
            email: formData.email.trim(),
            feedback: formData.feedback.trim(),
            suggestion: formData.suggestion.trim(),
        };
        setFormData(trimmedData);

        // validate before sending
        const isValid = validateAll();
        if (!isValid) {
            setMessage('Please fix the errors in the form before submitting.');
            return;
        }

        setLoading(true);

        try {
            const res = await axios.post('http://localhost:3000/api/feedback', trimmedData);
            setMessage(res.data.message || 'Feedback submitted successfully');
            setFormData({ name: '', email: '', feedback: '', suggestion: '' });
            setErrors({ name: '', email: '', feedback: '', suggestion: '' });
        } catch (error) {
            setMessage(error.response?.data?.message || 'Error: Server connection failed');
        } finally {
            setLoading(false);
        }
    };

    const particlesInit = async (engine) => {
        await loadSlim(engine);
    };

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
                                    Contact Fitness Tracker
                                </h1>
                                <p
                                    className="text-muted mb-4"
                                    style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)', color: '#424242' }}
                                >
                                    Got questions or feedback? Reach out to us via email, social media, or our form below. We're here to support your fitness journey!
                                </p>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>

                {/* Contact Methods Section */}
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
                                    Get in Touch
                                </h2>
                                <p
                                    className="text-muted"
                                    style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', color: '#424242' }}
                                >
                                    We love hearing from our community! Contact us through the following channels or use the form to share your feedback and suggestions.
                                </p>
                                <ul style={{ listStyle: 'none', padding: 0, fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', color: '#424242' }}>
                                    <li className="mb-2">
                                        <strong>Email:</strong>{' '}
                                        <a
                                            href="mailto:support@fitnesstracker.com"
                                            style={{ color: '#0288D1', textDecoration: 'none', fontWeight: '600' }}
                                        >
                                            cgpt8419@gmail.com
                                        </a>
                                    </li>
                                    <li className="mb-2">
                                        <strong>Twitter/X:</strong>{' '}
                                        <a
                                            href="https://x.com/fitnesstracker"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ color: '#0288D1', textDecoration: 'none', fontWeight: '600' }}
                                        >
                                            @FitnessTracker
                                        </a>
                                    </li>
                                    <li className="mb-2">
                                        <strong>Instagram:</strong>{' '}
                                        <a
                                            href="https://instagram.com/fitnesstracker"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ color: '#0288D1', textDecoration: 'none', fontWeight: '600' }}
                                        >
                                            @FitnessTracker
                                        </a>
                                    </li>
                                    <li className="mb-2">
                                        <strong>Address:</strong> D-3 Saeedabad Baldia Town Karachi, PK
                                    </li>
                                </ul>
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

                {/* Contact Form Section */}
                <Container className="py-5">
                    <Row className="justify-content-center">
                        <Col xs={12} md={8} lg={6}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <Card className="shadow-lg border-0 rounded-3">
                                    <Card.Body className="p-4">
                                        <h2
                                            className="fw-bold text-center mb-4"
                                            style={{ color: '#0288D1', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}
                                        >
                                            Share Your Feedback
                                        </h2>
                                        {message && (
                                            <p
                                                className={`text-center fw-bold ${Object.values(errors).some(Boolean) ? 'text-danger' : 'text-success'}`}
                                            >
                                                {message}
                                            </p>
                                        )}
                                        <Form onSubmit={handleSubmit} noValidate>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Full Name</Form.Label>
                                                <Form.Control
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    isInvalid={!!errors.name}
                                                    placeholder="Enter your full name"
                                                    style={{ fontFamily: '"Poppins", sans-serif' }}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.name}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Email</Form.Label>
                                                <Form.Control
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    isInvalid={!!errors.email}
                                                    placeholder="you@example.com"
                                                    style={{ fontFamily: '"Poppins", sans-serif' }}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.email}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Feedback</Form.Label>
                                                <Form.Control
                                                    as="textarea"
                                                    rows={3}
                                                    name="feedback"
                                                    value={formData.feedback}
                                                    onChange={handleChange}
                                                    isInvalid={!!errors.feedback}
                                                    placeholder="Tell us about your experience (min 10 characters)"
                                                    style={{ fontFamily: '"Poppins", sans-serif' }}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.feedback}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Suggestions (New Features)</Form.Label>
                                                <Form.Control
                                                    as="textarea"
                                                    rows={3}
                                                    name="suggestion"
                                                    value={formData.suggestion}
                                                    onChange={handleChange}
                                                    isInvalid={!!errors.suggestion}
                                                    placeholder="Optional — share any feature ideas"
                                                    style={{ fontFamily: '"Poppins", sans-serif' }}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.suggestion}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                            <div className="text-center">
                                                <Button
                                                    type="submit"
                                                    variant="primary"
                                                    size="lg"
                                                    disabled={loading}
                                                    style={{
                                                        backgroundColor: '#0288D1',
                                                        borderColor: '#0288D1',
                                                        fontFamily: '"Poppins", sans-serif',
                                                        fontWeight: '600',
                                                        fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                                                        padding: '0.6rem 1.8rem',
                                                    }}
                                                    as={motion.button}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    {loading ? 'Submitting...' : 'Submit Feedback'}
                                                </Button>
                                            </div>
                                        </Form>
                                    </Card.Body>
                                </Card>
                            </motion.div>
                        </Col>
                    </Row>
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
                            Join Our Community
                        </h2>
                        <p
                            className="text-muted mb-4"
                            style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', color: '#424242' }}
                        >
                            Sign up today to start tracking your fitness journey with us. Got questions? We're just a click away!
                        </p>
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={() => navigate('/register')}
                            className="shadow-sm"
                            style={{
                                backgroundColor: '#0288D1',
                                borderColor: '#0288D1',
                                fontFamily: '"Poppins", sans-serif',
                                fontWeight: '600',
                                fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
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

export default Contact;
