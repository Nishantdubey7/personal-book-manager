"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import api from "@/lib/api";
import type { AuthResponseData, User, ApiResponse } from "@/types";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const fetchMe = useCallback(async () => {
    const token = Cookies.get("pbm_token");
    if (!token) {
      setIsLoading(false);
      return;
    }
    try {
      const res = await api.get<ApiResponse<{ user: User }>>("/auth/me");
      setUser(res.data.data.user);
    } catch {
      Cookies.remove("pbm_token");
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  const login = async (email: string, password: string) => {
    const res = await api.post<ApiResponse<AuthResponseData>>("/auth/login", {
      email,
      password,
    });
    const { user, token } = res.data.data;
    Cookies.set("pbm_token", token, { expires: 7, sameSite: "lax" });
    setUser(user);
    toast.success(`Welcome back, ${user.name.split(" ")[0]}`);
    router.push("/dashboard");
  };

  const register = async (name: string, email: string, password: string) => {
    const res = await api.post<ApiResponse<AuthResponseData>>("/auth/register", {
      name,
      email,
      password,
    });
    const { user, token } = res.data.data;
    Cookies.set("pbm_token", token, { expires: 7, sameSite: "lax" });
    setUser(user);
    toast.success(`Welcome to your library, ${user.name.split(" ")[0]}`);
    router.push("/dashboard");
  };

  const logout = () => {
    Cookies.remove("pbm_token");
    setUser(null);
    toast.success("Logged out successfully");
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
