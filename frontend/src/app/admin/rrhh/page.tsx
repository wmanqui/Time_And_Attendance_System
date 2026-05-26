"use client";
/* ========================================================= */
/* 📊 PANEL RRHH                                             */
/* ========================================================= */

/**
 * Página principal de Recursos Humanos
 *
 * Muestra:
 *
 * ✔ Empleados que vinieron hoy
 * ✔ Empleados actualmente en planta
 * ✔ Llegadas tarde
 * ✔ Ausencias
 * ✔ Salidas anticipadas
 * ✔ Horas extra
 * ✔ Auto cierre
 *
 * Funciones:
 *
 * - loadSummary()
 *   Obtiene métricas diarias
 *
 * - useEffect()
 *   Ejecuta carga inicial
 */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import {

  useEffect,

  useState,

}
from "react";

import {

  useRouter,

}
from "next/navigation";

/**
 * 📊 Componentes
 */
import RRHHSummary
from "@/components/dashboard/RRHHSummary";

/**
 * 🌐 Servicios
 */
import {

  getDailySummary,

}
from "@/services/rrhh.service";




export default function RRHHPage(){


/* ======================================================= */
/* 🚀 ROUTER                                                */
/* ======================================================= */

const router =
useRouter();


/* ======================================================= */
/* 📊 RESUMEN RRHH                                          */
/* ======================================================= */

const [

summary,

setSummary,

] = useState({

  /**
   * 👥 Vinieron hoy
   */
  presentsToday:0,

  /**
   * 🏭 Actualmente trabajando
   */
  employeesInside:0,

  /**
   * ⏰ Tardanzas
   */
  lates:0,

  /**
   * ❌ Ausencias
   */
  absences:0,

  /**
   * 🚪 Salidas anticipadas
   */
  earlyExit:0,

  /**
   * ⏱ Horas extra
   */
  extraTime:0,

  /**
   * 🔒 Auto cierre
   */
  autoClosed:0,

});


/* ======================================================= */
/* ⏳ LOADING                                               */
/* ======================================================= */

const [

loading,

setLoading,

] = useState(
true
);


/* ======================================================= */
/* 🚀 CARGA INICIAL                                         */
/* ======================================================= */

useEffect(()=>{

  loadSummary();

},[]);


/* ======================================================= */
/* 📥 OBTENER RESUMEN                                       */
/* ======================================================= */

/**
 * Consulta métricas diarias
 * desde backend
 */
const loadSummary =
async()=>{

  try{

    /**
     * 🌐 Obtener resumen
     */
    const data =
      await getDailySummary();

    /**
     * 💾 Guardar estado
     */
    setSummary(
      data
    );

  }
  catch(error){

    console.error(
      error
    );

  }

  /**
   * Finalizar carga
   */
  setLoading(
    false
  );

};


/* ======================================================= */
/* ⏳ PANTALLA CARGA                                        */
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

        Cargando panel RRHH...

      </p>

    </main>

  );

}


/* ======================================================= */
/* 🎨 UI                                                    */
/* ======================================================= */

return(

<main
className="
min-h-screen
bg-gray-100
p-8
"
>

{/* ============================================== */}
{/* 🏷 TÍTULO */}
{/* ============================================== */}

<h1
className="
text-3xl
font-bold
mb-8
"
>

Panel RRHH

</h1>


{/* ============================================== */}
{/* 📊 RESUMEN */}
{/* ============================================== */}

<RRHHSummary

  presentsToday={

    summary
      .presentsToday

  }

  employeesInside={

    summary
      .employeesInside

  }

  lates={

    summary
      .lates

  }

  absences={

    summary
      .absences

  }

  earlyExit={

    summary
      .earlyExit

  }

  extraTime={

    summary
      .extraTime

  }

  autoClosed={

    summary
      .autoClosed

  }

/>


{/* ============================================== */}
{/* 🔙 VOLVER */}
{/* ============================================== */}

<div
className="
mt-8
"
>

<button

onClick={()=>

router.back()

}

className="
bg-gray-700
hover:bg-gray-800
text-white
p-3
rounded-lg
"

>

Volver

</button>

</div>

</main>

);

}