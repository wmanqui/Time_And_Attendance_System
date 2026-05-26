/**
 * 👤 Usuario autenticado
 */
export interface AuthUser {

  id: number;

  name: string | null;

  email: string;

  role: string;
}

/**
 * 🔐 Respuesta login backend
 */
export interface LoginResponse {

  success: boolean;

  data: {

    user: AuthUser;

    token: string;
  };
}