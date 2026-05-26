"use client";

/* ========================================================= */
/* 📊 COMPONENTE RESUMEN RRHH                               */
/* ========================================================= */

/**
 * Este componente muestra el resumen diario
 * del panel de Recursos Humanos.
 *
 * Métricas mostradas:
 *
 * ✔ Empleados que vinieron hoy
 * ✔ Empleados actualmente en planta
 * ✔ Llegadas tarde
 * ✔ Ausencias
 * ✔ Salidas anticipadas
 * ✔ Horas extra
 * ✔ Cierre automático
 *
 * Componentes:
 *
 * - RRHHSummary()
 *   Contenedor principal
 *
 * - Card()
 *   Tarjeta individual
 */


/* ========================================================= */
/* 📦 PROPS                                                  */
/* ========================================================= */

interface Props {

  /**
   * 👥 Vinieron hoy
   */
  presentsToday:number;

  /**
   * 🏭 Actualmente trabajando
   */
  employeesInside:number;

  /**
   * ⏰ Llegadas tarde
   */
  lates:number;

  /**
   * ❌ Ausencias
   */
  absences:number;

  /**
   * 🚪 Salidas anticipadas
   */
  earlyExit:number;

  /**
   * ⏱ Horas extra
   */
  extraTime:number;

  /**
   * 🔒 Auto cierre
   */
  autoClosed:number;

}


/* ========================================================= */
/* 📊 PANEL RRHH                                             */
/* ========================================================= */

export default function RRHHSummary({

  presentsToday,

  employeesInside,

  lates,

  absences,

  earlyExit,

  extraTime,

  autoClosed,

}:Props){

  return(

    <div
      className="
      grid
      grid-cols-2
      md:grid-cols-3
      gap-4
      mt-6
      "
    >

      {/* 👥 Vinieron hoy */}

      <Card

        title="Vinieron hoy"

        value={
          presentsToday
        }

      />


      {/* 🏭 En planta */}

      <Card

        title="En planta"

        value={
          employeesInside
        }

      />


      {/* ⏰ Tardanzas */}

      <Card

        title="Tardanzas"

        value={
          lates
        }

      />


      {/* ❌ Ausencias */}

      <Card

        title="Ausencias"

        value={
          absences
        }

      />


      {/* 🚪 Salidas anticipadas */}

      <Card

        title="Salida temprana"

        value={
          earlyExit
        }

      />


      {/* ⏱ Horas extra */}

      <Card

        title="Horas extra"

        value={
          extraTime
        }

      />


      {/* 🔒 Auto cierre */}

      <Card

        title="Auto cierre"

        value={
          autoClosed
        }

      />

    </div>

  );

}


/* ========================================================= */
/* 🧩 TARJETA INDIVIDUAL                                     */
/* ========================================================= */

/**
 * Muestra una métrica del panel
 */
function Card({

  title,

  value,

}:{

  title:string;

  value:number;

}){

  return(

    <div
      className="
      border
      rounded-xl
      p-4
      shadow-sm
      bg-white
      "
    >

      {/* 🏷 Título */}

      <p
        className="
        text-sm
        text-gray-500
        "
      >

        {title}

      </p>


      {/* 🔢 Valor */}

      <p
        className="
        text-3xl
        font-bold
        mt-2
        "
      >

        {value}

      </p>

    </div>

  );

}