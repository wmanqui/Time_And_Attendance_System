"use client";



"use client";

/* ========================================================= */
/* 📄 DASHBOARD COMPONENT                                    */
/* ========================================================= */

/**
 * Dashboard principal del sistema
 * de fichaje.
 *
 * Responsabilidades:
 *
 * ✔ Mostrar usuario autenticado
 * ✔ Mostrar estado laboral actual
 * ✔ Ejecutar Check-In
 * ✔ Ejecutar Check-Out
 * ✔ Cargar asistencia activa
 * ✔ Mostrar panel administrador
 * ✔ Manejar navegación
 * ✔ Ejecutar logout
 *
 * Componentes utilizados:
 *
 * ✔ UserInfo
 * ✔ RRHHSummary
 *
 * Servicios:
 *
 * ✔ attendance.service
 * ✔ rrhh.service
 *
 * Flujo:
 *
 * AuthContext
 *      ↓
 * Dashboard
 *      ↓
 * Attendance API
 *      ↓
 * Actualización UI
 */













/* ========================================================= */
/* 📦 IMPORTS */
/* ========================================================= */

import {
  useEffect,
  useState,
} from "react";

/**
 * 📊 Tipado Attendance
 */

//Codigo para que el usuario vea sus fichadas
/*
import { Attendance }
from "@/types/attendance.types";
*/

/**
 * 🚀 Router de Next.js
 */
import { useRouter }
from "next/navigation";

/**
 * 🔐 Contexto global autenticación
 */
import { useAuth }
from "@/contexts/AuthContext";

/**
 * 🌐 Servicios Attendance
 */
import {
  checkIn,
  checkOut,
  getOpenAttendance,
  //getMyAttendance,    //Codigo para que el usuario vea sus fichadas
} from "@/services/attendance.service";



import RRHHSummary
from "./RRHHSummary";

import {
getDailySummary
}
from "@/services/rrhh.service";


import UserInfo
from "./UserInfo";


/* ========================================================= */
/* 📊 DASHBOARD */
/* ========================================================= */

