"use client";

import { useState } from "react";

import {
  checkIn,
} from "@/services/attendance.service";

export default function AttendanceButtons() {

  /**
   * 📢 Estado UI
   */
  const [message, setMessage] =
    useState("");

  /**
   * 🟢 CHECK-IN
   */
  const handleCheckIn = async () => {

    try {

      /**
       * 🌐 Backend request
       */
      const result =
        await checkIn();

      console.log(result);

      /**
       * ✅ Éxito
       */
      setMessage(
        "Check-In realizado correctamente"
      );

    } catch (error) {

      console.error(error);

      /**
       * ❌ Error
       */
      setMessage(
        "Error al realizar Check-In"
      );
    }
  };

  return (

    <div className="mt-8 flex flex-col gap-4">

      {/* 🟢 Check-In */}
      <button
        onClick={handleCheckIn}
        className="bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition"
      >
        Check-In
      </button>

      {/* 📢 Mensajes */}
      {
        message && (
          <p className="text-center">
            {message}
          </p>
        )
      }

    </div>
  );
}