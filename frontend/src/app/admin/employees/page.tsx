"use client";

/* ========================================================= */
/* 📦 IMPORTS */
/* ========================================================= */

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

/**
 * 🌐 Servicios empleados
 */
import {
  getEmployees,
  deleteEmployee,
} from "@/services/employee.service";


/* ========================================================= */
/* 👤 MODELO EMPLEADO */
/* ========================================================= */

interface Employee {

  /**
   * 🆔 ID empleado
   */
  id:number;

  /**
   * 👤 Nombre
   */
  name:string;

  /**
   * 🪪 DNI
   */
  dni:string;

  /**
   * 💼 Cargo
   */
  position:string;

  /**
   * 🗓 Turno asignado
   */
  shift?:{

    id:number;

    name:string;

  };

  /**
   * 🔐 Usuario
   */
  user?:{

    email:string;

    role:string;

  };

}


/* ========================================================= */
/* 👥 LISTA EMPLEADOS */
/* ========================================================= */

export default function EmployeesPage(){

  /* ======================================================= */
  /* 🚀 ROUTER */
  /* ======================================================= */

  const router =
    useRouter();


  /* ======================================================= */
  /* 👥 EMPLEADOS */
  /* ======================================================= */

  const [

    employees,

    setEmployees,

  ] = useState<Employee[]>([]);


  /* ======================================================= */
  /* ⏳ LOADING */
  /* ======================================================= */

  const [

    loading,

    setLoading,

  ] = useState(true);


  /* ======================================================= */
  /* 📥 CARGAR EMPLEADOS */
  /* ======================================================= */

  const loadEmployees =
  async()=>{

    try{

      const response =
        await getEmployees();

      setEmployees(
        response.data
      );

    }
    catch(error){

      console.error(
        error
      );

    }

    setLoading(false);

  };


  /* ======================================================= */
  /* 🗑 ELIMINAR EMPLEADO */
  /* ======================================================= */

  const handleDeleteEmployee =
  async(
    employeeId:number
  )=>{

    /**
     * ⚠ Confirmación
     */

    const confirmed =
      confirm(
        "¿Eliminar empleado?"
      );

    if(!confirmed)
      return;


    try{

      /**
       * 🌐 Backend
       */

      await deleteEmployee(
        employeeId
      );

      /**
       * 🔄 Refrescar tabla
       */

      await loadEmployees();

    }
    catch(error){

      console.error(
        error
      );

      alert(
        "Error eliminando empleado"
      );

    }

  };


  /* ======================================================= */
  /* 🚀 CARGA INICIAL */
  /* ======================================================= */

  useEffect(()=>{

    loadEmployees();

  },[]);


  /* ======================================================= */
  /* ⏳ PANTALLA CARGA */
  /* ======================================================= */

  if(loading){

    return(

      <main
      className="
      min-h-screen
      flex
      items-center
      justify-center
      "
      >

      <p>

      Cargando empleados...

      </p>

      </main>

    );

  }


  /* ======================================================= */
  /* 🎨 UI */
  /* ======================================================= */

  return(

    <main
    className="
    min-h-screen
    bg-gray-100
    p-10
    "
    >

      {/* ================================================= */}
      {/* 🏷 CABECERA */}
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

        Lista de empleados

        </h1>


        {/* 🔙 VOLVER */}

        <button

        onClick={()=>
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
      {/* 📋 TABLA */}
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
        {/* 🏷 CABECERA TABLA */}
        {/* ============================================= */}

        <thead>

          <tr
          className="
          bg-gray-200
          "
          >

            <th className="p-4 text-left">

            Nombre

            </th>

            <th className="p-4 text-left">

            DNI

            </th>

            <th className="p-4 text-left">

            Cargo

            </th>

            <th className="p-4 text-left">

            Email

            </th>

            <th className="p-4 text-left">

            Rol

            </th>

            <th className="p-4 text-left">

            Turno

            </th>

            <th className="p-4 text-left">

            Asignar

            </th>

            <th className="p-4 text-left">

            Editar

            </th>

            <th className="p-4 text-left">

            Eliminar

            </th>

          </tr>

        </thead>


        {/* ============================================= */}
        {/* 📄 FILAS */}
        {/* ============================================= */}

        <tbody>

        {

        employees.map(

        (employee)=>(

        <tr

        key={employee.id}

        className="
        border-t
        "

        >

          <td className="p-4">

          {employee.name}

          </td>

          <td className="p-4">

          {employee.dni}

          </td>

          <td className="p-4">

          {employee.position}

          </td>

          <td className="p-4">

          {employee.user?.email}

          </td>

          <td className="p-4">

          {employee.user?.role}

          </td>


          {/* 🗓 TURNO */}

          <td className="p-4">

          {

          employee.shift
          ? employee.shift.name
          : "Sin turno"

          }

          </td>


          {/* 🗓 ASIGNAR TURNO */}

          <td className="p-4">

            <button

            onClick={()=>

              router.push(
                `/admin/employees/${employee.id}/shift`
              )

            }

            className="
            bg-green-600
            hover:bg-green-700
            text-white
            px-4
            py-2
            rounded-lg
            transition
            "
            >

            Asignar turno

            </button>

          </td>


          {/* ✏ EDITAR */}

          <td className="p-4">

            <button

            onClick={()=>

              router.push(
              `/admin/employees/edit/${employee.id}`
              )

            }

            className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4
            py-2
            rounded-lg
            transition
            "
            >

            Editar

            </button>

          </td>


          {/* 🗑 ELIMINAR */}

          <td className="p-4">

            <button

            onClick={()=>

              handleDeleteEmployee(
                employee.id
              )

            }

            className="
            bg-red-600
            hover:bg-red-700
            text-white
            px-4
            py-2
            rounded-lg
            transition
            "
            >

            Eliminar

            </button>

          </td>

        </tr>

        )

        )

        }

        </tbody>

      </table>

      </div>

    </main>

  );

}