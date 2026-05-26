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
import {
  useParams,
  useRouter,
} from "next/navigation";

/**
 * 🌐 Services
 */
import {
  getEmployeeById,
  updateEmployee,
} from "@/services/employee.service";

/* ========================================================= */
/* ✏️ PAGE */
/* ========================================================= */

export default function EditEmployeePage() {

  /* ======================================================= */
  /* 🚀 ROUTER */
  /* ======================================================= */

  const router = useRouter();

  const params = useParams();

  /* ======================================================= */
  /* 🆔 EMPLOYEE ID */
  /* ======================================================= */

  const employeeId =
    Number(params.id);

  /* ======================================================= */
  /* 📢 MESSAGE */
  /* ======================================================= */

  const [message, setMessage] =
    useState("");

  /* ======================================================= */
  /* 👤 FORM STATES */
  /* ======================================================= */

  const [name, setName] =
    useState("");

  const [dni, setDni] =
    useState("");

  const [position, setPosition] =
    useState("");

  const [email, setEmail] =
    useState("");

  /* ======================================================= */
  /* ⏳ LOADING */
  /* ======================================================= */

  const [loading, setLoading] =
    useState(true);

  /* ======================================================= */
  /* 📥 LOAD EMPLOYEE */
  /* ======================================================= */

  const loadEmployee =
    async () => {

      try {

        /**
         * 🌐 Backend request
         */
        const response =
          await getEmployeeById(
            employeeId
          );

        /**
         * 📦 Employee
         */
        const employee =
          response.data;

        /**
         * 💾 Set states
         */
        setName(employee.name);

        setDni(employee.dni);

        setPosition(
          employee.position
        );

        setEmail(
          employee.user.email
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

    loadEmployee();

  }, []);

  /* ======================================================= */
  /* ✏️ UPDATE EMPLOYEE */
  /* ======================================================= */

  const handleUpdateEmployee =
    async () => {

      try {

        /**
         * 🌐 Backend request
         */
        await updateEmployee(

          employeeId,

          name,

          dni,

          position,

          email
        );

        /**
         * ✅ Message
         */
        setMessage(
          "Empleado actualizado"
        );

      } catch (error) {

        console.error(error);

        setMessage(
          "Error al actualizar"
        );
      }
    };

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
          Cargando empleado...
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

      <div
        className="
          bg-white
          p-10
          rounded-2xl
          shadow-lg
          w-[600px]
        "
      >

        {/* 🏷️ TITLE */}
        <h1
          className="
            text-3xl
            font-bold
            text-center
          "
        >
          Editar empleado
        </h1>

        {/* 📄 FORM */}
        <div
          className="
            mt-8
            flex
            flex-col
            gap-4
          "
        >

          {/* 👤 NAME */}
          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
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
            value={dni}
            onChange={(e) =>
              setDni(e.target.value)
            }
            className="
              p-3
              border
              rounded-lg
            "
          />

          {/* 💼 POSITION */}
          <input
            type="text"
            value={position}
            onChange={(e) =>
              setPosition(
                e.target.value
              )
            }
            className="
              p-3
              border
              rounded-lg
            "
          />

          {/* 📧 EMAIL */}
          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="
              p-3
              border
              rounded-lg
            "
          />

          {/* 🚀 UPDATE */}
          <button

            onClick={
              handleUpdateEmployee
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
            Guardar cambios
          </button>

          {/* 🔙 BACK */}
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
            Volver
          </button>

        </div>

        {/* 📢 MESSAGE */}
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