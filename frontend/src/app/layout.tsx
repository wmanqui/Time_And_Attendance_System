import type {
  Metadata,
}
from "next";

import {
  Geist,

  Geist_Mono,

}
from "next/font/google";

import "./globals.css";

import {
  AuthProvider,
}
from "@/contexts/AuthContext";


/* ========================================================= */
/* 🔤 FUENTES GLOBALES                                       */
/* ========================================================= */

/**
 * Fuente principal
 *
 * Utilizada en:
 *
 * ✔ Login
 * ✔ Dashboard
 * ✔ Panel admin
 * ✔ RRHH
 */
const geistSans =
Geist({

  variable:
    "--font-geist-sans",

  subsets: [
    "latin",
  ],

});


/**
 * Fuente monoespaciada
 *
 * Pensada para:
 *
 * ✔ Logs
 * ✔ Consolas
 * ✔ Datos técnicos
 */
const geistMono =
Geist_Mono({

  variable:
    "--font-geist-mono",

  subsets: [
    "latin",
  ],

});


/* ========================================================= */
/* 📄 METADATA GLOBAL                                        */
/* ========================================================= */

/**
 * Metadata principal
 *
 * Se utiliza:
 *
 * ✔ Título navegador
 * ✔ SEO
 * ✔ futuras PWA
 */
export const metadata:
Metadata = {

  title:
    "Sistema de Fichaje",

  description:

    "Sistema de control horario y asistencia",

};



/* ========================================================= */
/* 🌍 ROOT LAYOUT                                            */
/* ========================================================= */

/**
 * Layout raíz
 *
 * Responsabilidades:
 *
 * ✔ Aplicar estilos globales
 * ✔ Cargar fuentes
 * ✔ Montar AuthProvider
 * ✔ Compartir contexto
 * ✔ Envolver toda la aplicación
 *
 * Estructura:
 *
 * RootLayout
 *
 * ↓
 *
 * AuthProvider
 *
 * ↓
 *
 * Login
 * Dashboard
 * Admin
 * RRHH
 * Attendance
 */
export default function RootLayout({

  children,

}: Readonly<{

  children:
    React.ReactNode;

}>) {

  return (

    <html

      lang="es"

      className={`

      ${geistSans.variable}

      ${geistMono.variable}

      h-full

      antialiased

      `}

    >

      <body>

        {/* ========================= */}
        {/* 🔐 CONTEXTO GLOBAL AUTH  */}
        {/* ========================= */}

        <AuthProvider>

          {children}

        </AuthProvider>

      </body>

    </html>

  );

}