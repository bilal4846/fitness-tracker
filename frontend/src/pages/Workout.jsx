import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { Grid, TextField, Button, Typography, Box, Card, CardContent, MenuItem } from '@mui/material';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Helmet } from 'react-helmet'; // Added Helmet for SEO
import 'bootstrap/dist/css/bootstrap.min.css';

// Validation schema with short error messages
const schema = yup.object().shape({
  date: yup.string().required('Required'),
  name: yup.string().required('Required'),
  category: yup.string().required('Required').oneOf(['strength', 'cardio', 'flexibility'], 'Invalid'),
  sets: yup.number().positive('Positive').integer('Integer').nullable(),
  reps: yup.number().positive('Positive').integer('Integer').nullable(),
  weight: yup.number().positive('Positive').nullable(),
  notes: yup.string().max(500, 'Too long').nullable(),
});

// Particles config
const particlesOptions = {
  particles: {
    number: { value: 60, density: { enable: true, value_area: 800 } },
    color: { value: '#B3E5FC' }, // Updated to match theme
    shape: { type: 'circle' },
    opacity: { value: 0.6, random: true },
    size: { value: 4, random: true },
    move: { enable: true, speed: 3, direction: 'none', random: true, out_mode: 'out' },
    links: { enable: true, distance: 150, color: '#B3E5FC', opacity: 0.4, width: 1 },
  },
  interactivity: {
    events: { onhover: { enable: true, mode: 'repulse' } },
    modes: { repulse: { distance: 200, duration: 0.4 } },
  },
  retina_detect: true,
  background: { color: 'transparent' }, // Match page background
};

const theme = createTheme({
  typography: {
    fontFamily: '"Poppins", sans-serif',
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          fontFamily: '"Poppins", sans-serif',
          '& .MuiInputBase-input': {
            fontSize: { xs: '0.9rem', sm: '1rem' },
          },
          '& .MuiInputLabel-root': {
            fontSize: { xs: '0.9rem', sm: '1rem' },
          },
          '& .MuiFormHelperText-root': {
            fontSize: { xs: '0.7rem', sm: '0.8rem' },
            lineHeight: 1.2,
            marginTop: '4px',
            minHeight: '1.2em', // Reserve space for error
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: '"Poppins", sans-serif',
          fontSize: { xs: '0.8rem', sm: '0.9rem' },
          fontWeight: 500,
          padding: { xs: '6px 12px', sm: '8px 16px' },
        },
      },
    },
  },
});

function WorkoutPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      category: 'strength',
    },
  });

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  const onSubmit = async (data) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://localhost:3000/api/workouts',
        { ...data, user: localStorage.getItem('userId') },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('Workout saved:', response.data);
      alert('Workout logged successfully with Fitness Tracker!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error saving workout:', error);
      alert('Error saving workout in Fitness Tracker. Please try again.');
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          position: 'relative',
          minHeight: '100vh',
          overflowX: 'hidden',
          maxWidth: '100%',
          background: 'linear-gradient(to bottom, #E3F2FD, #FFFFFF)',
          pt: { xs: 8, sm: 9 }, // Padding for Navbar
          pb: 4,
          boxSizing: 'border-box',
        }}
      >
        <Helmet>
          <title>Workout Tracker - Free Exercise Log | Fitness Tracker</title>
          <meta
            name="description"
            content="Log your workouts with Fitness Tracker's free workout tracker. Track strength, cardio, and flexibility exercises to achieve your fitness goals."
          />
          <meta
            name="keywords"
            content="workout tracker app, free workout logger, exercise log app, Fitness Tracker workout, strength training tracker, cardio workout logger"
          />
          <meta name="robots" content="index, follow" />
          <meta property="og:title" content="Fitness Tracker Workout Logger" />
          <meta
            property="og:description"
            content="Use Fitness Tracker's free workout tracker to log strength, cardio, and flexibility exercises. Monitor your fitness progress easily."
          />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://your-fitness-tracker.com/workout" /> {/* Replace with your actual URL */}
          <meta property="og:image" content="/workout-tracker-preview.jpg" /> {/* Add your image path */}
          <script type="application/ld+json">
            {`
              {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                "name": "Fitness Tracker Workout Logger",
                "applicationCategory": "HealthApplication",
                "featureList": ["Workout Logging", "Strength Training Tracker", "Cardio Exercise Logger", "Flexibility Tracking"],
                "description": "Fitness Tracker's free workout tracker lets you log strength, cardio, and flexibility exercises to monitor your fitness progress.",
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
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={particlesOptions}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <Grid
            container
            justifyContent="center"
            sx={{ maxWidth: '100%', overflowX: 'hidden' }}
          >
            <Grid item xs={12} sm={10} md={8}>
              <Card
                sx={{
                  padding: 3,
                  borderRadius: 3,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  maxWidth: '100%',
                  boxSizing: 'border-box',
                  overflow: 'hidden',
                  minHeight: '500px', // Fixed height to stabilize form
                }}
                component={motion.div}
                whileHover={{ boxShadow: '0 6px 16px rgba(0,0,0,0.15)' }}
                transition={{ duration: 0.3 }}
              >
                <CardContent>
                  <Typography
                    variant="h4"
                    gutterBottom
                    align="center"
                    sx={{ color: '#0288D1', fontWeight: 600 }}
                  >
                    Log Your Workout with Fitness Tracker
                  </Typography>
                  <Typography
                    variant="body1"
                    gutterBottom
                    align="center"
                    sx={{ mb: 2, color: '#424242' }}
                  >
                    Track your strength, cardio, or flexibility exercises with Fitness Tracker's free workout logger.
                  </Typography>

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2}>
                      {/* Date */}
                      <Grid item xs={12}>
                        <TextField
                          label="Workout Date"
                          type="date"
                          fullWidth
                          {...register('date')}
                          error={!!errors.date}
                          helperText={errors.date?.message}
                          variant="outlined"
                          InputLabelProps={{ shrink: true }}
                        />
                      </Grid>
                      {/* Name and Category */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Exercise Name (e.g., Bench Press)"
                          fullWidth
                          {...register('name')}
                          error={!!errors.name}
                          helperText={errors.name?.message}
                          variant="outlined"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          select
                          label="Workout Category"
                          fullWidth
                          {...register('category')}
                          error={!!errors.category}
                          helperText={errors.category?.message}
                          variant="outlined"
                        >
                          <MenuItem value="strength">Strength</MenuItem>
                          <MenuItem value="cardio">Cardio</MenuItem>
                          <MenuItem value="flexibility">Flexibility</MenuItem>
                        </TextField>
                      </Grid>
                      {/* Sets and Reps */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Sets"
                          type="number"
                          fullWidth
                          {...register('sets')}
                          error={!!errors.sets}
                          helperText={errors.sets?.message}
                          variant="outlined"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Reps"
                          type="number"
                          fullWidth
                          {...register('reps')}
                          error={!!errors.reps}
                          helperText={errors.reps?.message}
                          variant="outlined"
                        />
                      </Grid>
                      {/* Weight and Notes */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Weight (kg)"
                          type="number"
                          fullWidth
                          {...register('weight')}
                          error={!!errors.weight}
                          helperText={errors.weight?.message}
                          variant="outlined"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Workout Notes"
                          multiline
                          rows={3}
                          fullWidth
                          {...register('notes')}
                          error={!!errors.notes}
                          helperText={errors.notes?.message}
                          variant="outlined"
                        />
                      </Grid>
                    </Grid>
                    <Box sx={{ mt: 3, textAlign: 'center' }}>
                      <Button
                        type="submit"
                        variant="contained"
                        sx={{
                          bgcolor: '#0288D1',
                          color: '#fff',
                          fontWeight: 500,
                          '&:hover': { bgcolor: '#0277BD' },
                        }}
                        size="large"
                        component={motion.button}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-primary"
                      >
                        Submit Workout 
                      </Button>
                    </Box>
                  </form>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </motion.div>
      </Box>
    </ThemeProvider>
  );
}

export default WorkoutPage;