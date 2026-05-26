"use client";

/* ========================================================= */
/* 📦 IMPORTS */
/* ========================================================= */

import {
  useEffect,
  useState,
} from "react";

/**
 * 🚀 Router
 */
import { useRouter }
from "next/navigation";

/**
 * 🌐 Servicio attendances admin
 */
import {
  getAllAttendances,
} from "@/services/adminAttendance.service";

/* ========================================================= */
/* 📊 PAGE */
/* ========================================================= */

export default function AdminAttendancesPage() {

  /* ======================================================= */
  /* 🚀 ROUTER */
  /* ======================================================= */

  const router = useRouter();

  /* ======================================================= */
  /* 📊 STATE */
  /* ======================================================= */

  const [
    attendances,
    setAttendances,
  ] = useState<any[]>([]);

  /* ======================================================= */
  /* ⏳ LOADING */
  /* ======================================================= */

  const [
    loading,
    setLoading,
  ] = useState(true);

  /* ======================================================= */
  /* 🔄 LOAD DATA */
  /* ======================================================= */

  const loadAttendances =
    async () => {

      try {

        /**
         * 🌐 Backend request
         */
        const data =
          await getAllAttendances();

        /**
         * 💾 Save state
         */
        setAttendances(
          data.data
        );

      } catch (error) {

        console.error(error);
      }

      setLoading(false);
    };

  /* ======================================================= */
  /* 🚀 INITIAL LOAD */
  /* ======================================================= */

  useEffect(() => {

    loadAttendances();

  }, []);

  /* ======================================================= */
  /* ⏳ LOADING SCREEN */
  /* ======================================================= */

  if (loading) {

    return (

      <main
        className="
          min-h-screen
          flex
          items-center
          justify-center
        "
      >
        <p>
          Cargando asistencias...
        </p>
      </main>
    );
  }

  /* ======================================================= */
  /* 🎨 UI */
  /* ======================================================= */

  return (

    <main
      className="
        min-h-screen
        bg-gray-100
        p-10
      "
    >

      {/* ================================================= */}
      {/* 🏷️ HEADER */}
      {/* ================================================= */}

      <div
        className="
          flex
          justify-between
          items-center
          mb-8
        "
      >

        <h1
          className="
            text-3xl
            font-bold
          "
        >
          Asistencias globales
        </h1>

        {/* 🔙 VOLVER */}
        <button

          onClick={() =>
            router.push("/")
          }

          className="
            bg-gray-700
            hover:bg-gray-800
            text-white
            px-5
            py-3
            rounded-xl
            transition
          "
        >
          Volver
        </button>

      </div>

      {/* ================================================= */}
      {/* 📊 TABLA */}
      {/* ================================================= */}

      <div
        className="
          bg-white
          rounded-2xl
          shadow-lg
          overflow-x-auto
        "
      >

        <table
          className="
            w-full
          "
        >

          {/* ============================================= */}
          {/* 🏷️ HEADER */}
          {/* ============================================= */}

          <thead>

            <tr
              className="
                bg-gray-200
              "
            >

              <th className="p-4 text-left">
                Empleado
              </th>

              <th className="p-4 text-left">
                Puesto
              </th>

              <th className="p-4 text-left">
                Fecha
              </th>

              <th className="p-4 text-left">
                Entrada
              </th>

              <th className="p-4 text-left">
                Salida
              </th>

              <th className="p-4 text-left">
                Minutos
              </th>

            </tr>

          </thead>

          {/* ============================================= */}
          {/* 📄 BODY */}
          {/* ============================================= */}

          <tbody>

            {
              attendances.map(
                (attendance) => {

                  /**
                   * 📅 Fecha entrada
                   */
                  const checkInDate =
                    new Date(
                      attendance.checkIn
                    );

                  /**
                   * 🔴 Fecha salida
                   */
                  const checkOutDate =
                    attendance.checkOut
                      ? new Date(
                          attendance.checkOut
                        )
                      : null;

                  return (

                    <tr
                      key={attendance.id}
                      className="
                        border-t
                      "
                    >

                      {/* 👤 EMPLEADO */}
                      <td className="p-4">

                        {
                          attendance.user
                            ?.employee
                            ?.name
                        }

                      </td>

                      {/* 💼 PUESTO */}
                      <td className="p-4">

                        {
                          attendance.user
                            ?.employee
                            ?.position
                        }

                      </td>

                      {/* 📅 FECHA */}
                      <td className="p-4">

                        {
                          checkInDate
                            .toLocaleDateString(
                              "es-AR"
                            )
                        }

                      </td>

                      {/* 🟢 ENTRADA */}
                      <td className="p-4">

                        {
                          checkInDate
                            .toLocaleTimeString(
                              "es-AR",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )
                        }

                      </td>

                      {/* 🔴 SALIDA */}
                      <td className="p-4">

                        {
                          checkOutDate
                            ? checkOutDate
                                .toLocaleTimeString(
                                  "es-AR",
                                  {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  }
                                )
                            : "Trabajando"
                        }

                      </td>

                      {/* ⏱ MINUTOS */}
                      <td className="p-4">

                        {
                          attendance.workedMinutes
                            ?? "-"
                        }

                      </td>

                    </tr>
                  );
                }
              )
            }

          </tbody>

        </table>

      </div>

    </main>
  );
}