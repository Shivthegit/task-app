import React, { useState } from 'react';
import {
  Box, Typography, InputBase, IconButton, Avatar, Popover, Divider
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import BadgeIcon from '@mui/icons-material/Badge';
import AccountCircleIcon from '@mui/icons-material/AccountCircle'; // Correct import

const Navbar = ({ searchTerm, setSearchTerm, handleLogout }) => { // Removed anchorEl, setAnchorEl
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);

  // 🔄 Get logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const openProfile = Boolean(profileAnchorEl);

  return (
    <Box sx={{ bgcolor: '#0b2545', px: 2, py: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Typography sx={{ fontWeight: 'bold', fontSize: 18, color: '#fff' }}>
        <Box component="span" sx={{ color: 'red', fontWeight: 'bold', fontSize: 22, mr: 0.5 }} />
        Task Management System
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <InputBase
          placeholder="Search here..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{
            pl: 4, pr: 2, py: 0.5, borderRadius: 1,
            backgroundColor: 'white', width: 200
          }}
        />

        {/* 👤 Profile Icon - This is the ONLY icon on the far right now */}
        <IconButton onClick={(e) => setProfileAnchorEl(e.currentTarget)} sx={{ color: 'white' }}>
          <AccountCircleIcon sx={{ fontSize: 30 }} />
        </IconButton>

        {/* Removed the standalone Logout Icon */}
        {/* The previous LogoutIcon and its Menu are entirely gone from here */}
        {/*
        <IconButton onClick={handleLogout} sx={{ color: 'white' }}>
          <LogoutIcon />
        </IconButton>
        */}

        {/* 🧾 Profile Popover - Now includes the Sign Out button */}
        <Popover
          anchorEl={profileAnchorEl}
          open={openProfile}
          onClose={() => setProfileAnchorEl(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          PaperProps={{
            sx: {
              p: 2,
              borderRadius: 2,
              width: 250,
              boxShadow: 3
            }
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ bgcolor: '#1976d2', width: 56, height: 56 }}>
              {user?.name?.charAt(0) || "U"}
            </Avatar>
            <Typography variant="h6" fontWeight="bold">{user?.name || "Unknown User"}</Typography>
            <Typography variant="body2" color="text.secondary">Welcome back!</Typography>
            <Divider sx={{ width: '100%', my: 1 }} />
            <Box sx={{ width: '100%', px: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <BadgeIcon fontSize="small" sx={{ mr: 1 }} />
                <Typography variant="body2">{user?.role || "N/A"}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <EmailIcon fontSize="small" sx={{ mr: 1 }} />
                <Typography variant="body2">{user?.email || "N/A"}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <LocationOnIcon fontSize="small" sx={{ mr: 1 }} />
                <Typography variant="body2">{user?.location || "N/A"}</Typography>
              </Box>
            </Box>
            <Divider sx={{ width: '100%', my: 1 }} />
            {/* ✅ Re-added the Sign Out section inside the popover */}
            <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', cursor: 'pointer', '&:hover': { opacity: 0.8 } }}
                 onClick={handleLogout}> {/* This Box now acts as the clickable logout button */}
              <IconButton color="error">
                <LogoutIcon />
              </IconButton>
              <Typography variant="caption" color="error">Sign Out</Typography>
            </Box>
          </Box>
        </Popover>
      </Box>
    </Box>
  );
};

export default Navbar;