import api from "@/lib/axios";

/* ========================================================= */
/* 📊 OBTENER TODAS LAS ASISTENCIAS */
/* ========================================================= */

export const getAllAttendances =
  async () => {

    /**
     * 🌐 Request backend
     */
    const response =
      await api.get(
        "/attendance"
      );

    return response.data;
  };