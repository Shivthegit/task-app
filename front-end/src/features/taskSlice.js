import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:50129' });

// Fetch tasks
export const fetchTaskList = createAsyncThunk(
  'tasks/fetchTaskList',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await API.get('/api/GetTasks');
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to fetch tasks');
    }
  }
);

// Add task
export const addTask = createAsyncThunk(
  'tasks/addTask',
  async (taskData, { rejectWithValue }) => {
    try {
      const { data } = await API.post('/api/AddTask', taskData);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to add task');
    }
  }
);

// Update task
export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async (task, { rejectWithValue }) => {
    try {
      const { data } = await API.put('/api/UpdateTask', task);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to update task');
    }
  }
);

// Delete task
export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (taskId, { rejectWithValue }) => {
    try {
      await API.delete(`/api/DeleteTask/${taskId}`); // ✅ Fixed template string
      return taskId;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to delete task');
    }
  }
);

// Slice
const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTaskList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTaskList.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchTaskList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.data.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.data.findIndex(task => task.TaskId === action.payload.TaskId);
        if (index !== -1) {
          state.data[index] = action.payload;
        }
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.data = state.data.filter(task => task.TaskId !== action.payload);
      });
  },
});

export default taskSlice.reducer;
