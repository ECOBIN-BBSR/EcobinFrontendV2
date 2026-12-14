import api from "./api";

export const getMyProfile = async () => {
  const response = await api.get("/users/me");
  return response.data;
};

export const getAllCollectors = async () => {
    const response = await api.get("/users/collectors");
    return response.data;
};

export const getAllUsers = async () =>{
  const response = await api.get("/users");
  return response.data;
}