import api from "../api/axiosConfig";
import AuthService from "./AuthService";

// 🔥 FUNCTION ah vechuko (DON'T CALL IMMEDIATELY)
const getStudentId = () => AuthService.getUserId();

export const getStudentProfile = () =>
  api.get(`/api/student/profile`);

export const getStudentFees = () =>
  api.get(`/api/student/fees`);

export const getPendingFees = () =>
  api.get(`/api/student/fees/pending`);

export const updateStudentProfile = (data) => {
  return api.put(`/api/student/profile`, data);
}
