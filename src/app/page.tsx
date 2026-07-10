import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { HoverImage } from "@/components/HoverImage";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import {
  antecedentes,
  calidad,
  clientes,
  company,
  equipo,
  nosotrosSharedImage,
  quienesSomos,
  seguridad,
  servicios,
  valores,
} from "@/data/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="inicio" className="relative min-h-[78vh] overflow-hidden">
          <div className="hero-media absolute inset-0">
            <Image
              src="/images/foto-02.jpeg"
              alt="Demarcación vial"
              fill
              priority
              className="hero-image object-cover"
              sizes="100vw"
            />
          </div>
          <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-brand-dark/88 via-brand-dark/58 to-brand-dark/28" />
          <div className="hero-veil absolute inset-0 bg-brand-dark" />
          <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 md:px-6 md:pb-20">
            <div className="hero-content max-w-3xl">
              <h1 className="hero-title font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-white md:text-6xl">
                {company.name}
              </h1>
              <div className="hero-line mt-6 h-1 w-28 bg-brand-yellow" />
              <p className="hero-text mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
                Empresa argentina con más de veinte años de experiencia, con
                trabajos efectuados a lo largo y ancho de todo el territorio
                nacional y países vecinos.
              </p>
            </div>
          </div>
        </section>

        <section id="nosotros" className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-brand-dark md:text-4xl">
              {quienesSomos.title}
            </h2>
            <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-brand-muted">
              <p>{quienesSomos.intro}</p>
              <p>
                <span className="font-bold text-brand-red">
                  {quienesSomos.highlight}
                </span>
                {quienesSomos.continuation}
              </p>
            </div>

            <div className="relative mt-10 aspect-[21/9] overflow-hidden md:mt-12 md:aspect-[2.4/1]">
              <Image
                src={nosotrosSharedImage}
                alt="Demarcación vial"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 1152px"
              />
            </div>

            <h2 className="mt-10 font-[family-name:var(--font-display)] text-3xl font-bold text-brand-dark md:mt-12 md:text-4xl">
              {valores.title}
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-brand-muted">
              {valores.text}
            </p>
          </div>
        </section>

        <section className="bg-brand-light py-16 md:py-24">
          <div className="mx-auto max-w-6xl space-y-14 px-4 md:px-6">
            <article>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-brand-dark md:text-3xl">
                {equipo.title}
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {equipo.images.map((src) => (
                  <HoverImage
                    key={src}
                    src={src}
                    alt={equipo.title}
                    hoverText={equipo.text}
                  />
                ))}
              </div>
            </article>

            <article>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-brand-dark md:text-3xl">
                {calidad.title}
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {calidad.images.map((src) => (
                  <HoverImage
                    key={src}
                    src={src}
                    alt={calidad.title}
                    hoverText={calidad.text}
                    className="aspect-[4/3] sm:col-span-2 lg:col-span-1"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ))}
              </div>
            </article>

            <article>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-brand-dark md:text-3xl">
                {seguridad.title}
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {seguridad.images.map((src) => (
                  <HoverImage
                    key={src}
                    src={src}
                    alt={seguridad.title}
                    hoverText={seguridad.text}
                    className="aspect-[4/3] sm:col-span-2 lg:col-span-1"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ))}
              </div>
            </article>
          </div>
        </section>

        <section id="servicios" className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-brand-dark md:text-4xl">
              Nuestros servicios
            </h2>

            <div className="mt-12 space-y-16">
              {servicios.map((servicio) => (
                <article
                  key={servicio.id}
                  id={servicio.id}
                  className="scroll-mt-24 border-t border-brand-dark/10 pt-10"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-2 hidden h-10 w-1.5 shrink-0 bg-brand-yellow sm:block" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-brand-dark md:text-3xl">
                        {servicio.title}
                      </h3>
                      <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-muted">
                        {servicio.description}
                      </p>
                      <Gallery items={servicio.gallery} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="clientes" className="bg-brand-light py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-brand-dark md:text-4xl">
              Nuestros clientes
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-muted">
              {antecedentes}
            </p>
            <ul className="mt-10 columns-1 gap-x-10 sm:columns-2 lg:columns-3">
              {clientes.map((cliente) => (
                <li
                  key={cliente}
                  className="mb-3 break-inside-avoid border-l-2 border-brand-yellow pl-3 text-sm text-brand-dark"
                >
                  {cliente}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contacto" className="bg-brand-dark py-16 text-white md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold md:text-4xl">
              Contacto
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              <a
                href={`mailto:${company.email}`}
                className="block border border-white/15 p-5 transition hover:border-brand-yellow"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-yellow">
                  Email
                </p>
                <p className="mt-3 break-all text-sm leading-relaxed">
                  {company.email}
                </p>
              </a>
              <a
                href={company.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block border border-white/15 p-5 transition hover:border-brand-yellow"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-yellow">
                  WhatsApp
                </p>
                <p className="mt-3 text-sm leading-relaxed">{company.whatsapp}</p>
              </a>
              <a
                href={company.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block border border-white/15 p-5 transition hover:border-brand-yellow"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-yellow">
                  Instagram
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  @{company.instagram}
                </p>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
