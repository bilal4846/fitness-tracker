import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col, Tabs, Tab, Form, Button, Alert } from 'react-bootstrap';
import { Helmet } from 'react-helmet';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

function CalorieCalculator() {
  const [unitSystem, setUnitSystem] = useState('metric');
  const [formData, setFormData] = useState({
    gender: 'male',
    age: '',
    heightFeet: '', // Added for US Units
    heightInches: '', // Added for US Units
    height: '', // Used for Metric Units
    weight: '',
    activityLevel: 'sedentary',
  });
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsSmallScreen(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const activityLevels = [
    { value: 'bmr', label: 'BMR', description: 'No activity' },
    { value: 'sedentary', label: 'Sedentary', description: 'Little or no exercise' },
    { value: 'light', label: 'Light', description: 'Exercise 1-3 times/week' },
    { value: 'moderate', label: 'Moderate', description: 'Exercise 4-5 times/week' },
    { value: 'active', label: 'Active', description: 'Daily exercise or intense 3-4 times/week' },
    { value: 'very active', label: 'Very Active', description: 'Intense exercise 6-7 times/week' },
    { value: 'extra active', label: 'Extra Active', description: 'Very intense exercise daily or physical job' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCalculate = async (e) => {
    e.preventDefault();
    setError(null);
    setResults(null);

    try {
      // For US Units, combine feet and inches into total inches
      const height = unitSystem === 'imperial'
        ? (parseFloat(formData.heightFeet || 0) * 12 + parseFloat(formData.heightInches || 0)).toString()
        : formData.height;

      const response = await axios.post('http://localhost:3000/api/calorie-calculator', {
        ...formData,
        height, // Send combined height for US Units or metric height
        unitSystem,
      });
      setResults(response.data.results);
      if (isSmallScreen) {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong with Fitness Tracker Calorie Calculator. Please try again.');
    }
  };

  const handleClear = () => {
    setFormData({
      gender: 'male',
      age: '',
      heightFeet: '',
      heightInches: '',
      height: '',
      weight: '',
      activityLevel: 'sedentary',
    });
    setResults(null);
    setError(null);
  };

  const getWeightLossRate = (key) => {
    switch (key) {
      case 'mildWeightLoss':
        return '0.25 kg/week';
      case 'weightLoss':
        return '0.5 kg/week';
      case 'extremeWeightLoss':
        return '1 kg/week';
      default:
        return '';
    }
  };

  return (
    <div
      className="min-vh-100"
      style={{
        background: '#FFFFFF',
        paddingTop: '64px',
        paddingBottom: '2rem',
        fontFamily: '"Poppins", sans-serif',
      }}
    >
      <Helmet>
        <title>Free Calorie Calculator - Fitness Tracker for Weight Loss</title>
        <meta
          name="description"
          content="Use Fitness Tracker's free calorie calculator to calculate daily calorie needs for weight loss, maintenance, or gain. Easy, accurate, and based on Mifflin-St Jeor."
        />
        <meta
          name="keywords"
          content="free calorie calculator, calorie tracker app, weight loss calculator, Fitness Tracker calorie calculator, daily calorie needs"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Fitness Tracker Free Calorie Calculator" />
        <meta
          property="og:description"
          content="Calculate your daily calorie needs with Fitness Tracker's free calorie calculator. Perfect for weight loss, maintenance, or gain."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://your-fitness-tracker.com/calorie-calculator" />
        <meta property="og:image" content="/calorie-calculator-preview.jpg" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Fitness Tracker Calorie Calculator",
              "applicationCategory": "HealthApplication",
              "featureList": ["Calorie Calculation", "Weight Loss Planning", "Activity Level Assessment"],
              "description": "Fitness Tracker's free calorie calculator helps you determine daily calorie needs for weight loss, maintenance, or gain using the Mifflin-St Jeor formula.",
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
      <Container className="py-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1
            className="text-center fw-bold mb-3"
            style={{ color: '#0288D1', fontSize: '1.8rem' }}
          >
            Fitness Tracker Free Calorie Calculator
          </h1>
          <p
            className="text-center text-muted mb-4"
            style={{ fontSize: '0.9rem', color: '#424242' }}
          >
            Calculate your daily calorie needs for weight loss, maintenance, or gain with Fitness Tracker.
          </p>

          <Row>
            <Col xs={12} md={6} className={isSmallScreen ? 'mx-auto' : ''}>
              <div
                style={{
                  background: '#F8F9FA',
                  padding: '1.5rem',
                  borderRadius: '8px',
                  backdropFilter: 'blur(5px)',
                  WebkitBackdropFilter: 'blur(5px)',
                  margin: isSmallScreen ? '0 auto' : '0',
                }}
              >
                <Tabs
                  activeKey={unitSystem}
                  onSelect={(key) => setUnitSystem(key)}
                  className="mb-3"
                  justify
                  style={{ fontSize: '0.85rem' }}
                >
                  <Tab eventKey="metric" title="Metric" />
                  <Tab eventKey="imperial" title="US Units" />
                </Tabs>

                <Form onSubmit={handleCalculate}>
                  <Row className="g-2">
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label style={{ fontSize: '0.9rem', color: '#424242' }}>Gender</Form.Label>
                        <div className="d-flex gap-3">
                          {['male', 'female'].map((gender) => (
                            <Form.Check
                              key={gender}
                              type="radio"
                              name="gender"
                              value={gender}
                              label={gender.charAt(0).toUpperCase() + gender.slice(1)}
                              checked={formData.gender === gender}
                              onChange={handleInputChange}
                              className="d-flex align-items-center"
                              style={{ fontSize: '0.85rem', cursor: 'pointer', marginRight: isSmallScreen ? '8px' : '4px' }}
                            />
                          ))}
                        </div>
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label style={{ fontSize: '0.9rem', color: '#424242' }}>Age (years)</Form.Label>
                        <Form.Control
                          type="number"
                          name="age"
                          value={formData.age}
                          onChange={handleInputChange}
                          placeholder="18-100"
                          style={{ fontSize: '0.85rem', padding: '0.4rem', margin: isSmallScreen ? '0 auto' : '0' }}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label style={{ fontSize: '0.9rem', color: '#424242' }}>
                          Height ({unitSystem === 'metric' ? 'cm' : 'ft & in'})
                        </Form.Label>
                        {unitSystem === 'metric' ? (
                          <Form.Control
                            type="number"
                            name="height"
                            value={formData.height}
                            onChange={handleInputChange}
                            placeholder="100-250"
                            style={{ fontSize: '0.85rem', padding: '0.4rem', margin: isSmallScreen ? '0 auto' : '0' }}
                            required
                          />
                        ) : (
                          <Row className="g-2">
                            <Col xs={6}>
                              <Form.Control
                                type="number"
                                name="heightFeet"
                                value={formData.heightFeet}
                                onChange={handleInputChange}
                                placeholder="Feet (e.g., 5)"
                                style={{ fontSize: '0.85rem', padding: '0.4rem', margin: isSmallScreen ? '0 auto' : '0' }}
                                required
                              />
                            </Col>
                            <Col xs={6}>
                              <Form.Control
                                type="number"
                                name="heightInches"
                                value={formData.heightInches}
                                onChange={handleInputChange}
                                placeholder="Inches (e.g., 6)"
                                style={{ fontSize: '0.85rem', padding: '0.4rem', margin: isSmallScreen ? '0 auto' : '0' }}
                                required
                              />
                            </Col>
                          </Row>
                        )}
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label style={{ fontSize: '0.9rem', color: '#424242' }}>
                          Weight ({unitSystem === 'metric' ? 'kg' : 'lbs'})
                        </Form.Label>
                        <Form.Control
                          type="number"
                          name="weight"
                          value={formData.weight}
                          onChange={handleInputChange}
                          placeholder={unitSystem === 'metric' ? '30-300' : '66-661'}
                          style={{ fontSize: '0.85rem', padding: '0.4rem', margin: isSmallScreen ? '0 auto' : '0' }}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label style={{ fontSize: '0.9rem', color: '#424242' }}>
                          Activity Level
                        </Form.Label>
                        {isSmallScreen ? (
                          <div className="d-flex flex-column gap-2">
                            {activityLevels.map((level) => (
                              <Form.Check
                                key={level.value}
                                type="radio"
                                name="activityLevel"
                                value={level.value}
                                label={level.description}
                                checked={formData.activityLevel === level.value}
                                onChange={handleInputChange}
                                className="d-flex align-items-center"
                                style={{ fontSize: '0.85rem', cursor: 'pointer', marginRight: '8px' }}
                              />
                            ))}
                          </div>
                        ) : (
                          <Form.Select
                            name="activityLevel"
                            value={formData.activityLevel}
                            onChange={handleInputChange}
                            style={{ fontSize: '0.85rem', padding: '0.4rem' }}
                          >
                            {activityLevels.map((level) => (
                              <option key={level.value} value={level.value}>
                                {`${level.label} (${level.description})`}
                              </option>
                            ))}
                          </Form.Select>
                        )}
                      </Form.Group>
                    </Col>
                    <Col xs={12} className="text-center mt-3">
                      <Button
                        variant="primary"
                        type="submit"
                        className="shadow-sm me-2"
                        style={{
                          backgroundColor: '#0288D1',
                          borderColor: '#0288D1',
                          fontSize: '0.85rem',
                          fontWeight: '600',
                          padding: '0.5rem 1.5rem',
                        }}
                        as={motion.button}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Calculate Calories
                      </Button>
                      <Button
                        variant="outline-primary"
                        onClick={handleClear}
                        className="shadow-sm"
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: '600',
                          padding: '0.4rem 1.2rem',
                        }}
                        as={motion.button}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Clear Form
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </div>
            </Col>
            {!isSmallScreen && results && (
              <Col xs={12} md={6}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h2
                    className="fw-bold mb-3"
                    style={{ color: '#0288D1', fontSize: '1.5rem' }}
                  >
                    Your Daily Calorie Needs
                  </h2>
                  <p
                    className="text-muted mb-3"
                    style={{ fontSize: '0.85rem', color: '#424242' }}
                  >
                    Fitness Tracker uses the Mifflin-St Jeor formula to calculate your calorie needs. Consult a professional before changing your diet.
                  </p>
                  <div className="d-flex flex-column gap-2">
                    {Object.entries(results).map(([key, result]) => (
                      <div key={key} className="d-flex gap-2">
                        <motion.div
                          className="text-center shadow-sm"
                          style={{
                            backgroundColor: '#0288D1',
                            color: '#FFFFFF',
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            padding: '0.6rem',
                            borderRadius: '8px',
                            width: '160px',
                            height: '60px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                          }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>{result.description}</div>
                        </motion.div>
                        <motion.div
                          className="text-center shadow-sm"
                          style={{
                            backgroundColor: '#0288D1',
                            color: '#FFFFFF',
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            padding: '0.6rem',
                            borderRadius: '8px',
                            width: '160px',
                            height: '60px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                          }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>{result.calories} kcal/day</div>
                          <div style={{ fontSize: '0.7rem', fontWeight: '400' }}>
                            {result.percentage}{getWeightLossRate(key) ? `, ${getWeightLossRate(key)}` : ''}
                          </div>
                        </motion.div>
                      </div>
                    ))}
                  </div>
                  <Alert variant="warning" className="mt-3" style={{ fontSize: '0.85rem' }}>
                    <strong>Warning:</strong> Extreme weight loss (1 kg/week) is aggressive and may not be safe. Consult a healthcare professional.
                  </Alert>
                </motion.div>
              </Col>
            )}
          </Row>

          {error && (
            <Row className="justify-content-center mt-3">
              <Col xs={12} md={6} className={isSmallScreen ? 'mx-auto' : ''}>
                <Alert variant="danger" style={{ fontSize: '0.85rem', margin: isSmallScreen ? '0 auto' : '0' }}>
                  {error}
                </Alert>
              </Col>
            </Row>
          )}

          {isSmallScreen && results && (
            <Row className="justify-content-center mt-4">
              <Col xs={12} className="mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h2
                    className="fw-bold mb-3 text-center"
                    style={{ color: '#0288D1', fontSize: '1.5rem' }}
                  >
                    Your Daily Calorie Needs
                  </h2>
                  <p
                    className="text-muted mb-3 text-center"
                    style={{ fontSize: '0.85rem', color: '#424242' }}
                  >
                    Fitness Tracker uses the Mifflin-St Jeor formula to calculate your calorie needs. Consult a professional before changing your diet.
                  </p>
                  <div className="d-flex flex-column gap-2">
                    {Object.entries(results).map(([key, result]) => (
                      <div key={key} className="d-flex gap-2 justify-content-center">
                        <motion.div
                          className="text-center shadow-sm"
                          style={{
                            backgroundColor: '#0288D1',
                            color: '#FFFFFF',
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            padding: '0.6rem',
                            borderRadius: '8px',
                            width: '160px',
                            height: '60px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                          }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>{result.description}</div>
                        </motion.div>
                        <motion.div
                          className="text-center shadow-sm"
                          style={{
                            backgroundColor: '#0288D1',
                            color: '#FFFFFF',
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            padding: '0.6rem',
                            borderRadius: '8px',
                            width: '160px',
                            height: '60px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                          }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>{result.calories} kcal/day</div>
                          <div style={{ fontSize: '0.7rem', fontWeight: '400' }}>
                            {result.percentage}{getWeightLossRate(key) ? `, ${getWeightLossRate(key)}` : ''}
                          </div>
                        </motion.div>
                      </div>
                    ))}
                  </div>
                  <Alert variant="warning" className="mt-3" style={{ fontSize: '0.85rem', margin: '0 auto' }}>
                    <strong>Warning:</strong> Extreme weight loss (1 kg/week) is aggressive and may not be safe. Consult a healthcare professional.
                  </Alert>
                </motion.div>
              </Col>
            </Row>
          )}
        </motion.div>
      </Container>
    </div>
  );
}

export default CalorieCalculator;