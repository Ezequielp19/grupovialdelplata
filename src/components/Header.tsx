"use client";

import Image from "next/image";
import { useState } from "react";
import { company } from "@/data/content";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#clientes", label: "Clientes" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="#inicio" className="flex items-center gap-3">
          <Image
            src="/images/logo.jpeg"
            alt={company.name}
            width={56}
            height={52}
            className="h-12 w-auto"
            priority
          />
          <span className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wide text-brand-dark md:text-base">
            Grupo Vial Del Plata
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-muted transition hover:text-brand-red"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-brand-dark/15 text-brand-dark md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menú</span>
          <div className="flex w-5 flex-col gap-1.5">
            <span className="block h-0.5 w-full bg-brand-dark" />
            <span className="block h-0.5 w-full bg-brand-dark" />
            <span className="block h-0.5 w-full bg-brand-dark" />
          </div>
        </button>
      </div>

      {open && (
        <nav className="border-t border-black/5 bg-white px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-1 text-base font-medium text-brand-dark"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
