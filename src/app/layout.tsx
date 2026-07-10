import type { Metadata } from "next";
import { Barlow, Manrope } from "next/font/google";
import "./globals.css";

const display = Barlow({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Grupo Vial Del Plata S.A.",
  description:
    "Empresa argentina de señalización vial, demarcación, sellado de fisuras e infraestructura. Más de veinte años de experiencia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
