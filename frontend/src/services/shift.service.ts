import api from "@/lib/axios";

/* ========================================================= */
/* 📋 OBTENER TURNOS */
/* ========================================================= */

/**
 * Devuelve todos los turnos
 * registrados
 */
export const getShifts =
async()=>{

const response=

await api.get(
"/shift"
);

return response.data;

};



/* ========================================================= */
/* ➕ CREAR TURNO */
/* ========================================================= */

/**
 * Crear nuevo turno
 */
export const createShift =
async(

data:{

name:string;

startTime:string;

endTime:string;

lateToleranceMinutes:number;

earlyExitToleranceMinutes:number;

}

)=>{

const response=

await api.post(

"/shift",

data

);

return response.data;

};