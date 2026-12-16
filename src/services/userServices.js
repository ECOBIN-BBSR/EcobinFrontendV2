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


export const getUsersByIds = async (userIds) => {
    const response = await api.post("/users/by-ids", {
        userIds
    });
    return response.data;
};

export const updateUserStatus = async (userId, userStatus) => {
    const response = await api.patch(
        `/users/${userId}/status`,
        { userStatus }
    );
    return response.data;
};