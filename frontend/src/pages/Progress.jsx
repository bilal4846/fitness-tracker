import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { Grid, TextField, Button, Typography, Box, Card, CardContent } from '@mui/material';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import 'bootstrap/dist/css/bootstrap.min.css';

// Validation schema based on backend model
const schema = yup.object().shape({
  date: yup.date().required('Date is required').default(new Date()),
  weight: yup.number().required('Weight is required').positive('Must be positive'),
  bodyFat: yup.number().positive('Must be positive').nullable(),
  measurements: yup.object().shape({
    chest: yup.number().positive('Must be positive').nullable(),
    waist: yup.number().positive('Must be positive').nullable(),
    hips: yup.number().positive('Must be positive').nullable(),
    arms: yup.number().positive('Must be positive').nullable(),
    legs: yup.number().positive('Must be positive').nullable(),
  }),
  performance: yup.object().shape({
    runTime: yup.number().positive('Must be positive').nullable(),
    liftingWeight: yup.number().positive('Must be positive').nullable(),
  }),
  notes: yup.string().max(500, 'Notes cannot exceed 500 characters').nullable(),
});

// Particles config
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

function ProgressPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      measurements: {},
      performance: {},
    },
  });

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  const onSubmit = async (data) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://localhost:3000/api/progress',
        { ...data, user: localStorage.getItem('userId') },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('Progress saved:', response.data);
      alert('Progress updated successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error saving progress:', error);
      alert('Error saving progress. Please try again.');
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
                  overflow: 'hidden', // Prevent scroll on hover
                }}
                component={motion.div}
                whileHover={{ boxShadow: '0 6px 16px rgba(0,0,0,0.15)' }} // Replaced scale with shadow
                transition={{ duration: 0.3 }}
              >
                <CardContent>
                  <Typography
                    variant="h4"
                    gutterBottom
                    align="center"
                    sx={{ color: '#0288D1', fontWeight: 600 }}
                  >
                    Update Your Progress
                  </Typography>
                  <Typography
                    variant="body1"
                    gutterBottom
                    align="center"
                    sx={{ mb: 2, color: '#424242' }}
                  >
                    Enter your weekly/monthly measurements to track your fitness journey.
                  </Typography>

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2}>
                      {/* Date */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Date"
                          type="date"
                          fullWidth
                          {...register('date')}
                          error={!!errors.date}
                          helperText={errors.date?.message}
                          variant="outlined"
                          InputLabelProps={{ shrink: true }}
                        />
                      </Grid>
                      {/* Weight */}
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
                      {/* Body Fat */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Body Fat (%)"
                          type="number"
                          fullWidth
                          {...register('bodyFat')}
                          error={!!errors.bodyFat}
                          helperText={errors.bodyFat?.message}
                          variant="outlined"
                        />
                      </Grid>
                      {/* Run Time */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Run Time (min)"
                          type="number"
                          fullWidth
                          {...register('performance.runTime')}
                          error={!!errors.performance?.runTime}
                          helperText={errors.performance?.runTime?.message}
                          variant="outlined"
                        />
                      </Grid>
                      {/* Lifting Weight */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Max Lifting Weight (kg)"
                          type="number"
                          fullWidth
                          {...register('performance.liftingWeight')}
                          error={!!errors.performance?.liftingWeight}
                          helperText={errors.performance?.liftingWeight?.message}
                          variant="outlined"
                        />
                      </Grid>
                      {/* Chest */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Chest (cm)"
                          type="number"
                          fullWidth
                          {...register('measurements.chest')}
                          error={!!errors.measurements?.chest}
                          helperText={errors.measurements?.chest?.message}
                          variant="outlined"
                        />
                      </Grid>
                      {/* Waist */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Waist (cm)"
                          type="number"
                          fullWidth
                          {...register('measurements.waist')}
                          error={!!errors.measurements?.waist}
                          helperText={errors.measurements?.waist?.message}
                          variant="outlined"
                        />
                      </Grid>
                      {/* Hips */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Hips (cm)"
                          type="number"
                          fullWidth
                          {...register('measurements.hips')}
                          error={!!errors.measurements?.hips}
                          helperText={errors.measurements?.hips?.message}
                          variant="outlined"
                        />
                      </Grid>
                      {/* Arms */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Arms (cm)"
                          type="number"
                          fullWidth
                          {...register('measurements.arms')}
                          error={!!errors.measurements?.arms}
                          helperText={errors.measurements?.arms?.message}
                          variant="outlined"
                        />
                      </Grid>
                      {/* Legs */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Legs (cm)"
                          type="number"
                          fullWidth
                          {...register('measurements.legs')}
                          error={!!errors.measurements?.legs}
                          helperText={errors.measurements?.legs?.message}
                          variant="outlined"
                        />
                      </Grid>
                      {/* Notes */}
                      <Grid item xs={12}>
                        <TextField
                          label="Notes"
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
                        Submit Progress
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

export default ProgressPage;