export default function Dashboard() {

  /* ======================================================= */
  /* 🚀 ROUTER */
  /* ======================================================= */

  const router = useRouter();

  /* ======================================================= */
  /* 🔐 AUTH */
  /* ======================================================= */

  const {
    user,
    logout,
    authLoading,
  } = useAuth();

  /* ======================================================= */
  /* 📢 MENSAJES */
  /* ======================================================= */

  const [message, setMessage] =
    useState("");

  /* ======================================================= */
  /* 📊 HISTORIAL */
  /* ======================================================= */

  //Codigo para que el usuario vea sus fichadas
  /*
  const [
    attendances,
    setAttendances,
  ] = useState<Attendance[]>([]);
  */

  /* ======================================================= */
  /* 🟢 ESTADO */
  /* ======================================================= */

  const [
    hasOpenAttendance,
    setHasOpenAttendance,
  ] = useState(false);

  /* ======================================================= */
  /* ⏳ LOADING */
  /* ======================================================= */

  const [loading, setLoading] =
    useState(true);

 
  /* ======================================================= */
  /* 🔄 CARGAR DASHBOARD */
  /* ======================================================= */

  const loadDashboardData =
    async () => {

      try {

        /* ============================================= */
        /* 🟢 ATTENDANCE ABIERTA */
        /* ============================================= */

        const openAttendanceData =
          await getOpenAttendance();

        if (openAttendanceData.data) {

          setHasOpenAttendance(
            true
          );

        } else {

          setHasOpenAttendance(
            false
          );
        }

        /* ============================================= */
        /* 📊 HISTORIAL */
        /* ============================================= */
//Codigo para que el usuario vea sus fichadas
/*  
        if (!user) return;

        const attendanceHistory =
          await getMyAttendance(
            user.id
          );

        setAttendances(
          attendanceHistory.data
        );
*/
      } catch (error) {

        console.error(error);
      }

      setLoading(false);
    };

  /* ======================================================= */
  /* 🚀 CARGA INICIAL */
  /* ======================================================= */

  useEffect(() => {

  /**
   * ⏳ Esperar auth
   */
  if (authLoading) return;

  /**
   * ⚠️ Sin usuario
   */
  if (!user) return;

  /**
   * ✅ Cargar dashboard
   */
  loadDashboardData();

  }, [user, authLoading]);

  /* ======================================================= */
  /* 🟢 CHECK-IN */
  /* ======================================================= */

  const handleCheckIn =
    async () => {

      try {

        await checkIn();

        setMessage(
          "Check-In realizado"
        );

        await loadDashboardData();

      } catch (error) {

        console.error(error);

        setMessage(
          "Error al realizar check-in"
        );
      }
    };

  /* ======================================================= */
  /* 🔴 CHECK-OUT */
  /* ======================================================= */

  const handleCheckOut =
    async () => {

      try {

        await checkOut();

        setMessage(
          "Check-Out realizado"
        );

        await loadDashboardData();

      } catch (error) {

        console.error(error);

        setMessage(
          "Error al realizar check-out"
        );
      }
    };

  
  /* ======================================================= */
  /* 🚪 LOGOUT */
  /* ======================================================= */

  const handleLogout = () => {

    logout();

    router.push("/");
  };

  /* ======================================================= */
  /* ⏳ LOADING */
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
          Cargando dashboard...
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
        flex
        items-center
        justify-center
      "
    >

      {/* 📦 CARD */}
      <div
        className="
          bg-white
          p-10
          rounded-2xl
          shadow-lg
          w-[900px]
        "
      >

        {/* ================================================= */}
        {/* 🏷️ TÍTULO */}
        {/* ================================================= */}

        <h1
          className="
            text-3xl
            font-bold
            text-center
          "
        >
          Dashboard
        </h1>

        {/* ================================================= */}
        {/* 👤 USUARIO */}
        {/* ================================================= */}

        <div className="mt-6">

          <UserInfo
            user={user}
          />

          {/* ============================================= */}
          {/* 🛡️ PANEL ADMIN */}
          {/* ============================================= */}

          {
            user?.role === "admin" && (
              <div
                className="
                  mt-4
                  p-4
                  bg-blue-100
                  border
                  border-blue-300
                  rounded-xl
                "
              >

                {/* ========================================= */}
                {/* 🛡️ TÍTULO ADMIN */}
                {/* ========================================= */}

                <h2
                  className="
                    text-xl
                    font-bold
                    text-blue-900
                  "
                >
                  Panel Administrador
                </h2>

                <p
                  className="
                    mt-2
                    text-blue-800
                  "
                >
                  Acciones administrativas
                </p>

                {/* ========================================= */}
                {/* 🚀 BOTONES ADMIN */}
                {/* ========================================= */}

                <div
                  className="
                    mt-4
                    flex
                    flex-col
                    gap-3
                  "
                >

                  {/* 👨‍💼 Crear empleado */}
                  <button

                    onClick={() =>
                      router.push(
                        "/admin/employees/create"
                      )
                    }

                    className="
                      bg-blue-600
                      hover:bg-blue-700
                      text-white
                      p-3
                      rounded-lg
                      transition
                    "
                  >
                    Crear empleado
                  </button>

                  {/* 📊 Ver fichadas */}
                  <button

                    onClick={() =>
                      router.push(
                        "/admin/attendances"
                      )
                    }

                    className="
                      bg-purple-600
                      hover:bg-purple-700
                      text-white
                      p-3
                      rounded-lg
                      transition
                    "
                  >
                    Ver fichadas
                  </button>
                  {/* 👥 Ver empleados */}
                  <button

                    onClick={() =>
                      router.push(
                        "/admin/employees"
                      )
                    }

                    className="
                      bg-gray-700
                      hover:bg-gray-800
                      text-white
                      p-3
                      rounded-lg
                      transition
                    "
                  >
                    Ver empleados
                  </button>
                  {/* 📊 Panel RRHH */}
                  <button
                  onClick={() =>
                  router.push(
                  "/admin/rrhh"
                  )
                  }
                  className="
                  bg-green-700
                  hover:bg-green-800
                  text-white
                  p-3
                  rounded-lg
                  transition
                  "
                  >
                  Panel RRHH
                  </button>
                  {/* 🗓 Gestionar turnos */}
                  <button
                  onClick={() =>
                  router.push(
                  "/admin/shifts"
                  )
                  }

                  className="
                  bg-indigo-600
                  hover:bg-indigo-700
                  text-white
                  p-3
                  rounded-lg
                  transition
                  "
                  >
                  Gestionar turnos
                  </button>
                </div>
              </div>
            )
          }

        </div>

        {/* ================================================= */}
        {/* 📊 ESTADO */}
        {/* ================================================= */}

        <div className="mt-6">

          <p className="text-lg">
            Estado actual:
          </p>

          <p
            className="
              text-2xl
              font-bold
            "
          >
            {
              hasOpenAttendance
                ? "🟢 Trabajando"
                : "⚪ Fuera"
            }
          </p>

        </div>

        {/* ================================================= */}
        {/* 🎯 BOTÓN */}
        {/* ================================================= */}

        <div className="mt-8">

          {
            hasOpenAttendance ? (

              <button
                onClick={handleCheckOut}
                className="
                  w-full
                  bg-red-600
                  hover:bg-red-700
                  text-white
                  p-4
                  rounded-xl
                  transition
                "
              >
                Check-Out
              </button>

            ) : (

              <button
                onClick={handleCheckIn}
                className="
                  w-full
                  bg-green-600
                  hover:bg-green-700
                  text-white
                  p-4
                  rounded-xl
                  transition
                "
              >
                Check-In
              </button>
            )
          }

        </div>

        {/* ================================================= */}
        {/* 🚪 LOGOUT */}
        {/* ================================================= */}

        <div className="mt-6">

          <button
            onClick={handleLogout}
            className="
              w-full
              bg-gray-700
              hover:bg-gray-800
              text-white
              p-3
              rounded-xl
              transition
            "
          >
            Cerrar sesión
          </button>

        </div>

        {/* ================================================= */}
        {/* 📢 MENSAJES */}
        {/* ================================================= */}

        {
          message && (

            <p
              className="
                text-center
                mt-6
              "
            >
              {message}
            </p>
          )
        }

      </div>

    </main>
  );
}