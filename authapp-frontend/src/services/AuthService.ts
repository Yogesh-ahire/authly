
import apiClient from "@/config/APIClient";
import type RegisterData from "@/models/RegisterData";
import type LoginData from "@/models/LoginData";
import type LoginResponceData from "@/models/LoginResponceData";
import type User from "@/models/User";
// type LoginData = {
//   email: string;
//   password: string;
// };

//resister function
export const registerUser = async (data: RegisterData) => {
  const response = await apiClient.post("/auth/register", data);
  return response.data;
};

//login
export const loginUser = async (data: LoginData) => {
  const response = await apiClient.post<LoginResponceData>("/auth/login", data);
  return response.data;
}

//LOGOUT
export const logoutUser = async () => {
  const responce  = await apiClient.post("/auth/logout");
  return responce.data;
}

//get currrent user
export const getCurrentUser = async (emailId: string)=>{
  const responce = await apiClient.get<User>(`/users/email/${emailId}`);
  return responce.data;
}