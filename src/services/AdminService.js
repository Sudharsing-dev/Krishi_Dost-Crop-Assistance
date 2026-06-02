import api from "../api/axiosConfig";

const AdminService = {

  // STUDENTS
  getAllStudents: () =>
    api.get("/api/admin/students"),

  createStudent: (studentData) =>
    api.post("/api/admin/students", studentData),

  getAllQuotas: () =>
    api.get("/api/admin/students/quotas"),

  deleteStudent: (studentId) =>
    api.delete(`/api/admin/students/${studentId}`),

  // FEES
  generateFee: (studentId, dueDate) =>
    api.post(`/api/admin/fees/generate/${studentId}`, null, { params: { dueDate } }),

  getAllFees: () =>
    api.get("/api/admin/fees"),

  getFeeByStudentId: (studentId) =>
    api.get(`/api/admin/fees/student/${studentId}`),

  payFee: (feeId, paymentData) =>
    api.put(`/api/admin/fees/pay/${feeId}`, paymentData),

  // PAYMENTS
  getAllPayments: () =>
    api.get("/api/admin/payments"),

  // REMINDERS
  sendFeeReminders: () =>
    api.post("/api/admin/fees/send-reminders"),
};

export default AdminService;
