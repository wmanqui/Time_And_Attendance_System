import api from "@/lib/axios";

/**
 * 📊 Obtener resumen RRHH
 */
export const getDailySummary =
async () => {

  const response =
    await api.get(
      "/rrhh/daily"
    );

  return response.data.data;
};