import api from "../api/axiosConfig";

const PaymentService = {
  payFee: (amount) => {
    return api.put(`/api/student/fees/pay`, { paidAmount: Number(amount) });
  },

  getPayments: () =>
    api.get(`/api/student/payments`)
};

export default PaymentService;
