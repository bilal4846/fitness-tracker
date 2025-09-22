import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import { Container } from 'react-bootstrap';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import { Helmet } from 'react-helmet'; // Added Helmet for SEO
import 'bootstrap/dist/css/bootstrap.min.css';
import NarutosImage from '../assets/narutos.png';
import BackButton from '../components/BackButton';

// Particles configuration (matched with Home page)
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

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      try {
        const response = await axios.post('http://localhost:3000/api/auth/register', formData);
        console.log('Register Response:', response.data);
        if (response.data.message === 'Registration successful') {
          alert('Registration successful with Fitness Tracker!');
          navigate('/login');
        } else {
          alert(response.data.message || 'Registration failed in Fitness Tracker');
        }
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Something went wrong with Fitness Tracker registration!';
        alert(errorMessage);
        console.error('Registration error:', error);
      }
    }
  };

  return (
    <div
      className="container-fluid"
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to bottom, #E3F2FD, #FFFFFF)',
        fontFamily: '"Poppins", sans-serif',
        position: 'relative',
        overflow: 'hidden',
        padding: '20px 0',
      }}
    >
      <Helmet>
        <title>Fitness Tracker Sign Up - Free Fitness App Registration</title>
        <meta
          name="description"
          content="Sign up for Fitness Tracker's free fitness app to start tracking your workouts, nutrition, and progress. Create your account today!"
        />
        <meta
          name="keywords"
          content="fitness tracker sign up, free fitness app registration, create fitness account, Fitness Tracker registration, workout tracker sign up"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Fitness Tracker Sign Up - Free Account Creation" />
        <meta
          property="og:description"
          content="Join Fitness Tracker for free and create your account to track workouts, nutrition, and fitness progress with ease."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://your-fitness-tracker.com/register" /> {/* Replace with your actual URL */}
        <meta property="og:image" content="/register-preview.jpg" /> {/* Add your image path */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Fitness Tracker Registration",
              "applicationCategory": "HealthApplication",
              "featureList": ["User Registration", "Account Creation", "Fitness Tracking"],
              "description": "Sign up for Fitness Tracker's free fitness app to create an account and start tracking your workouts, nutrition, and progress.",
              "operatingSystem": "Web",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              }
            }
          `}
        </script>
      </Helmet>
      <BackButton />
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
        className="row shadow-lg rounded-4 overflow-hidden"
        style={{ width: '90%', maxWidth: '900px', height: '900px', maxHeight: '90vh' }}
      >
        <div
          className="col-md-6 p-4 d-flex align-items-center"
          style={{ 
            background: 'rgba(255, 255, 255, 0.8)', 
            backdropFilter: 'blur(5px)', 
            WebkitBackdropFilter: 'blur(5px)',
            height: '100%'
          }}
        >
          <div style={{ width: '100%' }}>
            <h2
              className="text-center mb-3"
              style={{ fontFamily: '"Poppins", sans-serif', color: '#0288D1', fontSize: '1.6rem', fontWeight: '600' }}
            >
              Create Your Fitness Tracker Account
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <label
                  className="form-label"
                  style={{ fontSize: '0.9rem', color: '#424242', fontWeight: '500' }}
                >
                  Username
                </label>
                <div className="input-group">
                  <span
                    className="input-group-text bg-white"
                    style={{ borderColor: errors.name ? '#dc3545' : '#ced4da' }}
                  >
                    <FaUser style={{ color: '#0288D1', fontSize: '0.9rem' }} />
                  </span>
                  <input
                    type="text"
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    style={{ fontSize: '0.9rem', color: '#424242' }}
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>
              </div>
              <div className="mb-2">
                <label
                  className="form-label"
                  style={{ fontSize: '0.9rem', color: '#424242', fontWeight: '500' }}
                >
                  Email
                </label>
                <div className="input-group">
                  <span
                    className="input-group-text bg-white"
                    style={{ borderColor: errors.email ? '#dc3545' : '#ced4da' }}
                  >
                    <FaEnvelope style={{ color: '#0288D1', fontSize: '0.9rem' }} />
                  </span>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    style={{ fontSize: '0.9rem', color: '#424242' }}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
              </div>
              <div className="mb-3">
                <label
                  className="form-label"
                  style={{ fontSize: '0.9rem', color: '#424242', fontWeight: '500' }}
                >
                  Password
                </label>
                <div className="input-group">
                  <span
                    className="input-group-text bg-white"
                    style={{ borderColor: errors.password ? '#dc3545' : '#ced4da' }}
                  >
                    <FaLock style={{ color: '#0288D1', fontSize: '0.9rem' }} />
                  </span>
                  <input
                    type="password"
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    style={{ fontSize: '0.9rem', color: '#424242' }}
                  />
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>
              </div>
              <motion.button
                type="submit"
                className="btn w-100 shadow-sm rounded-pill"
                style={{
                  backgroundColor: '#0288D1',
                  borderColor: '#0288D1',
                  color: '#fff',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  padding: '0.5rem 1.5rem',
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = '#0277BD')}
                onMouseLeave={(e) => (e.target.style.backgroundColor = '#0288D1')}
              >
                Register
              </motion.button>
              <p
                className="text-center mt-2"
                style={{ fontSize: '0.9rem', color: '#424242' }}
              >
                Already have a Fitness Tracker account?{' '}
                <Link to="/login" style={{ color: '#0288D1', textDecoration: 'none' }}>
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
        <div
          className="col-md-6 d-none d-md-block p-0"
          style={{ height: '100%' }}
        >
          <img
            src={NarutosImage}
            alt="Fitness Tracker Sign Up Visual"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Register;