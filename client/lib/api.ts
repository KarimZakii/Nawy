import axios from "axios";

const baseURL =
  typeof window === "undefined"
    ? process.env.API_URL_INTERNAL || "http://localhost:4000"
    : "http://localhost:4000";

export const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});
