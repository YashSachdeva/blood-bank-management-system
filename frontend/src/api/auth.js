import axios from "axios";

export const forgotPassword = async (email) => {
  const { data } = await axios.post("/api/auth/forgot-password", { email });
  return data;
};
