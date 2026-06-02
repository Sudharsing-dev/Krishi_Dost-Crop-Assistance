import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminService from "../services/AdminService";
import {
  Box, Button, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, MenuItem
} from "@mui/material";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [quotas, setQuotas] = useState([]);

  const [open, setOpen] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: "", rollNumber: "", email: "", quotaId: "", department: "", year: "", course: "", mobileNumber: "", password: "" });

  const loadData = async () => {
    try {
      const s = await AdminService.getAllStudents();
      console.log("DEBUG: Students API Response:", s.data);
      setStudents(s.data);

      const q = await AdminService.getAllQuotas();
      console.log("DEBUG: Quotas API Response:", q.data);
      setQuotas(q.data);
    } catch (err) {
      console.error("Failed to load data", err);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleCreateStudent = async () => {
    if (!newStudent.quotaId) {
      alert("Please select a Quota");
      return;
    }
    try {
      await AdminService.createStudent(newStudent);
      setOpen(false);
      setNewStudent({ name: "", rollNumber: "", email: "", quotaId: "", department: "", year: "", course: "", mobileNumber: "", password: "" });
      alert("Student Created Successfully!");
      loadData();
    } catch (err) {
      alert("Failed to create student: " + (err.response?.data?.message || err.message));
      console.error(err);
    }
  };



  const handleDeleteStudent = async (studentId) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await AdminService.deleteStudent(studentId);
        alert("Student Deleted Successfully!");
        loadData();
      } catch (err) {
        alert("Failed to delete student: " + (err.response?.data?.message || err.message));
        console.error(err);
      }
    }
  };

  const handleSendReminders = async () => {
    try {
      await AdminService.sendFeeReminders();
      alert("Reminders sent successfully to students with upcoming or overdue fees!");
    } catch (err) {
      alert("Failed to send reminders: " + (err.response?.data?.message || err.message));
      console.error(err);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4">Admin Dashboard</Typography>
        <Box>
          <Button variant="outlined" color="warning" onClick={handleSendReminders} sx={{ mr: 2 }}>
            🔔 Send Reminders
          </Button>
          <Button variant="contained" onClick={() => setOpen(true)}>
            + Create Student
          </Button>
        </Box>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Roll Number</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((stu) => (
              <TableRow key={stu.id} sx={{ '&:hover': { bgcolor: '#f5f5f5' } }}>
                <TableCell>{stu.id}</TableCell>
                <TableCell>{stu.name}</TableCell>
                <TableCell>{stu.rollNumber}</TableCell>
                <TableCell align="center">
                  <Button
                    variant="contained"
                    size="small"
                    color="info"
                    sx={{ mr: 1 }}
                    onClick={() => navigate(`/admin/student-details/${stu.id}`)}
                  >
                    View
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    color="warning"
                    sx={{ mr: 1 }}
                    onClick={() => navigate(`/admin/generate-fee/${stu.id}`)}
                  >
                    Generate Fee
                  </Button>
                  <Button
                    variant="contained"
                    size="small"
                    color="error"
                    onClick={() => handleDeleteStudent(stu.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* CREATE STUDENT MODAL */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Create New Student</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense" label="Name" fullWidth
            value={newStudent.name}
            onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
          />
          <TextField
            margin="dense" label="Roll Number" fullWidth
            value={newStudent.rollNumber}
            onChange={(e) => {
              const val = e.target.value;
              setNewStudent({ ...newStudent, rollNumber: val, password: val });
            }}
          />
          <TextField
            margin="dense" label="Password" fullWidth
            type="password"
            value={newStudent.password}
            onChange={(e) => setNewStudent({ ...newStudent, password: e.target.value })}
            helperText="Defaults to Roll Number"
          />
          <TextField
            margin="dense" label="Email" fullWidth
            value={newStudent.email}
            onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
          />
          <TextField
            margin="dense" label="Department" fullWidth
            value={newStudent.department}
            onChange={(e) => setNewStudent({ ...newStudent, department: e.target.value })}
          />
          <TextField
            margin="dense" label="Year" fullWidth
            value={newStudent.year}
            onChange={(e) => setNewStudent({ ...newStudent, year: e.target.value })}
          />
          <TextField
            margin="dense" label="Course" fullWidth
            value={newStudent.course}
            onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })}
          />
          <TextField
            margin="dense" label="Phone Number" fullWidth
            value={newStudent.mobileNumber}
            onChange={(e) => setNewStudent({ ...newStudent, mobileNumber: e.target.value })}
          />
          <TextField
            select margin="dense" label="Quota" fullWidth
            value={newStudent.quotaId}
            onChange={(e) => setNewStudent({ ...newStudent, quotaId: e.target.value })}
          >
            {quotas && quotas.length > 0 ? (
              quotas.map((q) => (
                <MenuItem key={q.id} value={q.id}>{q.name}</MenuItem>
              ))
            ) : (
              <MenuItem disabled>No Quotas Available</MenuItem>
            )}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleCreateStudent} variant="contained">Create</Button>
        </DialogActions>
      </Dialog>


    </Box>
  );
};

export default AdminDashboard;
