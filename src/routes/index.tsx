import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Building2, Wrench, ClipboardList, Package, Menu, X, Phone, Mail, MapPin, MessageCircle,
  ShieldCheck, Handshake, Award, HardHat, Gauge, Users, Lightbulb, Leaf,
  Layers, Target, MessagesSquare, Route as RouteIcon, Landmark,
  Factory, Store, Building, KeyRound, Network, ArrowRight,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import { ContactForm } from "@/components/site/ContactForm";
import { EMAIL, NAV, PHONES, telLink, waLink } from "@/components/site/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "REDROCK Tecnoconstrucción | Obra civil, mantenimiento y proveeduría en Puebla" },
      { name: "description", content: "Construcción de obra civil, mantenimiento y conservación, consultoría y proveeduría de materiales y equipos en Puebla. Solicita tu cotización." },
      { property: "og:title", content: "REDROCK Tecnoconstrucción | Construimos soluciones. Impulsamos proyectos." },
      { property: "og:description", content: "Construcción, mantenimiento, consultoría y proveeduría para los sectores público y privado en Puebla." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICES = [
  { icon: Building2, title: "Construcción de obra civil", text: "Planeación, desarrollo, ejecución, ampliación, adecuación y supervisión de obras e infraestructura para proyectos habitacionales, comerciales, industriales, institucionales y de urbanización, de acuerdo con el alcance contratado." },
  { icon: Wrench, title: "Mantenimiento y conservación", text: "Servicios de conservación, reparación, adecuación, impermeabilización, pintura y restauración de inmuebles, así como mantenimiento preventivo y correctivo de instalaciones y sistemas eléctricos, hidráulicos, sanitarios y de climatización, conforme al alcance requerido." },
  { icon: ClipboardList, title: "Consultoría y servicios afines", text: "Apoyo técnico y profesional para la planeación, coordinación y gestión de proyectos; elaboración de estudios y diagnósticos; supervisión de obra; análisis de viabilidad; gestión de calidad y mejora de procesos, de acuerdo con las necesidades del cliente." },
  { icon: Package, title: "Proveeduría de productos, materiales y equipos", text: "Suministro y comercialización de materiales de construcción, maquinaria, herramientas, equipos, sistemas eléctricos e hidráulicos, acabados, insumos industriales, productos de limpieza, equipo de protección personal y otros bienes relacionados con la operación, mantenimiento y ejecución de proyectos." },
];

const VALUES = [
  { icon: ShieldCheck, title: "Integridad", text: "Actuamos con honestidad y transparencia en cada relación de trabajo." },
  { icon: Handshake, title: "Compromiso", text: "Atendemos los requerimientos y alcances acordados con cada cliente." },
  { icon: Award, title: "Calidad", text: "Procuramos el cumplimiento de las especificaciones técnicas de cada proyecto." },
  { icon: HardHat, title: "Seguridad", text: "Consideramos las condiciones de seguridad aplicables en cada actividad." },
  { icon: Gauge, title: "Eficiencia", text: "Buscamos la optimización de recursos y la continuidad operativa." },
  { icon: Users, title: "Colaboración", text: "Trabajamos con comunicación clara junto a clientes y equipos." },
  { icon: Lightbulb, title: "Innovación", text: "Impulsamos la mejora de procesos en nuestros servicios." },
  { icon: Leaf, title: "Responsabilidad social y ambiental", text: "Contribuimos al desarrollo sostenible de nuestro entorno." },
];

const OBJECTIVES = [
  { title: "Proyectos con calidad", text: "Ejecutar proyectos de construcción y obra civil con calidad, procurando el cumplimiento de los alcances, tiempos, especificaciones técnicas y condiciones de seguridad aplicables." },
  { title: "Soluciones integrales", text: "Brindar soluciones integrales de mantenimiento y consultoría que contribuyan a la continuidad operativa y a la optimización de recursos." },
  { title: "Proveeduría y atención", text: "Fortalecer la proveeduría y la atención a clientes de distintos sectores, facilitando el suministro de materiales, equipos, herramientas, maquinaria e insumos afines." },
];

const WHY = [
  { icon: Layers, title: "Soluciones complementarias", text: "Construcción, mantenimiento, consultoría y proveeduría desde una misma relación comercial." },
  { icon: Target, title: "Enfoque en las necesidades del proyecto", text: "Atención a los alcances, requerimientos y objetivos definidos con cada cliente." },
  { icon: MessagesSquare, title: "Coordinación y comunicación", text: "Seguimiento claro de actividades, acuerdos y necesidades operativas." },
  { icon: RouteIcon, title: "Visión integral", text: "Comprensión de las distintas etapas de un proyecto, desde la planeación hasta la conservación." },
  { icon: Landmark, title: "Sectores público y privado", text: "Atención conforme a los requisitos y procesos aplicables a cada contratación." },
];

const SECTORS = [
  { icon: Factory, label: "Empresas industriales" },
  { icon: Store, label: "Empresas comerciales" },
  { icon: Building, label: "Desarrolladores" },
  { icon: KeyRound, label: "Administradores de inmuebles" },
  { icon: Landmark, label: "Instituciones y entidades públicas" },
  { icon: Network, label: "Organizaciones que requieran construcción, mantenimiento, apoyo técnico o suministro de productos y equipos" },
];

const btnAccent = "focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent px-6 font-semibold text-accent-foreground transition hover:brightness-110";
const btnGhost = "focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-navy-foreground/40 px-6 font-semibold text-navy-foreground transition hover:bg-navy-foreground/10";

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-sm bg-accent font-display text-lg font-extrabold text-accent-foreground">R</span>
      <span className={`font-display leading-none ${light ? "text-navy-foreground" : "text-primary"}`}>
        <span className="block text-base font-extrabold tracking-wide">REDROCK</span>
        <span className={`block text-[0.65rem] font-semibold tracking-[0.2em] ${light ? "text-navy-foreground/70" : "text-muted-foreground"}`}>TECNOCONSTRUCCIÓN</span>
      </span>
    </span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20">
        <a href="#inicio" className="focus-ring rounded-sm" aria-label="REDROCK Tecnoconstrucción, ir al inicio"><Logo /></a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV.map((n) => (
              <li key={n.href}><a href={n.href} className="focus-ring rounded-sm text-sm font-semibold text-foreground/80 transition-colors hover:text-accent">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <a href="#contacto" className={`${btnAccent} hidden min-h-11 text-sm lg:inline-flex`}>Solicitar cotización</a>
        <button
          type="button"
          className="focus-ring grid h-11 w-11 place-items-center rounded-md text-primary lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Móvil" className="border-t border-border bg-background lg:hidden" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
          <ul className="mx-auto max-w-7xl px-4 py-3">
            {NAV.map((n) => (
              <li key={n.href}><a href={n.href} onClick={() => setOpen(false)} className="focus-ring block rounded-md px-3 py-3 font-semibold text-foreground hover:bg-muted">{n.label}</a></li>
            ))}
            <li className="pt-2"><a href="#contacto" onClick={() => setOpen(false)} className={`${btnAccent} w-full`}>Solicitar cotización</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}

function SectionHead({ eyebrow, title, intro, light = false }: { eyebrow: string; title: string; intro?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-extrabold sm:text-4xl ${light ? "text-navy-foreground" : "text-primary"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg ${light ? "text-navy-foreground/75" : "text-muted-foreground"}`}>{intro}</p>}
    </div>
  );
}

function Index() {
  const year = new Date().getFullYear();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground">Saltar al contenido</a>
      <Header />
      <main id="main">
        {/* Hero */}
        <section id="inicio" className="relative isolate overflow-hidden bg-navy-deep">
          <img src={hero} alt="Obra civil en construcción con grúas torre y estructura de concreto al atardecer" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="hero-overlay absolute inset-0 -z-10" />
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
            <p className="eyebrow">Construcción · Mantenimiento · Consultoría · Proveeduría</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] text-navy-foreground sm:text-5xl lg:text-6xl">
              Construimos soluciones. <span className="text-accent">Impulsamos proyectos.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-navy-foreground/85">
              En REDROCK TECNOCONSTRUCCIÓN transformamos necesidades en soluciones integrales para proyectos de construcción, mantenimiento, consultoría y proveeduría. Acompañamos a nuestros clientes con una visión orientada a la planeación, la ejecución responsable y la atención a sus objetivos.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#contacto" className={btnAccent}>Solicitar una cotización <ArrowRight className="h-4 w-4" /></a>
              <a href="#servicios" className={btnGhost}>Conocer nuestros servicios</a>
            </div>
          </div>
        </section>

        {/* Nosotros */}
        <section id="nosotros" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <div className="relative">
              <img src={about} alt="Equipo técnico con cascos revisando planos de construcción" width={1200} height={1408} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover lg:aspect-[5/6]" />
              <div className="absolute -bottom-6 right-6 rounded-md bg-primary px-6 py-4 text-primary-foreground shadow-lg">
                <p className="font-display text-3xl font-extrabold">2018</p>
                <p className="text-sm text-primary-foreground/80">Inicio de operaciones</p>
              </div>
            </div>
            <div>
              <SectionHead eyebrow="Quiénes somos" title="Una empresa mexicana enfocada en obras, servicios y soluciones afines" />
              <div className="mt-6 space-y-4 text-lg text-muted-foreground">
                <p>REDROCK TECNOCONSTRUCCIÓN es una empresa mexicana con operaciones desde el 15 de octubre de 2018, con sede en San Andrés Cholula, Puebla.</p>
                <p>Nos enfocamos en la planeación, ejecución, supervisión y mantenimiento de obras e infraestructura, además de ofrecer servicios de consultoría, apoyo técnico y suministro de materiales, equipos, herramientas y productos relacionados.</p>
                <p>Buscamos establecer relaciones de trabajo basadas en la confianza, la comunicación y el compromiso con los requerimientos de cada proyecto.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" className="bg-muted py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead eyebrow="Servicios" title="Cuatro líneas de servicio para tu proyecto" intro="Atendemos distintas etapas y necesidades, desde la obra hasta el suministro." />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {SERVICES.map((s, i) => (
                <article key={s.title} className="group relative rounded-lg border border-border bg-card p-7 transition hover:-translate-y-0.5 hover:shadow-lg sm:p-8">
                  <span className="absolute left-0 top-8 h-10 w-1 rounded-r bg-accent" aria-hidden />
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-md bg-primary/5 text-primary"><s.icon className="h-6 w-6" aria-hidden /></span>
                    <span className="font-display text-sm font-bold text-muted-foreground/60">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-primary">{s.title}</h3>
                  <p className="mt-3 text-muted-foreground">{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Misión, visión, valores */}
        <section className="py-20 sm:py-28" aria-labelledby="mv-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="eyebrow">Identidad</p>
            <h2 id="mv-title" className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl">Misión, visión y valores</h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="rounded-lg bg-primary p-8 text-primary-foreground sm:p-10">
                <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-accent">Misión</h3>
                <p className="mt-4 text-lg leading-relaxed">Ofrecer soluciones integrales y confiables en construcción de obra civil, mantenimiento, consultoría y proveeduría, atendiendo las necesidades de nuestros clientes mediante una gestión responsable, una comunicación clara y un enfoque en la calidad, la eficiencia y el cumplimiento de los alcances acordados.</p>
              </div>
              <div className="rounded-lg border-2 border-primary p-8 sm:p-10">
                <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-accent">Visión</h3>
                <p className="mt-4 text-lg leading-relaxed text-foreground">Consolidarnos como una empresa reconocida por su profesionalismo, capacidad de respuesta y confiabilidad en el desarrollo de obras, servicios y suministro de soluciones afines, fortaleciendo relaciones de largo plazo con clientes de los sectores público y privado y contribuyendo al desarrollo sostenible de nuestro entorno.</p>
              </div>
            </div>
            <h3 className="mt-16 text-2xl font-bold text-primary">Nuestros valores</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((v) => (
                <li key={v.title} className="rounded-lg border border-border p-5">
                  <v.icon className="h-6 w-6 text-accent" aria-hidden />
                  <p className="mt-3 font-display font-bold text-primary">{v.title}</p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Objetivos */}
        <section id="objetivos" className="bg-navy-deep py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead light eyebrow="Objetivos empresariales" title="Nuestras prioridades" />
            <ol className="mt-12 grid gap-px overflow-hidden rounded-lg bg-navy-foreground/15 md:grid-cols-3">
              {OBJECTIVES.map((o, i) => (
                <li key={o.title} className="bg-navy-deep p-8">
                  <span className="font-display text-5xl font-extrabold text-accent">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold text-navy-foreground">{o.title}</h3>
                  <p className="mt-3 text-navy-foreground/75">{o.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Por qué elegirnos */}
        <section className="py-20 sm:py-28" aria-labelledby="why-title">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="eyebrow">¿Por qué elegirnos?</p>
              <h2 id="why-title" className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl">Una relación de trabajo clara y completa</h2>
              <a href="#contacto" className={`${btnAccent} mt-8`}>Solicitar cotización</a>
            </div>
            <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {WHY.map((w) => (
                <li key={w.title} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-accent/10 text-accent"><w.icon className="h-5 w-5" aria-hidden /></span>
                  <div>
                    <h3 className="font-bold text-primary">{w.title}</h3>
                    <p className="mt-1.5 text-muted-foreground">{w.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Sectores */}
        <section id="sectores" className="bg-muted py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead eyebrow="Sectores atendidos" title="¿A quién atendemos?" />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SECTORS.map((s) => (
                <li key={s.label} className="flex items-center gap-4 rounded-lg border border-border bg-card p-5">
                  <s.icon className="h-7 w-7 shrink-0 text-primary" aria-hidden />
                  <span className="font-semibold text-foreground">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[2fr_3fr]">
            <div>
              <SectionHead eyebrow="Contacto y cotización" title="Hablemos de tu próximo proyecto" intro="Cuéntanos qué necesitas. En REDROCK TECNOCONSTRUCCIÓN podemos revisar el alcance de tu proyecto y orientarte sobre las soluciones disponibles en construcción, mantenimiento, consultoría y proveeduría." />
              <ul className="mt-8 space-y-4">
                <li><a href={`mailto:${EMAIL}`} className="focus-ring flex items-center gap-3 rounded-sm font-semibold text-primary hover:text-accent"><Mail className="h-5 w-5 text-accent" aria-hidden />{EMAIL}</a></li>
                {PHONES.map((p) => (
                  <li key={p.intl}><a href={telLink(p.intl)} className="focus-ring flex items-center gap-3 rounded-sm font-semibold text-primary hover:text-accent"><Phone className="h-5 w-5 text-accent" aria-hidden />{p.display}</a></li>
                ))}
                <li className="flex items-start gap-3 text-muted-foreground"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />Calle Santana 6538, Oficina 6, Col. San Antonio Cacalotepec, C.P. 72828, San Andrés Cholula, Puebla.</li>
              </ul>
              <div className="mt-8 rounded-lg border border-border bg-muted p-6">
                <p className="flex items-center gap-2 font-display font-bold text-primary"><MessageCircle className="h-5 w-5 text-accent" aria-hidden />Escríbenos por WhatsApp</p>
                <p className="mt-1 text-sm text-muted-foreground">Elige el número con el que prefieres comunicarte:</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {PHONES.map((p) => (
                    <a key={p.intl} href={waLink(p.intl)} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-4 font-semibold text-primary-foreground transition hover:brightness-125">
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="bg-navy-deep text-navy-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
          <div>
            <Logo light />
            <p className="mt-4 text-sm text-navy-foreground/70">REDROCK TECNOCONSTRUCCIÓN S.A. DE C.V.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="#contacto" className={`${btnAccent} min-h-11 text-sm`}>Solicitar cotización</a>
            </div>
          </div>
          <nav aria-label="Pie de página">
            <p className="font-display font-bold">Secciones</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {NAV.map((n) => <li key={n.href}><a href={n.href} className="focus-ring rounded-sm text-navy-foreground/75 hover:text-accent">{n.label}</a></li>)}
            </ul>
          </nav>
          <div>
            <p className="font-display font-bold">Contacto</p>
            <ul className="mt-4 space-y-2 text-sm text-navy-foreground/75">
              <li><a href={`mailto:${EMAIL}`} className="focus-ring rounded-sm hover:text-accent">{EMAIL}</a></li>
              {PHONES.map((p) => <li key={p.intl}><a href={telLink(p.intl)} className="focus-ring rounded-sm hover:text-accent">{p.display}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="border-t border-navy-foreground/15">
          <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-navy-foreground/60 sm:px-6">© {year} REDROCK TECNOCONSTRUCCIÓN S.A. DE C.V. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  );
}
