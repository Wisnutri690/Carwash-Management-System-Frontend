import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use((config) => {
    const url = config.url || "";
    const isCustomerEndpoint =
      url.startsWith("/customer") ||
      url.startsWith("customer") ||
      url.startsWith("/payments/snap") ||
      url.startsWith("payments/snap");

    const customerToken = localStorage.getItem("customerToken");
    const adminToken = localStorage.getItem("token");

    const token = isCustomerEndpoint
      ? (customerToken || adminToken)
      : (adminToken || customerToken);

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
},
    (error) => {
        return Promise.reject(error);
    }
);

export default api;