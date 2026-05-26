import api from "@/lib/axios";

import { LoginResponse }
from "@/types/auth.types";

/**
 * 🔐 Login usuario
 */
export const login = async (

  email: string,
  password: string

): Promise<LoginResponse> => {

  /**
   * 🌐 Request backend
   */
  const response = await api.post(
    "/auth/login",
    {
      email,
      password,
    }
  );

  return response.data;
};