import rateLimit from "express-rate-limit";

/**
 * 🚦 Limita cantidad de requests por IP
 * Evita ataques de spam o fuerza bruta
 */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP
  message: {
    success: false,
    message: "Demasiadas solicitudes, intenta más tarde",
  },
});