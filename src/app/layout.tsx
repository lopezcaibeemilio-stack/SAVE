import type { ReactNode } from "react";
import Providers from "./providers";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <title>SAVE — Sistema de Alerta y Valoración del Estudiante | UPIIG IPN</title>
        <meta name="description" content="SAVE: Plataforma académica inteligente de evaluación diagnóstica y preparación para exámenes. Diseñada para estudiantes de la UPIIG Guanajuato del IPN." />
        <meta name="keywords" content="SAVE, UPIIG, IPN, evaluación académica, exámenes previos, alerta académica, ingeniería" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
