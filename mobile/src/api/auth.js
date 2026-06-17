import { api } from "./config";

export async function signupUser(payload) {
  const response = await api.post("/auth/signup", payload);
  return response.data;
}

export async function loginUser(payload) {
  const response = await api.post("/auth/login", payload);
  return response.data;
}

export async function checkUsername(username) {
  const response = await api.get("/auth/check-username", {
    params: { username },
  });

  return response.data;
}