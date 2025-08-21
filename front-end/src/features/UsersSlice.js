import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:50129' });

// Fetch users
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await API.get('/api/GetUsers');
      return data;
    } catch (err) {
      // Use err.response?.data for detailed error from backend
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch users');
    }
  }
);

// Add user
export const addUsers = createAsyncThunk(
  'users/addUsers',
  async (userData, { rejectWithValue }) => {
    try {
      const { data } = await API.post('/api/AddUser', userData);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to add user');
    }
  }
);

// New Async Thunk for updating a user
export const updateUsers = createAsyncThunk(
  "users/updateUsers",
  async ({ UserId, userData }, thunkAPI) => {
    try {
      const response = await axios.put(`/api/UpdateUser/${UserId}`, userData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue("Failed to update user");
    }
  }
);


const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      // Fetch Users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add Users
      .addCase(addUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addUsers.fulfilled, (state, action) => {
        state.list.push(action.payload);
        state.loading = false;
      })
      .addCase(addUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update Users (New)
      .addCase(updateUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUsers.fulfilled, (state, action) => {
        state.loading = false;
        // Find the index of the updated user and replace it
        // Assuming action.payload contains the full updated user object
        const index = state.list.findIndex(user => user.UserId === action.payload.UserId);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      .addCase(updateUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default usersSlice.reducer;