
import apiClient from "@/config/APIClient";
import type RegisterData from "@/models/RegisterData";

//resister function
export const registerUser = async (data: RegisterData) => {
  const response = await apiClient.post("/auth/register", data);
  return response.data;
};

//login

//
