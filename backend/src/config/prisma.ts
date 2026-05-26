/* ========================================================= */
/* 📄 PRISMA CONFIGURATION                                   */
/* ========================================================= */

/**
 * Archivo:
 *
 * prisma.ts
 *
 * Responsabilidad:
 *
 * Crear y exportar una única instancia
 * de PrismaClient para toda la aplicación.
 *
 * Problema que resuelve:
 *
 * Durante el desarrollo:
 *
 * ts-node-dev
 * nodemon
 * hot reload
 *
 * pueden recrear múltiples conexiones
 * a PostgreSQL provocando:
 *
 * ❌ demasiadas conexiones
 * ❌ consumo innecesario
 * ❌ errores de pool
 * ❌ pérdida de rendimiento
 *
 * Solución:
 *
 * Utilizar patrón Singleton.
 *
 * Arquitectura:
 *
 * Controllers
 *        ↓
 * Services
 *        ↓
 * prisma.ts
 *        ↓
 * Prisma ORM
 *        ↓
 * PostgreSQL
 *
 * Funciones principales:
 *
 * ✔ Crear instancia única
 * ✔ Reutilizar conexión
 * ✔ Evitar duplicados
 * ✔ Configurar logs
 * ✔ Compartir cliente global
 */


/* ========================================================= */
/* 📦 IMPORTACIONES                                           */
/* ========================================================= */

import {
  PrismaClient,
}
from "@prisma/client";


/* ========================================================= */
/* 🌍 INSTANCIA GLOBAL                                         */
/* ========================================================= */

/**
 * Extensión segura de globalThis
 *
 * Se utiliza para almacenar la instancia
 * compartida de Prisma durante desarrollo.
 *
 * Evita crear:
 *
 * prisma1
 * prisma2
 * prisma3
 * prisma4
 *
 * cada vez que reinicia ts-node-dev
 */

const globalForPrisma =
globalThis as unknown as {

  prisma:
    PrismaClient
    |
    undefined;

};


/* ========================================================= */
/* 🧠 CREAR CLIENTE PRISMA                                   */
/* ========================================================= */

/**
 * Reutilizar instancia existente
 *
 * Si ya existe:
 *
 * usa la anterior
 *
 * Si no existe:
 *
 * crea nueva conexión
 */

const prisma =

globalForPrisma.prisma

??

new PrismaClient({

  /**
   * Logs habilitados
   *
   * error:
   * muestra errores SQL
   *
   * warn:
   * muestra advertencias
   *
   * Opcionales:
   *
   * query
   * info
   */

  log: [

    "error",

    "warn",

  ],

});


/* ========================================================= */
/* 🛡 GUARDAR INSTANCIA GLOBAL                                */
/* ========================================================= */

/**
 * Solo en desarrollo
 *
 * En producción:
 *
 * NO reutilizamos global
 *
 * porque el ciclo de vida
 * suele ser controlado por:
 *
 * Docker
 * PM2
 * Kubernetes
 * VPS
 * Cloud Run
 */

if (

  process.env.NODE_ENV

  !==

  "production"

) {

  globalForPrisma.prisma =
    prisma;

}


/* ========================================================= */
/* 📤 EXPORTAR CLIENTE                                        */
/* ========================================================= */

/**
 * Cliente único utilizado por:
 *
 * attendance.service
 * employee.service
 * auth.service
 * absence.service
 * autoClose.service
 * rrhh.service
 * jobs
 * reportes
 */

export default prisma;