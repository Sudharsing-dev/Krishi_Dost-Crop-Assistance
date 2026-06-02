import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AdminService from "../services/AdminService";
import {
    Box, Button, Typography, Paper, TextField
} from "@mui/material";

const PayFee = () => {
    const { studentId } = useParams();
    const navigate = useNavigate();

    const [feeDetails, setFeeDetails] = useState(null);
    const [paymentAmount, setPaymentAmount] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchFee = async () => {
        try {
            const res = await AdminService.getFeeByStudentId(studentId);
            console.log("Fee Response:", res.data);
            setFeeDetails(res.data);
        } catch (err) {
            console.error("Error fetching fee details", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFee();
    }, [studentId]);

    const handlePayment = async () => {
        if (!paymentAmount || paymentAmount <= 0) {
            alert("Enter a valid payment amount");
            return;
        }

        if (paymentAmount > feeDetails.pendingAmount) {
            alert("Payment exceeds remaining amount");
            return;
        }

        try {
            await AdminService.payFee(feeDetails.id, {
                amount: Number(paymentAmount)
            });

            alert("Payment Successful");
            setPaymentAmount("");
            fetchFee(); // Refresh instead of reload
        } catch (err) {
            console.error(err);
            alert("Payment Failed");
        }
    };

    if (loading) return <Typography>Loading...</Typography>;
    if (!feeDetails) return <Typography>No Fee Details Found</Typography>;

    const status =
        feeDetails.pendingAmount === 0
            ? "PAID"
            : feeDetails.paidAmount > 0
                ? "PARTIAL"
                : "DUE";

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
                Pay Fee
            </Typography>

            {/* Fee Summary */}
            <Paper sx={{ p: 3, mb: 3 }}>
                <Typography variant="h6">Fee Summary</Typography>

                <Typography>Total Amount: {feeDetails.totalFee}</Typography>
                <Typography>Paid Amount: {feeDetails.paidAmount}</Typography>
                <Typography>Remaining Amount: {feeDetails.pendingAmount}</Typography>
                <Typography>Status: {status}</Typography>
            </Paper>

            {/* Payment Box */}
            <Paper sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>
                    Make Payment
                </Typography>

                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                    <TextField
                        label="Amount"
                        type="number"
                        value={paymentAmount}
                        onChange={(e) => setPaymentAmount(e.target.value)}
                        disabled={feeDetails.pendingAmount === 0}
                    />

                    <Button
                        variant="contained"
                        onClick={handlePayment}
                        disabled={feeDetails.pendingAmount === 0}
                    >
                        Pay Now
                    </Button>

                    <Button variant="outlined" onClick={() => navigate(-1)}>
                        Back
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
};

export default PayFee;
