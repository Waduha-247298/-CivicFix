import axios from "axios";
const API = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL
});
API.interceptors.request.use((config) => {
    if (!(config.data instanceof FormData)) {
        config.headers["Content-Type"] = "application/json";
    }
    return config;
});
export default API;
