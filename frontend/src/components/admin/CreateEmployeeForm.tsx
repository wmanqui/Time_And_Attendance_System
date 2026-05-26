"use client";

/* ========================================================= */
/* 📦 IMPORTS */
/* ========================================================= */

import { useState }
from "react";

import {
  createEmployee,
} from "@/services/employee.service";

/* ========================================================= */
/* 👨‍💼 FORMULARIO CREAR EMPLEADO */
/* ========================================================= */

export default function CreateEmployeeForm() {

  /* ======================================================= */
  /* 📥 FORM STATES */
  /* ======================================================= */

  const [name, setName] =
    useState("");

  const [dni, setDni] =
    useState("");

  const [position, setPosition] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  /* ======================================================= */
  /* 📢 MENSAJES */
  /* ======================================================= */

  const [message, setMessage] =
    useState("");

  /* ======================================================= */
  /* 👨‍💼 CREAR EMPLEADO */
  /* ======================================================= */

  const handleCreateEmployee =
    async () => {

      try {

        /**
         * 🌐 Request backend
         */
        await createEmployee(

          name,

          dni,

          position,

          email,

          password
        );

        /**
         * ✅ Mensaje éxito
         */
        setMessage(
          "Empleado creado correctamente"
        );

        /**
         * 🧹 Limpiar formulario
         */
        setName("");
        setDni("");
        setPosition("");
        setEmail("");
        setPassword("");

      } catch (error) {

        console.error(error);

        /**
         * ❌ Mensaje error
         */
        setMessage(
          "Error al crear empleado"
        );
      }
    };

  /* ======================================================= */
  /* 🎨 UI */
  /* ======================================================= */

  return (

    <div
      className="
        mt-10
        border
        rounded-2xl
        p-6
        bg-gray-50
      "
    >

      {/* 🏷️ Título */}
      <h2
        className="
          text-2xl
          font-bold
          mb-6
        "
      >
        👨‍💼 Crear empleado
      </h2>

      {/* 📥 Inputs */}
      <div
        className="
          flex
          flex-col
          gap-4
        "
      >

        {/* 👤 Nombre */}
        <input
          type="text"
          placeholder="Nombre completo"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="
            border
            p-3
            rounded-xl
          "
        />

        {/* 🪪 DNI */}
        <input
          type="text"
          placeholder="DNI"
          value={dni}
          onChange={(e) =>
            setDni(e.target.value)
          }
          className="
            border
            p-3
            rounded-xl
          "
        />

        {/* 💼 Puesto */}
        <input
          type="text"
          placeholder="Puesto"
          value={position}
          onChange={(e) =>
            setPosition(e.target.value)
          }
          className="
            border
            p-3
            rounded-xl
          "
        />

        {/* 📧 Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="
            border
            p-3
            rounded-xl
          "
        />

        {/* 🔐 Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="
            border
            p-3
            rounded-xl
          "
        />

        {/* 🚀 Botón */}
        <button
          onClick={
            handleCreateEmployee
          }
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            p-4
            rounded-xl
            transition
          "
        >
          Crear empleado
        </button>

        {/* 📢 Mensaje */}
        {
          message && (

            <p
              className="
                text-center
              "
            >
              {message}
            </p>
          )
        }

      </div>

    </div>
  );
}