import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { Grid, TextField, Button, Typography, Box, Card, CardContent, MenuItem, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Helmet } from 'react-helmet'; // Added Helmet for SEO
import 'bootstrap/dist/css/bootstrap.min.css';

// Validation schema with short error messages
const itemSchema = yup.object().shape({
  name: yup.string().required('Required').trim(),
  quantity: yup.number().required('Required').min(0, 'Non-negative'),
  unit: yup.string().default('serving'),
  calories: yup.number().required('Required').min(0, 'Non-negative'),
  protein: yup.number().min(0, 'Non-negative').default(0),
  carbs: yup.number().min(0, 'Non-negative').default(0),
  fat: yup.number().min(0, 'Non-negative').default(0),
});

const schema = yup.object().shape({
  date: yup.date().required('Required').default(new Date()),
  mealType: yup.string().required('Required').oneOf(['breakfast', 'lunch', 'dinner', 'snacks'], 'Invalid'),
  items: yup.array().of(itemSchema).min(1, 'Add item').max(3, 'Max 3 items'),
  notes: yup.string().max(500, 'Too long').nullable(),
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
            padding: { xs: '8px', sm: '10px' },
            color: '#424242',
          },
          '& .MuiInputLabel-root': {
            fontSize: { xs: '0.9rem', sm: '1rem' },
            color: '#0288D1',
          },
          '& .MuiFormHelperText-root': {
            fontSize: { xs: '0.65rem', sm: '0.75rem' },
            lineHeight: 1.1,
            marginTop: '2px',
            minHeight: '1.2em',
            color: '#d32f2f',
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
    MuiIconButton: {
      styleOverrides: {
        root: {
          padding: { xs: '4px', sm: '6px' },
        },
      },
    },
  },
});

