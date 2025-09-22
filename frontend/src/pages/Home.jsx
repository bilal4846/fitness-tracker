import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { DumbbellIcon } from '../components/icons/DumbbellIcon';
import { AppleIcon } from '../components/icons/AppleIcon';
import { ChartBarIcon } from '../components/icons/ChartBarIcon';
import { Helmet } from 'react-helmet'; // Added Helmet for SEO
import 'bootstrap/dist/css/bootstrap.min.css';

// Particles configuration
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

function Home() {
  const navigate = useNavigate();

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  const scrollToAbout = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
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
      <Helmet>
        <title>Fitness Tracker - Best Free Workout & Nutrition Tracker App</title>
        <meta
          name="description"
          content="Fitness Tracker: Free app to track workouts, nutrition, and progress. Use our calorie calculator for weight loss and achieve fitness goals with ease."
        />
        <meta
          name="keywords"
          content="Fitness Tracker app, workout tracker app, free calorie calculator, nutrition tracking app, fitness app for weight loss, HIIT workout tracker"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Fitness Tracker - Track Workouts & Nutrition" />
        <meta
          property="og:description"
          content="Join Fitness Tracker to monitor workouts, nutrition, and progress. Free calorie calculator for weight loss and fitness goals."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://your-fitness-tracker.com" /> {/* Replace with your actual URL */}
        <meta property="og:image" content="/fitness-tracker-preview.jpg" /> {/* Add your image path */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Fitness Tracker",
              "applicationCategory": "HealthApplication",
              "featureList": ["Workout Tracking", "Nutrition Logging", "Calorie Calculator", "Progress Monitoring"],
              "description": "Track your fitness journey with Fitness Tracker, a free app for workouts, nutrition, and weight loss goals.",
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
        {/* Cover Section (Hero) */}
        <Container className="py-5">
          <Row className="align-items-center justify-content-center">
            <Col xs={12} sm={6} className="text-center text-sm-start mb-4 mb-sm-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h1
                  className="display-4 fw-bold"
                  style={{ color: '#0288D1', fontSize: '2rem' }}
                >
                  Fitness Tracker: Track Your Workout & Nutrition Journey
                </h1>
                <p
                  className="text-muted mb-4"
                  style={{ fontSize: '1.1rem', color: '#424242' }}
                >
                  Monitor workouts, nutrition, and progress with Fitness Tracker. Use our free calorie calculator to achieve weight loss and fitness goals faster.
                </p>
                <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-sm-start">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => navigate('/login')}
                    className="shadow-sm"
                    style={{
                      backgroundColor: '#0288D1',
                      borderColor: '#0288D1',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      padding: '0.6rem 1.8rem',
                    }}
                    as={motion.button}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Start with Fitness Tracker
                  </Button>
                  <Button
                    variant="outline-primary"
                    size="lg"
                    onClick={() => navigate('/calorie-calculator')}
                    className="shadow-sm"
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      padding: '0.6rem 1.8rem',
                    }}
                    as={motion.button}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Free Calorie Calculator
                  </Button>
                </div>
              </motion.div>
            </Col>
            <Col xs={12} sm={6} className="text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div
                  className="rounded-3 shadow"
                  style={{
                    backgroundColor: '#B3E5FC',
                    height: '250px',
                    width: '100%',
                    maxWidth: '450px',
                    margin: '0 auto',
                  }}
                >
                  <div className="h-100 d-flex align-items-center justify-content-center">
                    <span className="text-white fw-medium" style={{ fontSize: '1.2rem' }}>
                      Fitness Tracker App Preview
                    </span>
                  </div>
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>

        {/* About Section */}
        <Container id="about" className="py-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2
              className="text-center fw-bold"
              style={{ color: '#0288D1', fontSize: '1.8rem' }}
            >
              Why Choose Fitness Tracker App?
            </h2>
            <p
              className="text-center text-muted mb-5"
              style={{ fontSize: '1rem', color: '#424242' }}
            >
              Fitness Tracker helps you stay on top of your goals with powerful tools for workout tracking, nutrition logging, and progress monitoring.
            </p>
            <Row>
              <Col xs={12} sm={4} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                    transition: { duration: 0.2 },
                  }}
                >
                  <Card
                    className="h-100 shadow-sm border-0"
                    style={{
                      minHeight: '250px',
                      padding: '1.5rem',
                      background: 'rgba(255, 255, 255, 0.8)',
                      backdropFilter: 'blur(5px)',
                      WebkitBackdropFilter: 'blur(5px)',
                    }}
                  >
                    <Card.Body className="text-center">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <DumbbellIcon style={{ color: '#0288D1', fontSize: '1rem' }} />
                        <Card.Title
                          style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}
                        >
                          Workout Tracker
                        </Card.Title>
                      </div>
                      <Card.Text style={{ fontSize: '1rem', color: '#424242' }}>
                        Log exercises, sets, reps, and HIIT workouts effortlessly with Fitness Tracker.
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
              <Col xs={12} sm={4} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                    transition: { duration: 0.2 },
                  }}
                >
                  <Card
                    className="h-100 shadow-sm border-0"
                    style={{
                      minHeight: '250px',
                      padding: '1.5rem',
                      background: 'rgba(255, 255, 255, 0.8)',
                      backdropFilter: 'blur(5px)',
                      WebkitBackdropFilter: 'blur(5px)',
                    }}
                  >
                    <Card.Body className="text-center">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <AppleIcon style={{ color: '#0288D1', fontSize: '1rem' }} />
                        <Card.Title
                          style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}
                        >
                          Nutrition Tracker
                        </Card.Title>
                      </div>
                      <Card.Text style={{ fontSize: '1rem', color: '#424242' }}>
                        Track meals, calories, protein, carbs, and fats with our nutrition tracking app.
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
              <Col xs={12} sm={4} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                    transition: { duration: 0.2 },
                  }}
                >
                  <Card
                    className="h-100 shadow-sm border-0"
                    style={{
                      minHeight: '250px',
                      padding: '1.5rem',
                      background: 'rgba(255, 255, 255, 0.8)',
                      backdropFilter: 'blur(5px)',
                      WebkitBackdropFilter: 'blur(5px)',
                    }}
                  >
                    <Card.Body className="text-center">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <ChartBarIcon style={{ color: '#0288D1', fontSize: '1rem' }} />
                        <Card.Title
                          style={{ fontSize: '1.4rem', color: '#0288D1', fontWeight: '600' }}
                        >
                          Progress Tracker
                        </Card.Title>
                      </div>
                      <Card.Text style={{ fontSize: '1rem', color: '#424242' }}>
                        Monitor weight, body fat, and measurements with progress graphs in Fitness Tracker.
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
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
              style={{ color: '#0288D1', fontSize: '1.8rem' }}
            >
              Start Your Journey with Fitness Tracker Today
            </h2>
            <p
              className="text-muted mb-4"
              style={{ fontSize: '1rem', color: '#424242' }}
            >
              Join Fitness Tracker now to log workouts, track nutrition, and achieve your fitness goals with our free app.
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/register')}
              className="shadow-sm"
              style={{
                backgroundColor: '#0288D1',
                borderColor: '#0288D1',
                fontSize: '0.9rem',
                fontWeight: '600',
                padding: '0.6rem 1.8rem',
              }}
              as={motion.button}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join Fitness Tracker Now
            </Button>
          </motion.div>
        </Container>
      </motion.div>
    </div>
  );
}

export default Home;