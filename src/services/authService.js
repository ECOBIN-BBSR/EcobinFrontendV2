
import api, {
  setAccessToken,
  clearAccessToken,
} from "./api";

export const registerSeller = async (data) => {
  const response = await api.post("/auth/register/seller", data);
  return response.data;
};

export const registerCollector = async (data) => {
  const response = await api.post("/auth/register/collector", data);
  return response.data;
};

export const login = async (data) => {
  const response = await api.post("/auth/login", data);

  setAccessToken(response.data.accessToken);

  return response.data;
};

export const refreshToken = async () => {
  const response = await api.post("/auth/refresh");

  setAccessToken(response.data.accessToken);

  return response.data;
};

export const logout = async () => {
  try {
    await api.post("/auth/logout");
  } finally {
    clearAccessToken();
  }
};
