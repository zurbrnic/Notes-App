import axios from "axios";

const apiRequest = axios.create({
    // baseURL: "http://localhost:3000/api",
    // baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
    baseURL: "/api",
    withCredentials: true,
})

export default apiRequest