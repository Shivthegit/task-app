import React, { useState, useEffect } from 'react';
import {
  Drawer,
  Box,
  TextField,
  Button,
  Typography,
  Divider,
  MenuItem,
  FormControl, // Import FormControl
  InputLabel, // Import InputLabel
  Select // Import Select
} from '@mui/material';

// Function to generate a new User ID (only for new users)
const generateUserId = () => {
  const now = new Date();
  return (
    'U' +
    now.getFullYear().toString().slice(-2) +
    (now.getMonth() + 1).toString().padStart(2, '0') +
    now.getDate().toString().padStart(2, '0') +
    now.getHours().toString().padStart(2, '0') +
    now.getMinutes().toString().padStart(2, '0') +
    now.getSeconds().toString().padStart(2, '0')
  );
};

// AddUsersForm component, now handling both Add and Edit
const AddUsersForm = ({ open, onClose, onSubmit, initialData }) => {
  const [form, setForm] = useState({
    UserId: generateUserId(), // Default for new user
    UserName: '',
    FirstName: '',
    LastName: '',
    EmailId: '',
    Password: '', // Password might not be sent on edit for security reasons, or handled separately
    Mobile: '',
    Department: '',
    Role: '',
    Createdon: new Date(),
    Lastlogin: null,
    Islive: true,
  });

  const [errors, setErrors] = useState({});

  // Effect to populate form when initialData (for editing) changes
  useEffect(() => {
    if (initialData) {
      setForm({
        UserId: initialData.UserId || '',
        UserName: initialData.UserName || '',
        FirstName: initialData.FirstName || '',
        LastName: initialData.LastName || '',
        EmailId: initialData.EmailId || '',
        // Password is typically not pre-filled for security.
        // If your API expects it, you might need a placeholder or a separate password change flow.
        Password: '', // Keep empty for security on edit, user enters if they want to change
        Mobile: initialData.Mobile || '',
        Department: initialData.Department || '',
        Role: initialData.Role || '',
        Createdon: initialData.Createdon ? new Date(initialData.Createdon) : new Date(),
        Lastlogin: initialData.Lastlogin ? new Date(initialData.Lastlogin) : null,
        Islive: initialData.Islive !== undefined ? initialData.Islive : true,
      });
    } else {
      // Reset form for new user
      setForm({
        UserId: generateUserId(),
        UserName: '',
        FirstName: '',
        LastName: '',
        EmailId: '',
        Password: '',
        Mobile: '',
        Department: '',
        Role: '',
        Createdon: new Date(),
        Lastlogin: null,
        Islive: true,
      });
    }
    setErrors({}); // Clear errors when form data changes (e.g., switching between add/edit)
  }, [initialData, open]); // Added 'open' to dependency array to re-initialize on drawer open

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const validate = () => {
    const newErrors = {};

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    // Password is required only for adding a new user, or if explicitly changed during edit
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    const mobileRegex = /^[0-9]{10}$/;

    if (!form.UserName.trim()) newErrors.UserName = 'User name is required';
    if (!form.FirstName.trim()) newErrors.FirstName = 'First name is required';
    if (!form.LastName.trim()) newErrors.LastName = 'Last name is required';

    if (!form.EmailId.trim()) {
      newErrors.EmailId = 'Email is required';
    } else if (!emailRegex.test(form.EmailId.trim())) {
      newErrors.EmailId = 'Invalid email format';
    }

    // Password validation: required only if adding a new user OR if password field is not empty on edit
    if (!initialData || (initialData && form.Password.trim())) {
      if (!form.Password.trim()) {
        newErrors.Password = 'Password is required';
      } else if (!passwordRegex.test(form.Password.trim())) {
        newErrors.Password = 'Min 8 chars, 1 capital, 1 number, 1 special char';
      }
    }


    if (!form.Mobile.trim()) {
      newErrors.Mobile = 'Mobile number is required';
    } else if (!mobileRegex.test(form.Mobile.trim())) {
      newErrors.Mobile = 'Mobile must be exactly 10 digits';
    }

    if (!form.Department) {
      newErrors.Department = 'Please select a department';
    }

    if (!form.Role) {
      newErrors.Role = 'Please select a role';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // When submitting for edit, we might not send the password if it wasn't changed
      const dataToSend = { ...form };
      if (initialData && !form.Password) {
        delete dataToSend.Password; // Don't send empty password on edit
      }
      onSubmit(dataToSend);
      // onClose() is now handled by the parent component after successful submission
    }
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ width: 400, p: 3 }}
      >
        <Typography variant="h6">
          {initialData ? 'Edit User' : 'Create User'}
        </Typography>
        <Divider sx={{ mb: 2, mt: 1 }} />

        <TextField
          label="User ID"
          name="UserId"
          value={form.UserId}
          onChange={handleChange}
          fullWidth
          required
          disabled={!!initialData} // Disable UserId if in edit mode
          error={Boolean(errors.UserId)}
          helperText={errors.UserId}
          sx={{ mb: 2 }}
        />

        {[
          { name: "UserName", label: "User Name" },
          { name: "FirstName", label: "First Name" },
          { name: "LastName", label: "Last Name" },
          { name: "EmailId", label: "Email ID", type: "email" },
          { name: "Password", label: "Password", type: "password" },
          { name: "Mobile", label: "Mobile" }
        ].map(({ name, label, type = "text" }) => (
          <TextField
            key={name}
            label={label}
            name={name}
            type={type}
            value={form[name]}
            onChange={handleChange}
            fullWidth
            required={name !== 'Password' || !initialData} // Password is only required for new users
            error={Boolean(errors[name])}
            helperText={errors[name]}
            sx={{ mb: 2 }}
          />
        ))}

        {/* Department Dropdown */}
        <FormControl fullWidth sx={{ mb: 2 }} error={Boolean(errors.Department)}>
          <InputLabel id="department-label">Department</InputLabel>
          <Select
            labelId="department-label"
            label="Department"
            name="Department"
            value={form.Department}
            onChange={handleChange}
            required
          >
            <MenuItem value="IT">IT</MenuItem>
            <MenuItem value="HR">HR</MenuItem>
            <MenuItem value="Finance">Finance</MenuItem>
            <MenuItem value="Sales">Sales</MenuItem>
            <MenuItem value="Marketing">Marketing</MenuItem>
            <MenuItem value="Operations">Operations</MenuItem>
            <MenuItem value="Customer Support">Customer Support</MenuItem>
            <MenuItem value="Product Management">Product Management</MenuItem>
          </Select>
          {errors.Department && <Typography color="error" variant="caption">{errors.Department}</Typography>}
        </FormControl>

        {/* Role Dropdown */}
        <FormControl fullWidth sx={{ mb: 2 }} error={Boolean(errors.Role)}>
          <InputLabel id="role-label">Role</InputLabel>
          <Select
            labelId="role-label"
            label="Role"
            name="Role"
            value={form.Role}
            onChange={handleChange}
            required
          >
            <MenuItem value="Employee">Employee</MenuItem>
            <MenuItem value="Admin">Admin</MenuItem>
          </Select>
          {errors.Role && <Typography color="error" variant="caption">{errors.Role}</Typography>}
        </FormControl>

        {/* IsLive Toggle (if needed, currently a boolean in state) */}
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel id="is-live-label">Is Live</InputLabel>
          <Select
            labelId="is-live-label"
            label="Is Live"
            name="Islive"
            value={form.Islive ? 'true' : 'false'} // Convert boolean to string for Select value
            onChange={(e) => setForm(prev => ({ ...prev, Islive: e.target.value === 'true' }))}
          >
            <MenuItem value="true">Yes</MenuItem>
            <MenuItem value="false">No</MenuItem>
          </Select>
        </FormControl>


        <Button type="submit" variant="contained" color="primary" fullWidth>
          {initialData ? 'Update User' : 'Add User'}
        </Button>
      </Box>
    </Drawer>
  );
};

export default AddUsersForm;