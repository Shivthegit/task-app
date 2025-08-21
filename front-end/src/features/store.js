import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./UsersSlice"; // already correct
import tasksReducer from "./taskSlice";  // ✅ corrected import (was "./TasksSlice" before)

export const store = configureStore({
  reducer: {
    usersData: usersReducer,
    tasksData: tasksReducer,
  },
});