"use client";

/* ========================================================= */
/* 📦 IMPORTS */
/* ========================================================= */

import {
useEffect,
useState,
}
from "react";

import {
getShifts,
}
from "@/services/shift.service";

import {
createShift,
}
from "@/services/shift.service";


/* ========================================================= */
/* 🗓 MODELO SHIFT */
/* ========================================================= */

interface Shift{

id:number;

name:string;

startTime:string;

endTime:string;

lateToleranceMinutes:number;

earlyExitToleranceMinutes:number;

}


/* ========================================================= */
/* 🗓 GESTIÓN TURNOS */
/* ========================================================= */

export default function ShiftPage(){

/* ======================================================= */
/* 📋 LISTA TURNOS */
/* ======================================================= */

const [

shifts,

setShifts,

]=useState<Shift[]>([]);


/* ======================================================= */
/* ⏳ LOADING */
/* ======================================================= */

const [

loading,

setLoading,

]=useState(true);


/* ======================================================= */
/* 📝 NUEVO TURNO */
/* ======================================================= */

/**
 * 🏷 Nombre
 */

const [

name,

setName,

]=useState("");

/**
 * 🕒 Entrada
 */

const [

startTime,

setStartTime,

]=useState("");

/**
 * 🕒 Salida
 */

const [

endTime,

setEndTime,

]=useState("");

/**
 * ⏰ Tolerancia llegada
 */

const [

lateTolerance,

setLateTolerance,

]=useState(10);

/**
 * 🚪 Salida anticipada
 */

const [

earlyTolerance,

setEarlyTolerance,

]=useState(5);


/* ======================================================= */
/* 🚀 CARGA INICIAL */
/* ======================================================= */

useEffect(()=>{

loadShifts();

},[]);


/* ======================================================= */
/* 📥 OBTENER TURNOS */
/* ======================================================= */

const loadShifts=
async()=>{

try{

const response=
await getShifts();

setShifts(
response.data
);

}
catch(error){

console.error(
"Error cargando turnos:",
error
);

}

setLoading(false);

};


/* ======================================================= */
/* ➕ CREAR TURNO */
/* ======================================================= */

const handleCreateShift=
async()=>{

try{

await createShift({

name,

startTime,

endTime,

lateToleranceMinutes:
lateTolerance,

earlyExitToleranceMinutes:
earlyTolerance,

});

await loadShifts();

/**
 * Limpiar formulario
 */

setName("");

setStartTime("");

setEndTime("");

setLateTolerance(10);

setEarlyTolerance(5);

}
catch(error){

console.error(
"Error creando turno:",
error
);

}

};


/* ======================================================= */
/* ⏳ LOADING */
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

Cargando turnos...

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
p-8
"
>

<h1
className="
text-3xl
font-bold
mb-8
"
>

Gestión de Turnos

</h1>


{/* =================================================== */}
{/* ➕ NUEVO TURNO */}
{/* =================================================== */}

<div
className="
bg-white
rounded-xl
shadow
p-5
mb-8
grid
gap-3
"
>

<input

placeholder="Nombre"

value={name}

onChange={(e)=>
setName(
e.target.value
)
}

className="
border
p-3
rounded
"

/>

<input

type="time"

value={startTime}

onChange={(e)=>
setStartTime(
e.target.value
)
}

className="
border
p-3
rounded
"

/>

<input

type="time"

value={endTime}

onChange={(e)=>
setEndTime(
e.target.value
)
}

className="
border
p-3
rounded
"

/>

<input

type="number"

value={lateTolerance}

onChange={(e)=>

setLateTolerance(

Number(
e.target.value
)

)

}

className="
border
p-3
rounded
"

/>

<input

type="number"

value={earlyTolerance}

onChange={(e)=>

setEarlyTolerance(

Number(
e.target.value
)

)

}

className="
border
p-3
rounded
"

/>

<button

onClick={
handleCreateShift
}

className="
bg-green-600
hover:bg-green-700
text-white
p-3
rounded-xl
"

>

Crear turno

</button>

</div>


{/* =================================================== */}
{/* 📋 LISTA TURNOS */}
{/* =================================================== */}

<div
className="
grid
gap-4
"
>

{

shifts.map(

shift=>(

<div

key={shift.id}

className="
bg-white
rounded-xl
shadow
p-5
"

>

<h2
className="
text-xl
font-bold
"
>

{shift.name}

</h2>

<p>

Entrada:

{" "}

{shift.startTime}

</p>

<p>

Salida:

{" "}

{shift.endTime}

</p>

<p>

Tolerancia llegada:

{" "}

{shift.lateToleranceMinutes}

min

</p>

<p>

Salida anticipada:

{" "}

{shift.earlyExitToleranceMinutes}

min

</p>

</div>

)

)

}

</div>

</main>

);

}