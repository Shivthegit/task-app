import React from 'react';
import {
  Box,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper
} from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import HourglassBottomIcon from '@mui/icons-material/HourglassBottom';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const OverviewTab = ({ tasks, darkMode, statusCounts, totalCount, getStatusChip }) => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>Overview</Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        {[
          { label: 'Total', icon: <AssignmentIcon />, color: '#0d6efd' },
          { label: 'Open', icon: <FolderOpenIcon />, color: '#0d6efd' },
          { label: 'Pending', icon: <HourglassBottomIcon />, color: '#f0ad4e' },
          { label: 'Clarification', icon: <HelpOutlineIcon />, color: '#a084ca' },
          { label: 'Completed', icon: <CheckCircleIcon />, color: '#198754' },
          { label: 'Closed', icon: <ErrorOutlineIcon />, color: '#6c757d' }
        ].map(({ label, icon, color }, i) => (
          <Box
            key={i}
            sx={{
              flex: '1 1 150px',
              bgcolor: darkMode ? '#1e1e1e' : color,
              color: '#fff',
              borderRadius: 2,
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 3,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: 6
              }
            }}
          >
            <Box sx={{ fontSize: 32 }}>{icon}</Box>
            <Typography variant="subtitle2" sx={{ mt: 1 }}>{label}</Typography>
            <Typography variant="h4">
              {label === 'Total' ? totalCount : statusCounts[label.toLowerCase()] || 0}
            </Typography>
          </Box>
        ))}
      </Box>

      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table size="small">
          <TableHead sx={{ backgroundColor: darkMode ? '#333' : '#f5f5f5' }}>
            <TableRow>
              <TableCell><strong>Task ID</strong></TableCell>
              <TableCell><strong>Subject</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Priority</strong></TableCell>
              <TableCell><strong>Created</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks.slice(0, 5).map((task) => (
              <TableRow key={task.TaskId}>
                <TableCell>{task.TaskId}</TableCell>
                <TableCell>{task.Subject || '-'}</TableCell>
                <TableCell>{getStatusChip(task.Status)}</TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        bgcolor:
                          task.Priority === 'High'
                            ? 'error.main'
                            : task.Priority === 'Medium'
                            ? 'warning.main'
                            : task.Priority === 'Low'
                            ? 'success.main'
                            : 'grey.500',
                      }}
                    />
                    <Typography variant="body2">
                      {task.Priority || 'N/A'}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  {task.CreatedDate ? new Date(task.CreatedDate).toLocaleString() : '-'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default OverviewTab;
