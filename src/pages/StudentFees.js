
import React, { useEffect, useState } from "react";
import { getStudentFees, getPendingFees } from "../services/StudentService";
import PaymentService from "../services/PaymentService";
import {
    Box, Typography, Paper, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Chip, TextField, Button, Alert, CircularProgress, Grid
} from "@mui/material";

const StudentFees = () => {
    const [fees, setFees] = useState([]);
    const [summary, setSummary] = useState({ totalFee: 0, paidAmount: 0, pendingAmount: 0, penaltyAmount: 0 });
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: "", text: "" });

    const fetchData = () => {
        setLoading(true);
        Promise.all([getStudentFees(), getPendingFees()])
            .then(([feeRes, pendingRes]) => {
                setFees(feeRes.data || []);
                setSummary(pendingRes.data || { totalFee: 0, paidAmount: 0, pendingAmount: 0, penaltyAmount: 0 });
            })
            .catch(err => {
                console.error(err);
                setMessage({ type: "error", text: "ADMIN HAS NOT GENERATED A FEE FOR YOU" });
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handlePay = () => {
        if (!amount || amount <= 0) {
            setMessage({ type: "error", text: "Invalid Amount" });
            return;
        }
        PaymentService.payFee(amount)
            .then(() => {
                setMessage({ type: "success", text: "Payment Successful!" });
                setAmount("");
                // Refresh data instead of page reload
                setTimeout(fetchData, 1500);
            })
            .catch(err => setMessage({ type: "error", text: "Payment Failed" }));
    };

    if (loading) return <CircularProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>Fee Details & Payment</Typography>
            {message.text && <Alert severity={message.type} sx={{ mb: 2 }}>{message.text}</Alert>}

            <Grid container spacing={4}>
                {/* LEFT: FEE COMPONENTS */}
                <Grid item xs={12} md={7}>
                    <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                        <Table>
                            <TableHead sx={{ backgroundColor: "#f8f9fa" }}>
                                <TableRow>
                                    <TableCell><strong>Component</strong></TableCell>
                                    <TableCell align="right"><strong>Amount (₹)</strong></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {fees.length > 0 ? fees.map((f) => (
                                    <TableRow key={f.id} sx={{ "&:hover": { backgroundColor: "#f1f3f5" } }}>
                                        <TableCell>{(f.feeType || "Miscellaneous").toUpperCase()}</TableCell>
                                        <TableCell align="right">{f.amount?.toLocaleString()}</TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow><TableCell colSpan={2} align="center">No Fees Found</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Grid>

                {/* RIGHT: PAYMENT STATUS & FORM */}
                <Grid item xs={12} md={5}>
                    <Paper elevation={3} sx={{ p: 4, borderRadius: 3, textAlign: "center" }}>
                        <Typography variant="h6" color="text.secondary" gutterBottom>Payment Status</Typography>

                        <Box sx={{ mb: 4, mt: 2 }}>
                            <Chip
                                label={`Pending: ₹${summary.pendingAmount?.toLocaleString()}`}
                                color="error"
                                sx={{
                                    height: 48,
                                    px: 2,
                                    fontSize: "1.3rem",
                                    fontWeight: "bold",
                                    backgroundColor: summary.pendingAmount > 0 ? "#d32f2f" : "#2e7d32"
                                }}
                            />
                        </Box>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 4, textAlign: 'left', px: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                <Typography color="text.secondary">Due Date:</Typography>
                                <Typography fontWeight="bold" color={new Date(summary.dueDate) < new Date() ? "error.main" : "text.primary"}>
                                    {summary.dueDate ? new Date(summary.dueDate).toLocaleDateString() : "N/A"}
                                </Typography>
                            </Box>
                            {summary.pendingAmount > 0 && new Date(summary.dueDate) < new Date() && (
                                <Alert severity="error" sx={{ mb: 2, py: 0 }}>
                                    Payment Overdue!
                                </Alert>
                            )}
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography color="text.secondary">Total Fee:</Typography>
                                <Typography fontWeight="bold">₹{summary.totalFee?.toLocaleString()}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography color="text.secondary">Paid Amount:</Typography>
                                <Typography fontWeight="bold" color="success.main">₹{summary.paidAmount?.toLocaleString()}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1, borderTop: "1px solid #eee" }}>
                                <Typography fontWeight="bold">Balance:</Typography>
                                <Typography fontWeight="bold" color="error.main">₹{summary.pendingAmount?.toLocaleString()}</Typography>
                            </Box>
                        </Box>

                        <Typography variant="subtitle1" fontWeight="medium" gutterBottom>Make a Payment</Typography>

                        <TextField
                            label="Enter Amount"
                            type="number"
                            fullWidth
                            variant="outlined"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            sx={{ mb: 3 }}
                            InputProps={{
                                startAdornment: <Typography sx={{ mr: 1, color: "text.secondary" }}>₹</Typography>,
                            }}
                        />
                        <Button
                            variant="contained"
                            fullWidth
                            size="large"
                            onClick={handlePay}
                            disabled={!amount || amount <= 0}
                            sx={{
                                py: 1.5,
                                borderRadius: 2,
                                fontWeight: "bold",
                                textTransform: "none",
                                fontSize: "1.1rem"
                            }}
                        >
                            PAY NOW
                        </Button>
                    </Paper>
                </Grid>
            </Grid>
        </Box >
    );
};

export default StudentFees;
