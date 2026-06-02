
import React, { useEffect, useState } from "react";
import { getStudentProfile, updateStudentProfile } from "../services/StudentService";
import {
    Box, Typography, Paper, Button, Dialog, DialogTitle, DialogContent,
    DialogActions, TextField, Alert, CircularProgress
} from "@mui/material";

const StudentProfile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Update State
    const [openUpdate, setOpenUpdate] = useState(false);
    const [updateData, setUpdateData] = useState({ department: "", year: "", mobileNumber: "", rollNumber: "" });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = () => {
        setLoading(true);
        getStudentProfile()
            .then(res => {
                setProfile(res.data);
                setUpdateData({
                    department: res.data.department || "",
                    year: res.data.year || "",
                    mobileNumber: res.data.mobileNumber || "",
                    rollNumber: res.data.rollNumber || "",
                    id: res.data.id // Store ID for update
                });
            })
            .catch(err => setError("Failed to load profile."))
            .finally(() => setLoading(false));
    };

    const handleUpdate = () => {
        updateStudentProfile({ ...profile, ...updateData })
            .then(res => {
                setProfile(res.data);
                setSuccess("Profile Updated!");
                setOpenUpdate(false);
            })
            .catch(err => setError("Failed to update profile."));
    };

    if (loading) return <CircularProgress />;
    if (!profile) return <Typography color="error">{error || "No Profile Data"}</Typography>;

    return (
        <Box sx={{ p: 3, maxWidth: 800, mx: "auto" }}>
            <Typography variant="h4" gutterBottom>My Profile</Typography>
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Paper sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Typography><strong>Name:</strong> {profile.name}</Typography>
                    <Typography><strong>Email:</strong> {profile.email}</Typography>
                    <Typography><strong>Roll Number:</strong> {profile.rollNumber}</Typography>
                    <Typography><strong>Department:</strong> {profile.department || "Not Set"}</Typography>
                    <Typography><strong>Year:</strong> {profile.year || "Not Set"}</Typography>
                    <Typography><strong>Course:</strong> {profile.course || "Not Set"}</Typography>
                    <Typography><strong>Phone:</strong> {profile.mobileNumber || "Not Set"}</Typography>

                    <Button variant="contained" onClick={() => setOpenUpdate(true)} sx={{ mt: 2, alignSelf: 'start' }}>
                        Edit Profile
                    </Button>
                </Box>
            </Paper>

            <Dialog open={openUpdate} onClose={() => setOpenUpdate(false)}>
                <DialogTitle>Edit Profile</DialogTitle>
                <DialogContent>
                    <TextField
                        margin="dense" label="Roll Number" fullWidth
                        value={updateData.rollNumber}
                        onChange={(e) => setUpdateData({ ...updateData, rollNumber: e.target.value })}
                    />
                    <TextField
                        margin="dense" label="Department" fullWidth
                        value={updateData.department}
                        onChange={(e) => setUpdateData({ ...updateData, department: e.target.value })}
                    />
                    <TextField
                        margin="dense" label="Year" fullWidth
                        value={updateData.year}
                        onChange={(e) => setUpdateData({ ...updateData, year: e.target.value })}
                    />
                    <TextField
                        margin="dense" label="Phone Number" fullWidth
                        value={updateData.mobileNumber}
                        onChange={(e) => setUpdateData({ ...updateData, mobileNumber: e.target.value })}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenUpdate(false)}>Cancel</Button>
                    <Button onClick={handleUpdate} variant="contained">Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default StudentProfile;
