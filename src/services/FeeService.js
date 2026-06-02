import api from "../api/axiosConfig";

const FeeService = {

  generateFee: (studentId) =>
    api.post(`/admin/fees/generate/${studentId}`),

  getAllFees: () =>
    api.get("/admin/fees")
};

export default FeeService;
