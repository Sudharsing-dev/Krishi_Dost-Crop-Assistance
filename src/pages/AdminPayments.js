import { useEffect, useState } from "react";
import AdminService from "../services/AdminService";
import {
  Box, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, CircularProgress
} from "@mui/material";

const AdminPayments = () => {
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    AdminService.getAllPayments().then(res => {
      const grouped = {};

      res.data.forEach(p => {
        if (!grouped[p.studentName]) {
          grouped[p.studentName] = {
            studentName: p.studentName,
            totalPaid: 0,
            paymentCount: 0,
            lastPaymentDate: p.date
          };
        }

        grouped[p.studentName].totalPaid += p.amountPaid;
        grouped[p.studentName].paymentCount += 1;

        if (new Date(p.date) > new Date(grouped[p.studentName].lastPaymentDate)) {
          grouped[p.studentName].lastPaymentDate = p.date;
        }
      });

      setSummary(Object.values(grouped));
    }).catch(err => {
      console.error("Failed to load payments", err);
    }).finally(() => {
      setLoading(false);
    });
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Payment Summary (Admin)
      </Typography>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell><strong>Student</strong></TableCell>
                <TableCell align="right"><strong>Total Paid (₹)</strong></TableCell>
                <TableCell align="center"><strong>No. of Payments</strong></TableCell>
                <TableCell align="right"><strong>Last Payment Date</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {summary.length > 0 ? (
                summary.map((s) => (
                  <TableRow key={s.studentName}>
                    <TableCell>{s.studentName}</TableCell>
                    <TableCell align="right">{s.totalPaid.toLocaleString()}</TableCell>
                    <TableCell align="center">{s.paymentCount}</TableCell>
                    <TableCell align="right">{new Date(s.lastPaymentDate).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} align="center">No Payments Found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default AdminPayments;
