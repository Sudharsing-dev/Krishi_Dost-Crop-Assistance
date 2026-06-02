
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AdminService from "../services/AdminService";
import { Box, Button, Typography, Paper, CircularProgress, TextField } from "@mui/material";

const GenerateFee = () => {
    const { studentId } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [dueDate, setDueDate] = useState(() => {
        const date = new Date();
        date.setDate(date.getDate() + 7);
        return date.toISOString().split('T')[0];
    });

    const handleGenerateFee = async () => {
        setLoading(true);
        setMessage("");
        try {
            await AdminService.generateFee(studentId, dueDate);
            setMessage("Fee Generated Successfully! Due Date: " + dueDate);
        } catch (err) {
            setMessage("Failed to generate fee: " + (err.response?.data || err.message));
        } finally {
            setLoading(false);
        }
    };


    return (
        <Box sx={{ p: 3, maxWidth: 600, mx: "auto" }}>
            <Paper sx={{ p: 4, textAlign: "center" }}>
                <Typography variant="h5" gutterBottom>
                    Generate Fee
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                    Student ID: {studentId}
                </Typography>

                <TextField
                    label="Due Date"
                    type="date"
                    fullWidth
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    sx={{ mb: 3, mt: 2 }}
                    InputLabelProps={{ shrink: true }}
                />

                {message && (
                    <Typography color={message.includes("Failed") ? "error" : "primary"} sx={{ mb: 2 }}>
                        {message}
                    </Typography>
                )}

                <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
                    <Button variant="outlined" onClick={() => navigate(-1)}>
                        Back
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleGenerateFee}
                        disabled={loading}
                    >
                        {loading ? <CircularProgress size={24} /> : "Generate Fee"}
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
};

export default GenerateFee;
