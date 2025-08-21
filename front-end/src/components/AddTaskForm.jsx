import React, { useState, useEffect } from 'react';
import {
  Typography,
  TextField,
  Button,
  MenuItem,
  Box,
  Alert,
  Stack
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { addTask, updateTask, fetchTaskList } from '../features/taskSlice';
import axios from 'axios';

const generateTaskId = () => 'TSK' + Math.floor(10000 + Math.random() * 90000);
const RedAsterisk = () => <span style={{ color: 'red' }}> *</span>;

const AddTaskForm = ({ onCloseDrawer, existingTask = null }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    TaskId: generateTaskId(),
    Subject: '',
    Description: '',
    Department: '',
    Priority: '',
    Category: '',
    Status: 'Open',
    AssignedTo: ''
  });

  const [error, setError] = useState('');
  const [users, setUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);

  // ✅ Fetch all users
  useEffect(() => {
    axios.get('http://localhost:50129/api/GetUsers')
      .then(res => setAllUsers(res.data))
      .catch(err => console.error('❌ Failed to fetch users:', err));
  }, []);

  // ✅ Load existing task data for editing
  useEffect(() => {
    if (existingTask) {
      setFormData(existingTask);
    }
  }, [existingTask]);

  // ✅ Filter users based on selected department
  useEffect(() => {
    if (formData.Department) {
      const filtered = allUsers.filter(user => user.Department === formData.Department);
      setUsers(filtered);

      // Clear AssignedTo only if department changed for new task
      if (!existingTask || existingTask.Department !== formData.Department) {
        setFormData(prev => ({
          ...prev,
          AssignedTo: ''
        }));
      }
    } else {
      setUsers([]);
    }
  }, [formData.Department, allUsers]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { Subject, Department, Priority, Category, AssignedTo } = formData;

    if (!Subject || !Department || !Priority || !Category || !AssignedTo) {
      setError('Please fill all required fields.');
      return;
    }

    setError('');

    const payload = {
      ...formData,
      CreatedDate: existingTask ? existingTask.CreatedDate : new Date().toISOString()
    };

    console.log('📤 Submitting payload:', payload);

    try {
      if (existingTask) {
        await dispatch(updateTask(payload)).unwrap();
      } else {
        await dispatch(addTask(payload)).unwrap();
      }

      dispatch(fetchTaskList());
      onCloseDrawer();

      // Optional reset (only for new task)
      if (!existingTask) {
        setFormData({
          TaskId: generateTaskId(),
          Subject: '',
          Description: '',
          Department: '',
          Priority: '',
          Category: '',
          Status: 'Open',
          AssignedTo: ''
        });
      }
    } catch (err) {
      setError('Failed to save task. ' + err.message);
    }
  };

  return (
    <Box sx={{ p: 3, width: 450 }}>
      <Typography variant="h5" gutterBottom>
        {existingTask ? 'Edit Task' : 'Add New Task'}
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          {/* ✅ Show Task ID if editing */}
          {existingTask && (
            <TextField
              label="Task ID"
              value={formData.TaskId}
              InputProps={{ readOnly: true }}
            />
          )}

          <TextField
            name="Subject"
            label={<span>Subject<RedAsterisk /></span>}
            value={formData.Subject}
            onChange={handleChange}
            required
          />

          <TextField
            name="Description"
            label="Description"
            value={formData.Description}
            onChange={handleChange}
            multiline
            rows={3}
            placeholder="Add some details about the task"
          />

          <TextField
            select
            name="Department"
            label={<span>Department<RedAsterisk /></span>}
            value={formData.Department}
            onChange={handleChange}
            required
          >
            <MenuItem value="">Select Department</MenuItem>
            <MenuItem value="IT">IT</MenuItem>
            <MenuItem value="HR">HR</MenuItem>
            <MenuItem value="Finance">Finance</MenuItem>
            <MenuItem value="Sales">Sales</MenuItem>
            <MenuItem value="Marketing">Marketing</MenuItem>
            <MenuItem value="Operations">Operations</MenuItem>
            <MenuItem value="Customer Support">Customer Support</MenuItem>
            <MenuItem value="Product Management">Product Management</MenuItem>
          </TextField>

          <TextField
            select
            name="AssignedTo"
            label={<span>Assigned To<RedAsterisk /></span>}
            value={formData.AssignedTo}
            onChange={handleChange}
            disabled={!formData.Department}
            required
          >
            <MenuItem value="">Select User</MenuItem>
            {users.map((user) => (
              <MenuItem key={user._id} value={user.UserName}>
                {user.UserName} ({user.Department})
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            name="Priority"
            label={<span>Priority<RedAsterisk /></span>}
            value={formData.Priority}
            onChange={handleChange}
            required
          >
            <MenuItem value="">Select Priority</MenuItem>
            <MenuItem value="High">High</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="Low">Low</MenuItem>
          </TextField>

          <TextField
            name="Category"
            label={<span>Category<RedAsterisk /></span>}
            value={formData.Category}
            onChange={handleChange}
            required
          />

          <TextField
            select
            name="Status"
            label={<span>Status<RedAsterisk /></span>}
            value={formData.Status}
            onChange={handleChange}
            required
          >
            <MenuItem value="Open">Open</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
            <MenuItem value="Closed">Closed</MenuItem>
            <MenuItem value="Clarification">Clarification</MenuItem>
          </TextField>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
            <Button
              type="button"
              variant="outlined"
              color="secondary"
              onClick={onCloseDrawer}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
            >
              {existingTask ? 'Update Task' : 'Add Task'}
            </Button>
          </Box>
        </Stack>
      </form>
    </Box>
  );
};

export default AddTaskForm;
