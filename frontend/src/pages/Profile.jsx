import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Box, Button, TextField, Typography, CircularProgress } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';

const theme = createTheme({
  typography: {
    fontFamily: '"Poppins", sans-serif',
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiInputBase-root': {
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
        },
      },
    },
  },
});

const Profile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          alert('Please login to view your profile');
          navigate('/login');
          return;
        }
        const response = await axios.get('http://localhost:3000/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setFormData({
          name: response.data.user.name,
          email: response.data.user.email
        });
        setLoading(false);
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to load profile');
        navigate('/login');
      }
    };
    fetchUserData();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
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
        const token = localStorage.getItem('token');
        if (!token) {
          alert('Please login to update your profile');
          navigate('/login');
          return;
        }
        const response = await axios.put(
          'http://localhost:3000/api/auth/profile',
          formData,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        console.log('Update Response:', response.data);
        alert(response.data.message);
        navigate('/dashboard');
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to update profile';
        alert(errorMessage);
        console.error('Update error:', error);
      }
    }
  };

  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <CircularProgress sx={{ color: '#0288D1' }} />
        <Typography variant="body1" mt={2}>Loading...</Typography>
      </Box>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(to bottom, #E3F2FD, #FFFFFF)', p: { xs: 2, sm: 3 } }}>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" />
        <Box sx={{ width: '100%', maxWidth: 450, p: { xs: 2, sm: 3 }, bgcolor: 'rgba(255,255,255,0.9)', borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', border: '1px solid #B3E5FC' }}>
          <Typography 
            variant={{ xs: 'h4', sm: 'h3', md: 'h2' }} 
            fontWeight={400} 
            color="#0288D1" 
            textAlign="center" 
            mb={3}
          >
            Update Profile
          </Typography>
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <PersonIcon sx={{ color: '#0288D1', mr: 1 }} />
              <TextField
                fullWidth
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
                variant="outlined"
                size="small"
              />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <EmailIcon sx={{ color: '#0288D1', mr: 1 }} />
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                variant="outlined"
                size="small"
              />
            </Box>
            <Button 
              type="submit" 
              fullWidth 
              variant="contained" 
              sx={{ 
                bgcolor: '#0288D1', 
                color: '#fff', 
                mt: 2, 
                '&:hover': { bgcolor: '#0277BD' } 
              }}
            >
              Update Profile
            </Button>
          </form>
          <Typography sx={{ textAlign: 'center', mt: 2, fontFamily: '"Poppins", sans-serif' }}>
            <Link to="/dashboard" style={{ color: '#0288D1', textDecoration: 'none' }}>
              Back to Dashboard
            </Link>
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Profile;