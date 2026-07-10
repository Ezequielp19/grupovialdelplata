import { company } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-brand-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-6">
        <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wide">
          {company.name}
        </p>
        <p className="text-sm text-white/70">
          © {new Date().getFullYear()} Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
