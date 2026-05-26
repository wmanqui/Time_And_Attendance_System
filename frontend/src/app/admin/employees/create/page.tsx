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
 * 🌐 Servicios Employees
 */
import {
  createEmployee,
  getEmployees,
} from "@/services/employee.service";

/* ========================================================= */
/* 👨‍💼 CREATE EMPLOYEE PAGE */
/* ========================================================= */

export default function CreateEmployeePage() {

  /* ======================================================= */
  /* 🚀 ROUTER */
  /* ======================================================= */

  const router = useRouter();

  /* ======================================================= */
  /* 📢 MENSAJE */
  /* ======================================================= */

  const [message, setMessage] =
    useState("");

  /* ======================================================= */
  /* 👤 FORM STATES */
  /* ======================================================= */

  const [
    employeeName,
    setEmployeeName,
  ] = useState("");

  const [
    employeeDni,
    setEmployeeDni,
  ] = useState("");

  const [
    employeePosition,
    setEmployeePosition,
  ] = useState("");

  const [
    employeeEmail,
    setEmployeeEmail,
  ] = useState("");

  const [
    employeePassword,
    setEmployeePassword,
  ] = useState("");

  /* ======================================================= */
  /* 👥 EMPLEADOS */
  /* ======================================================= */

  const [
    employees,
    setEmployees,
  ] = useState<any[]>([]);


  /* ======================================================= */
  /* 📥 CARGAR EMPLEADOS */
  /* ======================================================= */

  const loadEmployees =
    async () => {

      try {

        /**
         * 🌐 Backend request
         */
        const response =
          await getEmployees();

        /**
         * 💾 Guardar state
         */
        setEmployees(
          response.data
        );

      } catch (error) {

        console.error(error);
      }
    };





  /* ======================================================= */
  /* 👨‍💼 CREAR EMPLEADO */
  /* ======================================================= */

  const handleCreateEmployee =
    async () => {

      try {

        /**
         * 🌐 Backend request
         */
        await createEmployee(

          employeeName,

          employeeDni,

          employeePosition,

          employeeEmail,

          employeePassword
        );

        /**
         * ✅ Mensaje éxito
         */
        setMessage(
          "Empleado creado correctamente"
        );

        /**
         * 🧹 Limpiar form
         */
        setEmployeeName("");
        setEmployeeDni("");
        setEmployeePosition("");
        setEmployeeEmail("");
        setEmployeePassword("");
        /**
        * 🔄 Recargar empleados
        */
        await loadEmployees();

      } catch (error) {

        console.error(error);

        setMessage(
          "Error al crear empleado"
        );
      }
    };

  /* ======================================================= */
  /* 🚀 INITIAL LOAD */
  /* ======================================================= */

  useEffect(() => {

    loadEmployees();

  }, []);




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
          w-[600px]
        "
      >

        {/* ============================================= */}
        {/* 🏷️ TÍTULO */}
        {/* ============================================= */}

        <h1
          className="
            text-3xl
            font-bold
            text-center
          "
        >
          Crear empleado
        </h1>

        {/* ============================================= */}
        {/* 🧑 FORMULARIO */}
        {/* ============================================= */}

        <div
          className="
            mt-8
            flex
            flex-col
            gap-4
          "
        >

          {/* 👤 Nombre */}
          <input
            type="text"
            placeholder="Nombre"
            value={employeeName}
            onChange={(e) =>
              setEmployeeName(
                e.target.value
              )
            }
            className="
              p-3
              border
              rounded-lg
            "
          />

          {/* 🪪 DNI */}
          <input
            type="text"
            placeholder="DNI"
            value={employeeDni}
            onChange={(e) =>
              setEmployeeDni(
                e.target.value
              )
            }
            className="
              p-3
              border
              rounded-lg
            "
          />

          {/* 💼 Puesto */}
          <input
            type="text"
            placeholder="Puesto"
            value={employeePosition}
            onChange={(e) =>
              setEmployeePosition(
                e.target.value
              )
            }
            className="
              p-3
              border
              rounded-lg
            "
          />

          {/* 📧 Email */}
          <input
            type="email"
            placeholder="Email"
            value={employeeEmail}
            onChange={(e) =>
              setEmployeeEmail(
                e.target.value
              )
            }
            className="
              p-3
              border
              rounded-lg
            "
          />

          {/* 🔐 Password */}
          <input
            type="password"
            placeholder="Password"
            value={employeePassword}
            onChange={(e) =>
              setEmployeePassword(
                e.target.value
              )
            }
            className="
              p-3
              border
              rounded-lg
            "
          />

          {/* 🚀 BOTÓN */}
          <button
            onClick={
              handleCreateEmployee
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

          {/* 🔙 VOLVER */}
          <button

            onClick={() =>
              router.push("/")
            }

            className="
              bg-gray-600
              hover:bg-gray-700
              text-white
              p-3
              rounded-lg
              transition
            "
          >
            Volver
          </button>

        </div>

        {/* ============================================= */}
        {/* 📢 MENSAJES */}
        {/* ============================================= */}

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