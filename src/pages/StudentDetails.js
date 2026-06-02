
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AdminService from "../services/AdminService";
import { Box, Button, Typography, Paper, Grid, Divider } from "@mui/material";

const StudentDetails = () => {
    const { studentId } = useParams();
    const navigate = useNavigate();
    const [student, setStudent] = useState(null);

    useEffect(() => {
        const fetchStudent = async () => {
            try {
                const res = await AdminService.getAllStudents(); // Optimization: Should fetch by ID ideally
                const found = res.data.find(s => s.id.toString() === studentId);
                setStudent(found);
            } catch (err) {
                console.error("Error fetching student details", err);
            }
        };
        fetchStudent();
    }, [studentId]);

    if (!student) return <Typography sx={{ p: 3 }}>Loading or Student Not Found...</Typography>;

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4">Student Details</Typography>
                <Box>
                    <Button variant="contained" color="primary" sx={{ mr: 1 }} onClick={() => navigate(`/admin/generate-fee/${studentId}`)}>
                        Generate Fee
                    </Button>
                    <Button variant="contained" color="secondary" onClick={() => navigate(`/admin/pay-fee/${studentId}`)}>
                        Pay Fee
                    </Button>
                </Box>
            </Box>

            <Paper sx={{ p: 4 }}>
                <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                        <Typography variant="subtitle1"><strong>ID:</strong> {student.id}</Typography>
                        <Typography variant="subtitle1"><strong>Name:</strong> {student.name}</Typography>
                        <Typography variant="subtitle1"><strong>Roll Number:</strong> {student.rollNumber}</Typography>
                        <Typography variant="subtitle1"><strong>Email:</strong> {student.email || "N/A"}</Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography variant="subtitle1"><strong>Department:</strong> {student.department || "-"}</Typography>
                        <Typography variant="subtitle1"><strong>Year:</strong> {student.year || "-"}</Typography>
                        <Typography variant="subtitle1"><strong>Course:</strong> {student.course || "-"}</Typography>
                        <Typography variant="subtitle1"><strong>Phone:</strong> {student.mobileNumber || "-"}</Typography>
                        <Typography variant="subtitle1"><strong>Quota:</strong> {student.quotaName || "N/A"}</Typography>
                    </Grid>
                </Grid>

                <Box sx={{ mt: 4 }}>
                    <Button variant="outlined" onClick={() => navigate("/admin/dashboard")}>
                        Back to Dashboard
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
};

export default StudentDetails;
