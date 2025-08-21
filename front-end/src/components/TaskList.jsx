// ✅ Updated import
import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Tabs, Tab, Chip, IconButton, Button,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Dialog, DialogTitle, DialogContent, Menu, MenuItem, Drawer, Pagination,
  Divider, Stack
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PersonIcon from '@mui/icons-material/Person';
import CategoryIcon from '@mui/icons-material/Category';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import DescriptionIcon from '@mui/icons-material/Description';
import BusinessIcon from '@mui/icons-material/Business';
import EditIcon from '@mui/icons-material/Edit';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTaskList } from '../features/taskSlice';
import AddTaskForm from './AddTaskForm';
import UsersList from './UsersList';
import { useNavigate } from 'react-router-dom';

import Navbar from './Navbar';
import OverviewTab from './OverviewTab';

const TaskList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data: tasks = [], loading, error } = useSelector((state) => state.tasksData || {});

  const [open, setOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [activeTab, setActiveTab] = useState(0);
  const [selectedTask, setSelectedTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [anchorEl, setAnchorEl] = useState(null);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [userRole, setUserRole] = useState('');
  // ✅ New state to store the logged-in username
  const [loggedInUsername, setLoggedInUsername] = useState('');


  useEffect(() => {
    dispatch(fetchTaskList());

    // ✅ Normalize role to lowercase
    const role = localStorage.getItem('userRole')?.toLowerCase();
    setUserRole(role);

    // ✅ Get logged-in user details from localStorage
    const userString = localStorage.getItem('user');
    if (userString) {
      try {
        const user = JSON.parse(userString);
        setLoggedInUsername(user.name); // Assuming 'name' holds the username
      } catch (e) {
        console.error("Error parsing user from localStorage:", e);
      }
    }
  }, [dispatch]);

  const handleViewDetails = (taskId) => {
    const foundTask = tasks.find((t) => t.TaskId === taskId);
    setSelectedTask(foundTask);
    setOpen(true);
  };

  const getStatusChip = (status) => {
    switch ((status || '').toLowerCase()) {
      case 'open': return <Chip label="Open" color="primary" size="small" />;
      case 'closed': return <Chip label="Closed" sx={{ bgcolor: '#6c757d', color: 'white' }} size="small" />;
      case 'clarification': return <Chip label="Clarification" sx={{ bgcolor: '#a084ca', color: 'white' }} size="small" />;
      case 'pending': return <Chip label="Pending" sx={{ bgcolor: '#f0ad4e', color: 'white' }} size="small" />;
      case 'completed': return <Chip label="Completed" sx={{ bgcolor: '#198754', color: 'white' }} size="small" />;
      default: return <Chip label={status || 'Unknown'} size="small" />;
    }
  };

  const statusCounts = tasks.reduce((acc, task) => {
    const key = (task.Status || 'Unknown').toLowerCase();
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  const totalCount = tasks.length;

  const filteredTasks = tasks.filter(task =>
    (filter === 'All' || (task.Status || '').toLowerCase() === filter.toLowerCase()) &&
    (task.Subject?.toLowerCase().includes(searchTerm.toLowerCase()) || task.TaskId?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const tasksPerPage = 20;
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);
  const displayedTasks = filteredTasks.slice((currentPage - 1) * tasksPerPage, currentPage * tasksPerPage);

  const handleLogout = () => {
    setAnchorEl(null);
    setConfirmLogout(true);
  };

  const confirmLogoutYes = () => {
    setConfirmLogout(false);
    localStorage.removeItem('isLoggedIn'); // Clear login flag
    localStorage.removeItem('user');       // Clear user data
    localStorage.removeItem('userRole');    // Clear user role
    navigate('/');
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: darkMode ? '#121212' : '#f5f5f5', color: darkMode ? '#fff' : '#000', minHeight: '100vh' }}>
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        anchorEl={anchorEl}
        setAnchorEl={setAnchorEl}
        handleLogout={handleLogout}
      />

      <Box sx={{ bgcolor: 'white', px: 2, py: 1, borderBottom: '1px solid #ccc' }}>
        <Tabs
          value={activeTab}
          onChange={(e, val) => setActiveTab(val)}
          textColor="primary"
          indicatorColor="primary"
        >
          <Tab label="Overview" />
          <Tab label="Tasks" />
          {userRole === 'admin' && <Tab label="Users" />} {/* ✅ Only visible for lowercase 'admin' */}
        </Tabs>
      </Box>

      {activeTab === 0 && (
        <OverviewTab
          tasks={tasks}
          darkMode={darkMode}
          statusCounts={statusCounts}
          totalCount={totalCount}
          getStatusChip={getStatusChip}
        />
      )}

      {activeTab === 1 && (
        <>
          <Box sx={{ bgcolor: 'white', px: 2, py: 1, display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ccc' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              {['Open', 'Clarification', 'Completed', 'Closed', 'Pending', 'All'].map(label => (
                <Chip
                  key={label}
                  label={`${label} ${label === 'All' ? totalCount : (statusCounts[label.toLowerCase()] || 0)}`}

                  size="small"
                  sx={{
                    backgroundColor: label === 'Open' ? '#0d6efd'
                      : label === 'Clarification' ? '#a084ca'
                        : label === 'Completed' ? '#198754'
                          : label === 'Closed' ? '#6c757d'
                            : label === 'Pending' ? '#f0ad4e'
                              : '#000',
                    color: '#fff', fontWeight: 500, cursor: 'pointer'
                  }}
                  onClick={() => {
                    setFilter(label);
                    setCurrentPage(1);
                  }}
                />
              ))}
            </Box>
            <Box>
              <IconButton size="small" onClick={() => dispatch(fetchTaskList())}>
                <RefreshIcon color="error" />
              </IconButton>
              <Button variant="contained" sx={{ ml: 1 }} onClick={() => setDrawerOpen(true)}>
                + Create
              </Button>
            </Box>
          </Box>

          <Box sx={{ p: 3 }}>
            {displayedTasks.length === 0 ? (
              <Typography>No tasks available.</Typography>
            ) : (
              <>
                <TableContainer component={Paper}>
                  <Table size="small">
                    <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableRow>
                        <TableCell><strong>Task ID</strong></TableCell>
                        <TableCell><strong>Subject</strong></TableCell>
                        <TableCell><strong>Department</strong></TableCell>
                        <TableCell><strong>Assigned To</strong></TableCell>
                        <TableCell><strong>Category</strong></TableCell>
                        <TableCell><strong>Status</strong></TableCell>
                        <TableCell><strong>Created Date</strong></TableCell>
                        <TableCell><strong>Actions</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {displayedTasks.map(task => (
                        <TableRow key={task.TaskId}>
                          <TableCell>{task.TaskId}</TableCell>
                          <TableCell>{task.Subject || '-'}</TableCell>
                          <TableCell>{task.Department || '-'}</TableCell>
                          <TableCell>{task.AssignedTo || '-'}</TableCell>
                          <TableCell>{task.Category || '-'}</TableCell>
                          <TableCell>{getStatusChip(task.Status)}</TableCell>
                          <TableCell>{task.CreatedDate ? new Date(task.CreatedDate).toLocaleString() : '-'}</TableCell>
                          <TableCell>
                            <IconButton color="primary" onClick={() => handleViewDetails(task.TaskId)} title="View Task">
                              <VisibilityIcon />
                            </IconButton>
                            {/* ✅ Conditional rendering for Edit button */}
                            {loggedInUsername && loggedInUsername.toLowerCase() === (task.AssignedTo || '').toLowerCase() && (
                              <IconButton color="secondary" onClick={() => {
                                setSelectedTask(task);
                                setDrawerOpen(true);
                              }} title="Edit Task">
                                <EditIcon />
                              </IconButton>
                            )}
                          </TableCell>

                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                  <Pagination count={totalPages} page={currentPage} onChange={(e, val) => setCurrentPage(val)} color="primary" />
                </Box>
              </>
            )}
          </Box>
        </>
      )}

      {activeTab === 2 && userRole === 'admin' && (
        <UsersList />
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">

        <DialogContent>
          {selectedTask ? (
            <Stack spacing={2} sx={{ p: 1.5 }}>
              <Box display="flex" alignItems="center" gap={1}>
                <AssignmentIcon color="primary" />
                <Typography variant="h6" fontWeight="bold">Task Summary</Typography>
              </Box>

              <Divider />

              <Typography><strong>Task ID:</strong> {selectedTask.TaskId}</Typography>
              <Typography><strong>Subject:</strong> {selectedTask.Subject}</Typography>

              {selectedTask.Description && (
                <Box>
                  <Typography fontWeight="bold" mb={0.5}>
                    <DescriptionIcon fontSize="small" sx={{ verticalAlign: "middle", mr: 0.5 }} />
                    Description:
                  </Typography>
                  <Typography>{selectedTask.Description}</Typography>
                </Box>
              )}

              <Typography>
                <BusinessIcon fontSize="small" sx={{ mr: 1, verticalAlign: "middle" }} />
                <strong>Department:</strong> {selectedTask.Department}
              </Typography>

              <Typography>
                <CategoryIcon fontSize="small" sx={{ mr: 1, verticalAlign: "middle" }} />
                <strong>Category:</strong> {selectedTask.Category}
              </Typography>

              <Typography>
                <PriorityHighIcon fontSize="small" sx={{ mr: 1, verticalAlign: "middle" }} />
                <strong>Priority:</strong> {selectedTask.Priority}
              </Typography>

              <Typography>
                <HourglassEmptyIcon fontSize="small" sx={{ mr: 1, verticalAlign: "middle" }} />
                <strong>Status:</strong> {selectedTask.Status}
              </Typography>

              <Typography>
                <PersonIcon fontSize="small" sx={{ mr: 1, verticalAlign: "middle" }} />
                <strong>Assigned To:</strong> {selectedTask.AssignedTo}
              </Typography>

              <Typography>
                <CalendarTodayIcon fontSize="small" sx={{ mr: 1, verticalAlign: "middle" }} />
                <strong>Created Date:</strong> {new Date(selectedTask.CreatedDate).toLocaleString()}
              </Typography>
            </Stack>
          ) : (
            <Typography>Loading task details...</Typography>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={confirmLogout} onClose={() => setConfirmLogout(false)}>
        <DialogTitle>Confirm Logout</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to logout?</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 2 }}>
            <Button onClick={() => setConfirmLogout(false)}>Cancel</Button>
            <Button variant="contained" color="error" onClick={confirmLogoutYes}>Logout</Button>
          </Box>
        </DialogContent>
      </Dialog>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedTask(null); // ✅ Clear task after closing
        }}
        PaperProps={{ sx: { width: 500 } }}
      >
        <AddTaskForm
          onCloseDrawer={() => {
            setDrawerOpen(false);
            setSelectedTask(null); // ✅ Clear task after saving/cancel
          }}
          existingTask={selectedTask} // ✅ Pass the task for editing
        />
      </Drawer>

    </Box>
  );
};
export default TaskList;