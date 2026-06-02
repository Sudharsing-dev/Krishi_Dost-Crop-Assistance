import { useEffect, useState } from "react";
import AdminService from "../services/AdminService";
import FeeService from "../services/FeeService";
import StudentFeeCard from "../components/StudentFeeCard";

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);

      const studentsRes = await AdminService.getAllStudents();
      const feesRes = await FeeService.getAllFees();

      setStudents(studentsRes.data || []);
      setFees(feesRes.data || []);
    } catch (err) {
      console.error("Error loading admin data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return <h2 style={{ color: "white" }}>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "white" }}>Admin Dashboard</h1>

      {/* STUDENTS */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {students.map((stu) => (
          <StudentFeeCard
            key={stu.id}
            student={stu}
            onRefresh={loadData}
          />
        ))}
      </div>

      {/* FEES */}
      <h2 style={{ color: "white", marginTop: "30px" }}>Fees</h2>

      {fees.length === 0 ? (
        <p style={{ color: "gray" }}>No fees generated</p>
      ) : (
        fees.map((fee) => (
          <div
            key={fee.id}
            style={{
              background: "#1e293b",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "8px",
              color: "white",
            }}
          >
            <strong>{fee.studentName}</strong> <br />
            Total: ₹{fee.totalFee} <br />
            Pending: ₹{fee.pendingAmount}
          </div>
        ))
      )}
    </div>
  );
};

export default AdminDashboard;
