import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Paper, TextField, Button, Typography } from '@mui/material';
import Lottie from 'lottie-react';
import animationData from '../assets/animation.json'; // left side animation
import successAnimation from '../assets/success.json'; // ✅ success animation
import failedAnimation from '../assets/loginfailed.json'; // ❌ failed animation

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [loginFailed, setLoginFailed] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setIsLoading(true);
    setLoginFailed(false); // Reset failure state on new attempt

    try {
      const response = await fetch('http://localhost:50129/api/Login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          Username: username, // Match backend C# property names
          Password: password
        })
      });

      if (response.ok) {
        const result = await response.json();

        // ✅ Handles array, nested object, or direct object response
        const user = Array.isArray(result) ? result[0] : result.user || result;

        if (!user) throw new Error('No user data found in API response');

        // Store user details in localStorage
        localStorage.setItem(
          'user',
          JSON.stringify({
            name: user.UserName,
            role: user.Role,
            email: user.EmailId,
            userId: user.UserId
          })
        );

        // Store role in lowercase for easier comparisons later
        localStorage.setItem('userRole', user.Role?.toLowerCase());

        // Show success animation and navigate
        setLoginSuccess(true);
        
        // ✨ CORRECTED NAVIGATION LOGIC ✨
        setTimeout(() => {
          // Check the user's role before navigating
          if (user.Role?.toLowerCase() === 'admin') {
            navigate('/users'); // If admin, go to the users page
          } else {
            navigate('/tasks'); // Otherwise, go to the tasks page
          }
        }, 2500);

      } else {
        // Handle failed login
        setLoginFailed(true);
        setTimeout(() => setLoginFailed(false), 2500);
      }
    } catch (error) {
      console.error('Login error:', error);
      setLoginFailed(true);
      setTimeout(() => setLoginFailed(false), 2500);
    }

    setIsLoading(false);
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', position: 'relative' }}>
      {/* Left Animation */}
      <Box
        sx={{
          flex: 1,
          backgroundColor: '#f0f0f0',
          display: { xs: 'none', md: 'flex' },
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Lottie animationData={animationData} loop />
      </Box>

      {/* Right Login Form */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'white'
        }}
      >
        <Paper elevation={6} sx={{ p: 4, width: '80%', maxWidth: 400 }}>
          <Typography variant="h5" gutterBottom align="center">
            Login
          </Typography>
          <TextField
            label="Username"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
        </Paper>
      </Box>

      {/* ✅ Login Success Overlay */}
      {loginSuccess && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            bgcolor: 'rgba(255, 255, 255, 0.9)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999
          }}
        >
          <Lottie animationData={successAnimation} style={{ width: 250, height: 250 }} />
          <Typography variant="h5" color="success.main">
            Login Successful!
          </Typography>
        </Box>
      )}

      {/* ❌ Login Failed Overlay */}
      {loginFailed && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            bgcolor: 'rgba(255, 255, 255, 0.9)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999
          }}
        >
          <Lottie animationData={failedAnimation} style={{ width: 250, height: 250 }} />
          <Typography variant="h5" color="error">
            Login Failed!
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default LoginPage;