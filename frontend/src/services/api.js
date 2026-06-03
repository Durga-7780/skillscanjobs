import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api"
});

export const uploadResume = async ({ file, userId }) => {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await api.post("/upload-resume", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return data;
};

export const analyzeResume = async (payload) => {
  const { data } = await api.post("/analyze", payload);
  return data;
};

export const matchResume = async (payload) => {
  const { data } = await api.post("/match", payload);
  return data;
};

export const atsScore = async (payload) => {
  const { data } = await api.post("/ats", payload);
  return data;
};

export const getRecommendations = async (userId) => {
  const { data } = await api.get("/recommendations");
  return data;
};

export const getHistory = async (userId) => {
  const { data } = await api.get("/history");
  return data;
};

export const getUploads = async () => {
  const { data } = await api.get("/uploads");
  return data;
};

export const getGovernanceView = async (role, view) => {
  const { data } = await api.get(`/governance/${role}/${view}`);
  return data;
};

export default api;
