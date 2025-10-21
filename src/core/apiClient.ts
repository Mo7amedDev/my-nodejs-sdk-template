import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://api.example.com",
  headers: { "Content-Type": "application/json" }
});

export async function getResponse(prompt: string) {
  const res = await apiClient.post("/chat", { prompt });
  return res.data;
}
