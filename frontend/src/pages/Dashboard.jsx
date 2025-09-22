import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Box, Button, Avatar, Typography,
  Table, TableBody, TableCell, TableHead, TableRow,
  CircularProgress, IconButton
} from '@mui/material';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import UpdateIcon from '@mui/icons-material/Update';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import axios from 'axios';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Helper function to format date in PKT (UTC+5)
const formatDatePKT = (date) => {
  const pktOffset = 5 * 60; // PKT offset in minutes
  const localDate = new Date(new Date(date).getTime() + pktOffset * 60 * 1000);
  return localDate.toISOString().split('T')[0]; // Returns YYYY-MM-DD in PKT
};

const theme = createTheme({
  typography: {
    fontFamily: '"Poppins", sans-serif',
  },
  components: {
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontFamily: '"Poppins", sans-serif',
          padding: { xs: '4px 6px', sm: '6px 10px' },
          fontSize: { xs: '0.7rem', sm: '0.85rem' },
        }
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: '"Poppins", sans-serif',
          fontSize: { xs: '0.8rem', sm: '0.9rem' },
          padding: { xs: '6px 12px', sm: '8px 16px' },
          maxWidth: { xs: '200px', sm: 'auto' }, // Reverted to 200px for xs, auto for sm+
          margin: { xs: 'auto', sm: '0' }, // Center buttons on small screens
          borderRadius: '8px', // Rounded button corners
        }
      },
    },
  },
});

const particlesOptions = {
  particles: {
    number: { value: 50, density: { enable: true, value_area: 800 } },
    color: { value: '#B3E5FC' },
    shape: { type: 'circle' },
    opacity: { value: 0.2, random: true },
    size: { value: 2, random: true },
    move: { enable: true, speed: 1, random: true },
    links: { enable: false },
  },
  interactivity: {
    events: { onhover: { enable: true, mode: 'repulse' } },
    modes: { repulse: { distance: 100, duration: 0.4 } },
  },
  retina_detect: true,
};

function DashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [userData, setUserData] = useState({});
  const [progressData, setProgressData] = useState([]);
  const [workoutData, setWorkoutData] = useState({});
  const [nutritionData, setNutritionData] = useState({
    entries: {},
    totalCalories: 0,
    totalProtein: 0,
    totalCarbs: 0,
    totalFat: 0,
    calorieGoal: 0
  });
  const [loading, setLoading] = useState(true);

  const particlesInit = async (engine) => { await loadSlim(engine); };

  const fetchDashboardData = useMemo(() => async () => {
    try {
      setLoading(true);
      setProgressData([]);
      const token = localStorage.getItem('token');
      // Simulate faster API response for testing
      await new Promise(resolve => setTimeout(resolve, 500));
      const [userRes, progressRes, workoutRes, nutritionRes] = await Promise.all([
        axios.get('http://localhost:3000/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}`, 'Cache-Control': 'no-cache' }
        }),
        axios.get('http://localhost:3000/api/progress', {
          headers: { Authorization: `Bearer ${token}`, 'Cache-Control': 'no-cache' }
        }),
        axios.get('http://localhost:3000/api/workouts', {
          headers: { Authorization: `Bearer ${token}`, 'Cache-Control': 'no-cache' }
        }),
        axios.get('http://localhost:3000/api/nutrition', {
          headers: { Authorization: `Bearer ${token}`, 'Cache-Control': 'no-cache' }
        }),
      ]);

      const user = userRes.data?.user || {};
      const progressArray = Array.isArray(progressRes.data?.data)
        ? progressRes.data.data
        : Array.isArray(progressRes.data?.progress)
          ? progressRes.data.progress
          : [];

      const sortedProgress = progressArray
        .map(item => ({
          ...item,
          sortDate: item.createdAt && !isNaN(new Date(item.createdAt))
            ? new Date(item.createdAt).toISOString()
            : item.date && !isNaN(new Date(item.date))
              ? new Date(item.date).toISOString()
              : new Date().toISOString(),
        }))
        .sort((a, b) => new Date(b.sortDate).getTime() - new Date(a.sortDate).getTime())
        .map(item => ({
          ...item,
          date: item.date ? formatDatePKT(item.date) : formatDatePKT(new Date()),
        }));

      const normalizedProgress = sortedProgress.map(item => {
        const measurements = item.measurements || {};
        return {
          weight: Number(item.weight) || user.currentWeight || 0,
          bodyFat: Number(item.bodyFat) || 0,
          chest: Number(measurements.chest) || 0,
          arms: Number(measurements.arms) || 0,
          hips: Number(measurements.hips) || 0,
          legs: Number(measurements.legs) || 0,
          date: item.date,
        };
      });

      const workoutArray = Array.isArray(workoutRes.data) ? workoutRes.data : [];
      const nutritionArray = Array.isArray(nutritionRes.data) ? nutritionRes.data : [];

      const groupedWorkouts = workoutArray.reduce((acc, item) => {
        const date = item.date ? formatDatePKT(item.date) : formatDatePKT(new Date());
        acc[date] = acc[date] || [];
        acc[date].push({
          name: item.name || "Workout",
          category: item.category || 'N/A',
          sets: item.sets || 'N/A',
          reps: item.reps || 'N/A',
          weight: item.weight || 'N/A',
        });
        return acc;
      }, {});

      const groupedNutrition = nutritionArray.reduce((acc, item) => {
        const date = item.date ? formatDatePKT(item.date) : formatDatePKT(new Date());
        acc[date] = acc[date] || { meals: [], totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0 };
        acc[date].meals.push({
          mealType: item.mealType || "Meal",
          items: item.items?.map(i => i.name).join(', ') || 'N/A',
          calories: item.totalCalories || 0,
          protein: item.totalProtein || 0,
          carbs: item.totalCarbs || 0,
          fat: item.totalFat || 0,
        });
        acc[date].totalCalories += item.totalCalories || 0;
        acc[date].totalProtein += item.totalProtein || 0;
        acc[date].totalCarbs += item.totalCarbs || 0;
        acc[date].totalFat += item.totalFat || 0;
        return acc;
      }, {});

      setUserData(user);
      setProgressData(normalizedProgress.length > 0 ? normalizedProgress : [{
        weight: user.currentWeight || 0,
        bodyFat: 0,
        chest: 0,
        arms: 0,
        hips: 0,
        legs: 0,
        date: formatDatePKT(new Date())
      }]);
      setWorkoutData(groupedWorkouts);
      setNutritionData({
        entries: groupedNutrition,
        totalCalories: nutritionArray.reduce((sum, meal) => sum + (meal.totalCalories || 0), 0),
        totalProtein: nutritionArray.reduce((sum, meal) => sum + (meal.totalProtein || 0), 0),
        totalCarbs: nutritionArray.reduce((sum, meal) => sum + (meal.totalCarbs || 0), 0),
        totalFat: nutritionArray.reduce((sum, meal) => sum + (meal.totalFat || 0), 0),
        calorieGoal: user.calorieGoal || 0,
      });

      console.log('Raw Nutrition API Response:', nutritionArray);
      console.log('Dashboard Data:', {
        user: {
          name: user.name || 'N/A',
          currentWeight: user.currentWeight || 'N/A',
        },
        latestProgress: normalizedProgress[0] || 'No progress data',
        workouts: groupedWorkouts,
        nutrition: {
          entries: groupedNutrition,
          totalCalories: nutritionArray.reduce((sum, meal) => sum + (meal.totalCalories || 0), 0),
          totalProtein: nutritionArray.reduce((sum, meal) => sum + (meal.totalProtein || 0), 0),
          totalCarbs: nutritionArray.reduce((sum, meal) => sum + (meal.totalCarbs || 0), 0),
          totalFat: nutritionArray.reduce((sum, meal) => sum + (meal.fat || 0), 0),
          calorieGoal: user.calorieGoal || 'N/A',
        }
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setProgressData([{
        weight: 0,
        bodyFat: 0,
        chest: 0,
        arms: 0,
        hips: 0,
        legs: 0,
        date: formatDatePKT(new Date())
      }]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const debounceFetch = setTimeout(() => {
      fetchDashboardData();
    }, 100);
    return () => clearTimeout(debounceFetch);
  }, [location, fetchDashboardData]);

  const latestProgress = useMemo(() => {
    return progressData.length > 0
      ? progressData[0]
      : {
          weight: userData.currentWeight || 0,
          bodyFat: 0,
          chest: 0,
          arms: 0,
          hips: 0,
          legs: 0,
          date: formatDatePKT(new Date())
        };
  }, [progressData, userData]);

  const handleDownloadProgress = () => {
    const doc = new jsPDF();
    doc.text('User Progress Data', 10, 10);
    const tableColumns = ['Date', 'Weight (kg)', 'Body Fat (%)', 'Chest (cm)', 'Arms (cm)', 'Hips (cm)', 'Legs (cm)'];
    const tableRows = progressData.map(item => [
      item.date,
      item.weight,
      item.bodyFat,
      item.chest,
      item.arms,
      item.hips,
      item.legs
    ]);
    autoTable(doc, {
      head: [tableColumns],
      body: tableRows,
      startY: 20
    });
    doc.save('progress.pdf');
  };

  const handleDownloadNutrition = () => {
    const doc = new jsPDF();
    doc.text('Nutrition Data', 10, 10);
    let yPos = 20;
    Object.keys(nutritionData.entries).sort((a, b) => new Date(b) - new Date(a)).forEach(date => {
      doc.text(`Date: ${date}`, 10, yPos);
      yPos += 10;
      const tableColumns = ['Meal Type', 'Items', 'Calories (kcal)', 'Protein (g)', 'Carbs (g)', 'Fat (g)'];
      const tableRows = nutritionData.entries[date].meals.map(meal => [
        meal.mealType,
        meal.items,
        meal.calories,
        meal.protein,
        meal.carbs,
        meal.fat
      ]);
      autoTable(doc, {
        head: [tableColumns],
        body: tableRows,
        startY: yPos
      });
      yPos = doc.lastAutoTable.finalY + 10;
      doc.text(`Daily Total: ${nutritionData.entries[date].totalCalories} kcal, ${nutritionData.entries[date].totalProtein} g Protein, ${nutritionData.entries[date].totalCarbs} g Carbs, ${nutritionData.entries[date].totalFat} g Fat`, 10, yPos);
      yPos += 20;
    });
    doc.save('nutrition.pdf');
  };

  const handleDownloadWorkouts = () => {
    const doc = new jsPDF();
    doc.text('Workouts Data', 10, 10);
    let yPos = 20;
    Object.keys(workoutData).sort((a, b) => new Date(b) - new Date(a)).forEach(date => {
      doc.text(`Date: ${date}`, 10, yPos);
      yPos += 10;
      const tableColumns = ['Name', 'Category', 'Sets', 'Reps', 'Weight (kg)'];
      const tableRows = workoutData[date].map(w => [
        w.name,
        w.category,
        w.sets,
        w.reps,
        w.weight
      ]);
      autoTable(doc, {
        head: [tableColumns],
        body: tableRows,
        startY: yPos
      });
      yPos = doc.lastAutoTable.finalY + 20;
    });
    doc.save('workouts.pdf');
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden', background: 'linear-gradient(to bottom, #E3F2FD, #FFFFFF)', p: { xs: 1, sm: 2 }, pt: { xs: 8, sm: 9 } }}>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" />
        <Particles id="tsparticles" init={particlesInit} options={particlesOptions}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }} />
        {loading ? (
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <CircularProgress sx={{ color: '#0288D1' }} />
            <Typography variant="body1" mt={2}>Loading...</Typography>
          </Box>
        ) : (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Box
              sx={{
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                borderRadius: 3,
                background: 'rgba(255,255,255,0.9)',
                border: '1px solid #B3E5FC',
                mb: 3, 
                p: { xs: 2, sm: 2 },
                mt: 2, 
                mx: { xs: 1, sm: 2 },
                minHeight: { xs: 200, sm: 140 }
              }}
            >
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'center', sm: 'flex-start' }, gap: { xs: 3, sm: 3 }, mb: 3 }}>
                <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                  <Box display="flex" alignItems="center" justifyContent={{ xs: 'center', sm: 'flex-start' }} sx={{ gap: { xs: 2, sm: 2 } }}>
                    <Avatar sx={{ bgcolor: '#0288D1', width: { xs: 40, sm: 48 }, height: { xs: 40, sm: 48 } }}>
                      {userData.name?.[0] || 'U'}
                    </Avatar>
                    <Typography
                      variant="h1"
                      fontWeight={600}
                      color="#0288D1"
                      sx={{ fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' } }}
                    >
                      Welcome, {userData.name || 'User'}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="#424242" sx={{ mt: { xs: 2, sm: 2 }, fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>
                    Weight: {latestProgress.weight || userData.currentWeight || 'N/A'} kg
                  </Typography>
                  <br/>
                  <Button
                    sx={{
                      bgcolor: '#0288D1',
                      color: '#fff',
                      width: { xs: '100%', sm: 'auto' },
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      mt: { xs: 4, sm: 5 }, // Increased gap from weight
                      maxWidth: { xs: '200px', sm: 'auto' },
                      margin: { xs: 'auto', sm: '0' }
                    }}
                    onClick={() => navigate('/profile')}
                  >
                    <PersonIcon />
                    Edit Profile
                  </Button>
                </Box>
                <Box sx={{ textAlign: { xs: 'center', sm: 'right' } }}>
                  <Box display="flex" alignItems="center" justifyContent={{ xs: 'center', sm: 'flex-end' }} sx={{ gap: 1 }}>
                    <Typography
                      variant="h2"
                      fontWeight={600}
                      color="#0288D1"
                      gutterBottom
                      sx={{ fontSize: { xs: '1.3rem', sm: '1.5rem', md: '1.8rem' }, mb: { xs: 2, sm: 1 } }}
                    >
                      Progress
                    </Typography>
                    <IconButton onClick={handleDownloadProgress} sx={{ color: '#0288D1' }}>
                      <ArrowDownwardIcon />
                    </IconButton>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'row',
                      flexWrap: 'wrap',
                      gap: { xs: 3, sm: 3 },
                      justifyContent: { xs: 'center', sm: 'flex-end' },
                      mt: 1
                    }}
                  >
                    {[
                      { key: 'weight', label: 'Weight', unit: 'kg' },
                      { key: 'bodyFat', label: 'Body Fat', unit: '%' },
                      { key: 'chest', label: 'Chest', unit: 'cm' },
                      { key: 'arms', label: 'Arms', unit: 'cm' },
                      { key: 'hips', label: 'Hips', unit: 'cm' },
                      { key: 'legs', label: 'Legs', unit: 'cm' },
                    ].map((item, idx) => (
                      <Box key={idx} sx={{ textAlign: 'center', minWidth: { xs: '80px', sm: '100px' } }}>
                        <Typography
                          variant="body1"
                          fontWeight={500}
                          color="#0288D1"
                          sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}
                        >
                          {item.label}
                        </Typography>
                        <Typography
                          variant="body2"
                          fontWeight={400}
                          color="#000000"
                          sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}
                        >
                          {latestProgress[item.key] != null ? latestProgress[item.key] : 'N/A'} {item.unit}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      gap: { xs: 2, sm: 1 },
                      mt: { xs: 3, sm: 2 },
                      justifyContent: { xs: 'center', sm: 'flex-end' }
                    }}
                  >
                    <Button
                      sx={{
                        bgcolor: '#0288D1',
                        color: '#fff',
                        width: { xs: '100%', sm: 'auto' },
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        maxWidth: { xs: '200px', sm: 'auto' },
                        margin: { xs: 'auto', sm: '0' }
                      }}
                      onClick={() => navigate('/progress')}
                    >
                      <UpdateIcon />
                      Update Progress
                    </Button>
                    <Button
                      sx={{
                        bgcolor: '#0288D1',
                        color: '#fff',
                        width: { xs: '100%', sm: 'auto' },
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        maxWidth: { xs: '200px', sm: 'auto' },
                        margin: { xs: 'auto', sm: '0' }
                      }}
                      onClick={() => {
                        localStorage.removeItem('token');
                        navigate('/login');
                      }}
                    >
                      <LogoutIcon />
                      Logout
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, px: { xs: 1, sm: 2 } }}>
              <Box sx={{ flex: { sm: '0 1 65%' }, border: '1px solid #B3E5FC', borderRadius: 3, background: 'rgba(255,255,255,0.9)', p: { xs: 2, sm: 3 }, width: '100%' }}>
                <Box display="flex" alignItems="center" mb={2} justifyContent="space-between">
                  <Box display="flex" alignItems="center">
                    <RestaurantIcon sx={{ color: '#0288D1', mr: 1, fontSize: { xs: 28, sm: 32 } }} />
                    <Typography
                      variant="h2"
                      color="#0288D1"
                      fontWeight={600}
                      sx={{ fontSize: { xs: '1.3rem', sm: '1.5rem', md: '1.8rem' } }}
                    >
                      Nutrition
                    </Typography>
                  </Box>
                  <IconButton onClick={handleDownloadNutrition} sx={{ color: '#0288D1' }}>
                    <ArrowDownwardIcon />
                  </IconButton>
                </Box>
                <Box sx={{ maxHeight: 300, overflowX: 'auto', overflowY: 'auto', mb: 2 }}>
                  {Object.keys(nutritionData.entries).sort((a, b) => new Date(b) - new Date(a)).map((date, idx) => (
                    <Box key={idx} mb={2}>
                      <Typography variant="subtitle1" fontWeight={500} color="#0288D1">
                        {date}
                      </Typography>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Meal Type</TableCell>
                            <TableCell>Items</TableCell>
                            <TableCell>Calories</TableCell>
                            <TableCell>Protein</TableCell>
                            <TableCell>Carbs</TableCell>
                            <TableCell>Fat</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {nutritionData.entries[date].meals.map((meal, i) => (
                            <TableRow key={i}>
                              <TableCell>{meal.mealType}</TableCell>
                              <TableCell>{meal.items}</TableCell>
                              <TableCell>{meal.calories} kcal</TableCell>
                              <TableCell>{meal.protein} g</TableCell>
                              <TableCell>{meal.carbs} g</TableCell>
                              <TableCell>{meal.fat} g</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                      <Typography variant="body2" color="#424242" sx={{ mt: 1, fontSize: { xs: '0.7rem', sm: '0.85rem' } }}>
                        Daily Total: {nutritionData.entries[date].totalCalories} kcal, {nutritionData.entries[date].totalProtein} g Protein, {nutritionData.entries[date].totalCarbs} g Carbs, {nutritionData.entries[date].totalFat} g Fat
                      </Typography>
                    </Box>
                  ))}
                  {Object.keys(nutritionData.entries).length === 0 && (
                    <Typography variant="body2" color="#424242" textAlign="center">
                      No nutrition data logged
                    </Typography>
                  )}
                </Box>
                <Button
                  sx={{
                    bgcolor: '#0288D1',
                    color: '#fff',
                    mt: 2,
                    width: { xs: '100%', sm: 'auto' },
                    maxWidth: { xs: '200px', sm: 'auto' },
                    margin: { xs: 'auto', sm: '0' }
                  }}
                  onClick={() => navigate('/nutrition')}
                >
                  Add Meal
                </Button>
              </Box>
              <Box sx={{ flex: { sm: '0 1 35%' }, border: '1px solid #B3E5FC', borderRadius: 3, background: 'rgba(255,255,255,0.9)', p: { xs: 2, sm: 3 }, width: '100%' }}>
                <Box display="flex" alignItems="center" mb={2} justifyContent="space-between">
                  <Box display="flex" alignItems="center">
                    <FitnessCenterIcon sx={{ color: '#0288D1', mr: 1, fontSize: { xs: 28, sm: 32 } }} />
                    <Typography
                      variant="h2"
                      color="#0288D1"
                      fontWeight={600}
                      sx={{ fontSize: { xs: '1.3rem', sm: '1.5rem', md: '1.8rem' } }}
                    >
                      Workouts
                    </Typography>
                  </Box>
                  <IconButton onClick={handleDownloadWorkouts} sx={{ color: '#0288D1' }}>
                    <ArrowDownwardIcon />
                  </IconButton>
                </Box>
                <Box sx={{ maxHeight: 300, overflowY: 'auto', mb: 2 }}>
                  {Object.keys(workoutData).sort((a, b) => new Date(b) - new Date(a)).map((date, idx) => (
                    <Box key={idx} mb={2} p={1} border="1px solid #B3E5FC" borderRadius={2}>
                      <Typography variant="subtitle1" fontWeight={500} color="#0288D1" mb={1}>
                        {date}
                      </Typography>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Category</TableCell>
                            <TableCell>Sets</TableCell>
                            <TableCell>Reps</TableCell>
                            <TableCell>Weight</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {workoutData[date].map((w, i) => (
                            <TableRow key={i}>
                              <TableCell>{w.name}</TableCell>
                              <TableCell>{w.category}</TableCell>
                              <TableCell>{w.sets}</TableCell>
                              <TableCell>{w.reps}</TableCell>
                              <TableCell>{w.weight ? `${w.weight} kg` : 'N/A'}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </Box>
                  ))}
                  {Object.keys(workoutData).length === 0 && (
                    <Typography variant="body2" color="#424242" textAlign="center">
                      No workouts logged
                    </Typography>
                  )}
                </Box>
                <Button
                  sx={{
                    bgcolor: '#0288D1',
                    color: '#fff',
                    mt: 2,
                    width: { xs: '100%', sm: 'auto' },
                    maxWidth: { xs: '200px', sm: 'auto' },
                    margin: { xs: 'auto', sm: '0' }
                  }}
                  onClick={() => navigate('/workout')}
                >
                  Add Workout
                </Button>
              </Box>
            </Box>
          </motion.div>
        )}
      </Box>
    </ThemeProvider>
  );
}

export default DashboardPage;
// 9-sep-2025