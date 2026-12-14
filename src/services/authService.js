
import api, {
    setAccessToken,
    clearAccessToken,
    refreshAccessToken,
} from "./api";

export const registerSeller = async (data) => {
    const response = await api.post("/auth/register/seller", data);
    return response.data;
};

export const registerCollector = async (data) => {
    const response = await api.post("/auth/register/collector", data);
    return response.data;
};

export const registerUser = async (accountType, data) => {
    if (accountType === "Seller") {
        return await registerSeller(data);
    }

    if (accountType === "Collector") {
        return await registerCollector(data);
    }

    throw new Error("Invalid account type");
};

export const login = async (data) => {
    const response = await api.post("/auth/login", data);

    setAccessToken(response.data.accessToken);

    return response.data;
};

export const refreshToken = async () => {
    const result = await refreshAccessToken();

    return result;
};

export const logout = async () => {
    try {
        await api.post("/auth/logout");
    } finally {
        clearAccessToken();
    }
};
