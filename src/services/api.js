import axios from "axios";

let accessToken = null;
let refreshPromise = null;

// Store access token in memory
export const setAccessToken = (token) => {
    accessToken = token;
};

export const getAccessToken = () => accessToken;

// Clear access token
export const clearAccessToken = () => {
    accessToken = null;
};

// Axios instance
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    // headers: {
    //     "Content-Type": "application/json",
    // },
});

// Single shared refresh function
export const refreshAccessToken = () => {

    if (!refreshPromise) {

        refreshPromise = axios
            .post(
                `${api.defaults.baseURL}/auth/refresh`,
                {},
                { withCredentials: true }
            )
            .then((response) => {

                const newToken = response.data.accessToken;

                setAccessToken(newToken);

                return response.data;

            })
            .finally(() => {

                refreshPromise = null;

            });

    }

    return refreshPromise;
};

// Attach JWT to every API request
api.interceptors.request.use((config) => {

    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
});

// Automatically refresh expired access tokens
api.interceptors.response.use(
    (response) => response,

    async (error) => {

        const originalRequest = error.config;

        if (
            error.response?.status !== 401 ||
            !originalRequest ||
            originalRequest._retry ||
            originalRequest.url?.includes("/auth/")
        ) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {

            const result = await refreshAccessToken();

            originalRequest.headers.Authorization =
                `Bearer ${result.accessToken}`;

            return api(originalRequest);

        } catch (refreshError) {

            clearAccessToken();

            return Promise.reject(refreshError);

        }
    }
);

export default api;
