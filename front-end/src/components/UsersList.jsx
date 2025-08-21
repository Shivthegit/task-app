import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Button,
  Snackbar,
  Alert,
  IconButton, // Import IconButton for the edit icon
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit"; // Import the Edit icon
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, addUsers, updateUsers } from "../features/UsersSlice"; // Import updateUsers
import AddUsersForm from "./AddUsersForm";

const UsersList = () => {
  const dispatch = useDispatch();
  const usersList = useSelector((state) => state.usersData.list);

  const [searchTerm, setSearchTerm] = useState("");
  const [openDrawer, setOpenDrawer] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [formKey, setFormKey] = useState(0); // ✅ for remounting AddUsersForm
  const [editingUser, setEditingUser] = useState(null); // New state for user being edited
  const [snackbarMessage, setSnackbarMessage] = useState(""); // New state for snackbar message
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // New state for snackbar severity

  const loadUsers = useCallback(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  // 🔄 Reset the form key every time drawer opens or editingUser changes
  useEffect(() => {
    if (openDrawer) {
      setFormKey(Date.now()); // force remount
    }
  }, [openDrawer, editingUser]);

  const handleCreateUser = async (formData) => {
    try {
      await dispatch(addUsers(formData)).unwrap();
      setSnackbarMessage("✅ User added successfully!");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
      loadUsers();
      setOpenDrawer(false);
    } catch (error) {
      console.error("Error adding user:", error);
      setSnackbarMessage("❌ Error adding user.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setOpenDrawer(true);
  };

  const handleUpdateUser = async (formData) => {
      console.log("editingUser before update:", editingUser);
  console.log("UserId being sent:", editingUser?.UserId);
    try {
      await dispatch(
        updateUsers({ UserId: Number(editingUser.UserId), userData: formData })
      ).unwrap();
      setSnackbarMessage("✅ User updated successfully!");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
      loadUsers();
      setOpenDrawer(false);
      setEditingUser(null); // Clear editing user after update
    } catch (error) {
      console.error("Error updating user:", error);
      setSnackbarMessage("❌ Error updating user.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleCloseDrawer = () => {
    setOpenDrawer(false);
    setEditingUser(null); // Clear editing user when drawer closes
  };

  const filteredUsers = usersList.filter((user) =>
    [
      user.UserId,
      user.UserName,
      user.FirstName,
      user.LastName,
      user.EmailId,
      user.Department,
      user.Role,
    ]
      .filter(Boolean)
      .some((field) => field.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <Box p={4}>
      <Box
        mb={2}
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
      >
        <TextField
          placeholder="Search by User ID, Name, Email..."
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ width: 300 }}
        />
        <Button
          variant="contained"
          onClick={() => {
            setEditingUser(null); // Ensure no user is being edited when adding
            setOpenDrawer(true);
          }}
        >
          + ADD USERS
        </Button>
      </Box>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ background: "#f5f5f5" }}>
            <TableRow>
              <TableCell>
                <strong>User ID</strong>
              </TableCell>
              <TableCell>
                <strong>Username</strong>
              </TableCell>
              <TableCell>
                <strong>First Name</strong>
              </TableCell>
              <TableCell>
                <strong>Last Name</strong>
              </TableCell>
              <TableCell>
                <strong>Email</strong>
              </TableCell>
              <TableCell>
                <strong>Mobile</strong>
              </TableCell>
              <TableCell>
                <strong>Department</strong>
              </TableCell>
              <TableCell>
                <strong>Role</strong>
              </TableCell>
              <TableCell>
                <strong>Created On</strong>
              </TableCell>
              <TableCell>
                <strong>Is Live</strong>
              </TableCell>
              <TableCell>
                <strong>Actions</strong>
              </TableCell>{" "}
              {/* New column for actions */}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <TableRow key={user._id || user.UserId}>
                  <TableCell>{user.UserId}</TableCell>
                  <TableCell>{user.UserName}</TableCell>
                  <TableCell>{user.FirstName}</TableCell>
                  <TableCell>{user.LastName}</TableCell>
                  <TableCell>{user.EmailId}</TableCell>
                  <TableCell>{user.Mobile}</TableCell>
                  <TableCell>{user.Department}</TableCell>
                  <TableCell>{user.Role}</TableCell>
                  <TableCell>
                    {user.Createdon
                      ? new Date(user.Createdon).toLocaleString()
                      : ""}
                  </TableCell>
                  <TableCell>{user.Islive ? "Yes" : "No"}</TableCell>
                  <TableCell>
                    <IconButton
                      aria-label="edit"
                      onClick={() => handleEditUser(user)}
                    >
                      <EditIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={11} align="center">
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <AddUsersForm
        key={formKey} // ✅ Ensures fresh UserId each time
        open={openDrawer}
        onClose={handleCloseDrawer} // Use the new close handler
        onSubmit={editingUser ? handleUpdateUser : handleCreateUser} // Conditional onSubmit
        initialData={editingUser} // Pass initial data for editing
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert
          severity={snackbarSeverity}
          onClose={() => setSnackbarOpen(false)}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default UsersList;