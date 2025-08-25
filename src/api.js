import axios from "axios";

const api = axios.create({ baseURL: "/api" });

export const fetchAnalytics = () => api.get("/analytics");

export default api;