import api from "@/lib/axios";

/* ================================================= */
/* 🟢 CHECK-IN */
/* ================================================= */

/**
 * 🟢 Registrar entrada
 */
export const checkIn = async () => {

  const response = await api.post(
    "/attendance/check-in"
  );

  return response.data;
};

/* ================================================= */
/* 🔴 CHECK-OUT */
/* ================================================= */

/**
 * 🔴 Registrar salida
 *
 * ⚠️ IMPORTANTE:
 * Ya NO enviamos attendanceId
 *
 * El backend:
 * ✅ busca attendance activa
 * ✅ la cierra automáticamente
 */
export const checkOut = async () => {

  const response = await api.post(
    "/attendance/check-out"
  );

  return response.data;
};

/* ================================================= */
/* 📄 HISTORIAL */
/* ================================================= */

/**
 * 📄 Obtener historial del usuario
 */
export const getMyAttendance = async (
  userId: number
) => {

  const response = await api.get(
    `/attendance/user/${userId}`
  );

  return response.data;
};

/* ================================================= */
/* 🟢 ATTENDANCE ABIERTA */
/* ================================================= */

/**
 * 🟢 Obtener attendance activa
 *
 * Devuelve:
 * ✅ attendance abierta
 * ❌ null si no existe
 */
export const getOpenAttendance =
  async () => {

    const response =
      await api.get(
        "/attendance/me/open"
      );

    return response.data;
};