function NutritionPage() {
  const navigate = useNavigate();
  const { register, control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      mealType: 'breakfast',
      items: [{ name: '', quantity: 1, unit: 'serving', calories: 0, protein: 0, carbs: 0, fat: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  const onSubmit = async (data) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://localhost:3000/api/nutrition',
        { ...data, user: localStorage.getItem('userId') },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('Nutrition saved:', response.data);
      alert('Nutrition logged successfully with Fitness Tracker!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error saving nutrition:', error);
      alert('Error saving nutrition in Fitness Tracker. Please try again.');
    }
  };

  const handleAddItem = () => {
    if (fields.length >= 3) {
      alert('Max 3 food items allowed in Fitness Tracker to keep form compact.');
      return;
    }
    append({ name: '', quantity: 1, unit: 'serving', calories: 0, protein: 0, carbs: 0, fat: 0 });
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
          <title>Nutrition Tracker - Free Meal Logger | Fitness Tracker</title>
          <meta
            name="description"
            content="Log your meals with Fitness Tracker's free nutrition tracker. Track calories, protein, carbs, and fats to achieve your dietary goals."
          />
          <meta
            name="keywords"
            content="nutrition tracker app, free meal tracker, calorie logging app, Fitness Tracker nutrition, meal logger, diet tracking tool"
          />
          <meta name="robots" content="index, follow" />
          <meta property="og:title" content="Fitness Tracker Nutrition Logger" />
          <meta
            property="og:description"
            content="Use Fitness Tracker's free nutrition tracker to log meals, track calories, protein, carbs, and fats, and monitor your dietary progress."
          />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://your-fitness-tracker.com/nutrition" /> {/* Replace with your actual URL */}
          <meta property="og:image" content="/nutrition-tracker-preview.jpg" /> {/* Add your image path */}
          <script type="application/ld+json">
            {`
              {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                "name": "Fitness Tracker Nutrition Logger",
                "applicationCategory": "HealthApplication",
                "featureList": ["Meal Logging", "Calorie Tracking", "Macronutrient Tracking", "Diet Monitoring"],
                "description": "Fitness Tracker's free nutrition tracker allows you to log meals, track calories, protein, carbs, and fats to support your dietary goals.",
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
                  padding: 3, // Match ProgressPage
                  borderRadius: 3,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  maxWidth: '100%',
                  boxSizing: 'border-box',
                  overflow: 'hidden',
                  minHeight: '500px', // Adjusted for Notes rows=3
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
                    sx={{ color: '#0288D1', fontWeight: 600, fontSize: { xs: '1.5rem', sm: '2rem' } }}
                  >
                    Log Your Nutrition with Fitness Tracker
                  </Typography>
                  <Typography
                    variant="body1"
                    gutterBottom
                    align="center"
                    sx={{ mb: 2, color: '#424242', fontSize: { xs: '0.9rem', sm: '1rem' } }}
                  >
                    Track your meals, calories, and macronutrients with Fitness Tracker's free nutrition logger.
                  </Typography>

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2}>
                      {/* Date and Meal Type */}
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Meal Date"
                          type="date"
                          fullWidth
                          {...register('date')}
                          error={!!errors.date}
                          helperText={errors.date?.message}
                          variant="outlined"
                          InputLabelProps={{ shrink: true }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          select
                          label="Meal Type"
                          fullWidth
                          {...register('mealType')}
                          error={!!errors.mealType}
                          helperText={errors.mealType?.message}
                          variant="outlined"
                        >
                          <MenuItem value="breakfast">Breakfast</MenuItem>
                          <MenuItem value="lunch">Lunch</MenuItem>
                          <MenuItem value="dinner">Dinner</MenuItem>
                          <MenuItem value="snacks">Snacks</MenuItem>
                        </TextField>
                      </Grid>
                      {/* Food Items */}
                      <Grid item xs={12}>
                        <Typography variant="subtitle1" sx={{ mt: 0.5, mb: 1, color: '#0288D1', fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                          Food Items for Nutrition Tracking
                        </Typography>
                        {fields.map((field, index) => (
                          <Grid
                            container
                            spacing={2}
                            key={field.id}
                            sx={{ mb: 1, pl: 0.5, borderLeft: '2px solid #0288D1' }}
                          >
                            <Grid item xs={12} sm={3}>
                              <TextField
                                label="Food Name"
                                fullWidth
                                {...register(`items.${index}.name`)}
                                error={!!errors.items?.[index]?.name}
                                helperText={errors.items?.[index]?.name?.message}
                                variant="outlined"
                              />
                            </Grid>
                            <Grid item xs={6} sm={1.2}>
                              <TextField
                                label="Quantity"
                                type="number"
                                fullWidth
                                {...register(`items.${index}.quantity`)}
                                error={!!errors.items?.[index]?.quantity}
                                helperText={errors.items?.[index]?.quantity?.message}
                                variant="outlined"
                              />
                            </Grid>
                            <Grid item xs={6} sm={1.2}>
                              <TextField
                                label="Unit"
                                fullWidth
                                {...register(`items.${index}.unit`)}
                                error={!!errors.items?.[index]?.unit}
                                helperText={errors.items?.[index]?.unit?.message}
                                variant="outlined"
                                defaultValue="serving"
                              />
                            </Grid>
                            <Grid item xs={6} sm={1.2}>
                              <TextField
                                label="Calories (kcal)"
                                type="number"
                                fullWidth
                                {...register(`items.${index}.calories`)}
                                error={!!errors.items?.[index]?.calories}
                                helperText={errors.items?.[index]?.calories?.message}
                                variant="outlined"
                              />
                            </Grid>
                            <Grid item xs={6} sm={0.8}>
                              <IconButton
                                onClick={() => remove(index)}
                                color="error"
                                sx={{ mt: 0.5 }}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Grid>
                            <Grid item xs={4} sm={1.8} sx={{ mt: 1 }}>
                              <TextField
                                label="Protein (g)"
                                type="number"
                                fullWidth
                                {...register(`items.${index}.protein`)}
                                error={!!errors.items?.[index]?.protein}
                                helperText={errors.items?.[index]?.protein?.message}
                                variant="outlined"
                              />
                            </Grid>
                            <Grid item xs={4} sm={1.8} sx={{ mt: 1 }}>
                              <TextField
                                label="Carbs (g)"
                                type="number"
                                fullWidth
                                {...register(`items.${index}.carbs`)}
                                error={!!errors.items?.[index]?.carbs}
                                helperText={errors.items?.[index]?.carbs?.message}
                                variant="outlined"
                              />
                            </Grid>
                            <Grid item xs={4} sm={1.8} sx={{ mt: 1 }}>
                              <TextField
                                label="Fat (g)"
                                type="number"
                                fullWidth
                                {...register(`items.${index}.fat`)}
                                error={!!errors.items?.[index]?.fat}
                                helperText={errors.items?.[index]?.fat?.message}
                                variant="outlined"
                              />
                            </Grid>
                          </Grid>
                        ))}
                      </Grid>
                      <Grid item xs={12}>
                        <Button
                          variant="outlined"
                          startIcon={<AddIcon />}
                          onClick={handleAddItem}
                          sx={{ mb: 1, color: '#0288D1', borderColor: '#0288D1', fontSize: { xs: '0.8rem', sm: '0.9rem' } }}
                        >
                          Add Food
                        </Button>
                        {errors.items && <Typography color="error" sx={{ fontSize: { xs: '0.65rem', sm: '0.75rem' }, mb: 1 }}>{errors.items.message}</Typography>}
                      </Grid>
                      {/* Notes */}
                      <Grid item xs={12}>
                        <TextField
                          label="Nutrition Notes"
                          multiline
                          rows={3} // Match ProgressPage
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
                          fontSize: { xs: '0.8rem', sm: '0.9rem' },
                        }}
                        size="large"
                        component={motion.button}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-primary"
                      >
                        Submit Nutrition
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

export default NutritionPage;