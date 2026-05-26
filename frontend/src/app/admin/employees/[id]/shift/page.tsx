"use client";

/* ========================================================= */
/* 📄 DESCRIPCIÓN GENERAL                                    */
/* ========================================================= */
/**
 * 🗓 Página de asignación de turnos a empleados
 *
 * Esta pantalla permite:
 *
 * 1️⃣ Obtener el ID del empleado desde la URL
 *
 * 2️⃣ Consultar todos los turnos registrados
 *    en la base de datos
 *
 * 3️⃣ Mostrar los turnos disponibles
 *    en una lista desplegable
 *
 * 4️⃣ Seleccionar un turno
 *    para asignarlo posteriormente
 *
 * 5️⃣ Volver a la lista general
 *    de empleados
 *
 *
 * FUNCIONES PRINCIPALES
 *
 * loadShifts()
 * └── Obtiene todos los turnos desde backend
 *
 * useEffect()
 * └── Ejecuta carga inicial
 *
 * handleAssignShift()
 * └── Envía la asignación al backend
 *
 * router.push()
 * └── Navegación entre páginas
 */


/* ========================================================= */
/* 📦 IMPORTS                                                 */
/* ========================================================= */

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

/**
 * 🌐 Servicios
 */
import {
  getShifts,
} from "@/services/shift.service";

import {
  assignShiftToEmployee,
} from "@/services/employee.service";


/* ========================================================= */
/* 🗓 MODELO SHIFT                                            */
/* ========================================================= */

/**
 * Modelo utilizado para representar
 * turnos disponibles obtenidos
 * desde backend
 */
interface Shift {

  /**
   * 🆔 ID turno
   */
  id: number;

  /**
   * 🏷 Nombre turno
   */
  name: string;

  /**
   * 🕒 Hora entrada
   */
  startTime: string;

  /**
   * 🕒 Hora salida
   */
  endTime: string;

  /**
   * ⏰ Tolerancia tardanza
   */
  lateToleranceMinutes: number;

  /**
   * 🚪 Tolerancia salida anticipada
   */
  earlyExitToleranceMinutes: number;

}


/* ========================================================= */
/* 🗓 PÁGINA ASIGNAR TURNO                                    */
/* ========================================================= */

export default function AssignShiftPage() {


  /* ======================================================= */
  /* 🚀 ROUTER                                                */
  /* ======================================================= */

  /**
   * Navegación entre páginas
   */
  const router =
    useRouter();


  /* ======================================================= */
  /* 🆔 PARÁMETROS URL                                        */
  /* ======================================================= */

  /**
   * Obtener parámetros dinámicos
   */
  const params =
    useParams();

  /**
   * ID empleado recibido
   *
   * Ruta:
   *
   * /admin/employees/:id/shift
   */
  const employeeId =
    Number(
      params.id
    );


  /* ======================================================= */
  /* 📋 LISTA TURNOS                                          */
  /* ======================================================= */

  /**
   * Turnos obtenidos
   * desde backend
   */
  const [

    shifts,

    setShifts,

  ] = useState<
    Shift[]
  >([]);


  /* ======================================================= */
  /* 🗓 TURNO SELECCIONADO                                    */
  /* ======================================================= */

  /**
   * Guarda el turno elegido
   */
  const [

    selectedShift,

    setSelectedShift,

  ] = useState(
    ""
  );


  /* ======================================================= */
  /* 📢 MENSAJES                                              */
  /* ======================================================= */

  /**
   * Mensaje estado operación
   */
  const [

    message,

    setMessage,

  ] = useState(
    ""
  );


  /* ======================================================= */
  /* ⏳ LOADING                                                */
  /* ======================================================= */

  /**
   * Estado carga inicial
   */
  const [

    loading,

    setLoading,

  ] = useState(
    true
  );


  /* ======================================================= */
  /* 📥 OBTENER TURNOS                                        */
  /* ======================================================= */

  /**
   * Consultar turnos
   * registrados
   */
  const loadShifts =
    async () => {

      try {

        const response =
          await getShifts();

        /**
         * Guardar lista
         */
        setShifts(
          response.data
        );

      }
      catch (error) {

        console.error(
          "Error cargando turnos:",
          error
        );

      }

      setLoading(
        false
      );

    };


  /* ======================================================= */
  /* 💾 ASIGNAR TURNO                                         */
  /* ======================================================= */

  /**
   * Envía la asignación
   * al backend
   */
  const handleAssignShift =
    async () => {

      try {

        if (
          !selectedShift
        ) {

          setMessage(
            "Seleccione un turno"
          );

          return;
        }

        await assignShiftToEmployee(

          employeeId,

          Number(
            selectedShift
          )

        );

        setMessage(
          "Turno asignado correctamente"
        );

      }
      catch (error) {

        console.error(
          error
        );

        setMessage(
          "Error al asignar turno"
        );

      }

    };


  /* ======================================================= */
  /* 🚀 CARGA INICIAL                                         */
  /* ======================================================= */

  useEffect(() => {

    loadShifts();

  }, []);


  /* ======================================================= */
  /* ⏳ PANTALLA CARGA                                         */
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

          Cargando turnos...

        </p>

      </main>

    );

  }


  /* ======================================================= */
  /* 🎨 UI                                                    */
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
        w-[650px]
        "
      >

        {/* 🏷 TÍTULO */}

        <h1
          className="
          text-3xl
          font-bold
          mb-6
          "
        >

          Asignar turno

        </h1>


        {/* 👤 EMPLEADO */}

        <p
          className="
          mb-6
          text-gray-600
          "
        >

          Empleado ID:

          {" "}

          <b>

            {employeeId}

          </b>

        </p>


        {/* 🗓 SELECT TURNOS */}

        <label
          className="
          block
          mb-2
          font-semibold
          "
        >

          Turno

        </label>

        <select

          value={
            selectedShift
          }

          onChange={(e) =>

            setSelectedShift(
              e.target.value
            )

          }

          className="
          w-full
          border
          rounded-lg
          p-3
          mb-6
          "
        >

          <option value="">

            Seleccionar turno

          </option>

          {

            shifts.map(

              (shift) => (

                <option

                  key={
                    shift.id
                  }

                  value={
                    shift.id
                  }

                >

                  {shift.name}

                  {" - "}

                  {shift.startTime}

                  {" → "}

                  {shift.endTime}

                </option>

              )

            )

          }

        </select>


        {/* 💾 GUARDAR */}

        <button

          onClick={
            handleAssignShift
          }

          className="
          w-full
          bg-blue-600
          hover:bg-blue-700
          text-white
          p-3
          rounded-lg
          transition
          mb-4
          "
        >

          Asignar turno

        </button>


        {/* 🔙 VOLVER */}

        <button

          onClick={() =>

            router.push(
              "/admin/employees"
            )

          }

          className="
          w-full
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


        {/* 📢 MENSAJES */}

        {

          message && (

            <p
              className="
              mt-5
              text-center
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