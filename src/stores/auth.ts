import { defineStore } from "pinia";
import { ref } from "vue";
import api from "@/lib/axios";
import type { LoginPayload } from "@/types/auth";

export const useAuthStore = defineStore("auth", () => {
  const token = ref<string | null>(localStorage.getItem("token"));

  const isAuthenticated = () => !!token.value;

  const login = async (payload: LoginPayload) => {
    const { data } = await api.post<{ token: string }>("/login", payload);
    token.value = data.token;
    localStorage.setItem("token", data.token);
  };

  const logout = () => {
    token.value = null;
    localStorage.removeItem("token");
  };

  return { token, isAuthenticated, login, logout };
});
