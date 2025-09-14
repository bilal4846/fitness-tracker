import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import { Container } from 'react-bootstrap';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import BackButton from '../components/BackButton';

// Particles configuration (matched with Home and Register page)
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

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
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
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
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
        const response = await axios.post('http://localhost:3000/api/auth/login', formData);
        console.log('Login Response:', response.data);
        if (response.data.message === 'Login successful') {
          localStorage.setItem('token', response.data.token);
          window.dispatchEvent(new Event('authChange')); // Navbar update
          console.log('Saved Token:', localStorage.getItem('token'));
          alert('Login successful');
          navigate('/dashboard');
        } else {
          alert(response.data.message || 'Login failed');
        }
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Something went wrong!';
        alert(errorMessage);
        console.error('Login error:', error);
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
      }}
    >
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
        className="card p-4 shadow-lg"
        style={{
          width: '100%',
          maxWidth: '450px',
          borderRadius: '20px',
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(5px)',
          WebkitBackdropFilter: 'blur(5px)',
        }}
      >
        <h2
          className="text-center mb-4"
          style={{ fontFamily: '"Poppins", sans-serif', color: '#0288D1', fontSize: '1.8rem', fontWeight: '600' }}
        >
          Welcome Back
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label
              className="form-label"
              style={{ fontSize: '1rem', color: '#424242', fontWeight: '500' }}
            >
              Email
            </label>
            <div className="input-group">
              <span
                className="input-group-text bg-white"
                style={{ borderColor: errors.email ? '#dc3545' : '#ced4da' }}
              >
                <FaEnvelope style={{ color: '#0288D1', fontSize: '1rem' }} />
              </span>
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                style={{ fontSize: '1rem', color: '#424242' }}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>
          </div>
          <div className="mb-4">
            <label
              className="form-label"
              style={{ fontSize: '1rem', color: '#424242', fontWeight: '500' }}
            >
              Password
            </label>
            <div className="input-group">
              <span
                className="input-group-text bg-white"
                style={{ borderColor: errors.password ? '#dc3545' : '#ced4da' }}
              >
                <FaLock style={{ color: '#0288D1', fontSize: '1rem' }} />
              </span>
              <input
                type="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                style={{ fontSize: '1rem', color: '#424242' }}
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
              padding: '0.6rem 1.8rem',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#0277BD')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#0288D1')}
          >
            Login
          </motion.button>
          <p
            className="text-center mt-3"
            style={{ fontSize: '1rem', color: '#424242' }}
          >
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#0288D1', textDecoration: 'none' }}>
              Register
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;