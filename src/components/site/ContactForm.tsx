import { useState, type FormEvent } from "react";
import { EMAIL } from "./data";

export const SERVICE_OPTIONS = [
  "Construcción de obra civil",
  "Mantenimiento y conservación",
  "Consultoría y servicios afines",
  "Proveeduría de productos, materiales y equipos",
  "Consulta general",
];

type Fields = {
  nombre: string;
  empresa: string;
  correo: string;
  telefono: string;
  servicio: string;
  descripcion: string;
};
const empty: Fields = { nombre: "", empresa: "", correo: "", telefono: "", servicio: "", descripcion: "" };

export function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!f.nombre.trim()) e.nombre = "Escribe tu nombre.";
  if (!f.correo.trim()) e.correo = "Escribe tu correo electrónico.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.correo.trim())) e.correo = "Escribe un correo válido, por ejemplo nombre@empresa.com.";
  if (!f.telefono.trim()) e.telefono = "Escribe un teléfono de contacto.";
  else if (f.telefono.replace(/\D/g, "").length < 10) e.telefono = "El teléfono debe tener al menos 10 dígitos.";
  if (!f.servicio) e.servicio = "Selecciona un servicio de interés.";
  if (!f.descripcion.trim()) e.descripcion = "Describe brevemente tu proyecto.";
  return e;
}

const inputCls =
  "mt-1.5 block w-full rounded-md border border-input bg-card px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/40 aria-[invalid=true]:border-destructive";

export function ContactForm() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [prepared, setPrepared] = useState(false);

  const set = (k: keyof Fields) => (v: string) => setF((p) => ({ ...p, [k]: v }));

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) {
      setPrepared(false);
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    const subject = `Solicitud de cotización – ${f.servicio}`;
    const body = [
      `Nombre: ${f.nombre}`,
      `Empresa: ${f.empresa || "—"}`,
      `Correo: ${f.correo}`,
      `Teléfono: ${f.telefono}`,
      `Servicio de interés: ${f.servicio}`,
      "",
      "Descripción del proyecto:",
      f.descripcion,
    ].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }

  const field = (k: keyof Fields, label: string, required: boolean, el: React.ReactNode) => (
    <div className={k === "descripcion" ? "sm:col-span-2" : ""}>
      <label htmlFor={`f-${k}`} className="text-sm font-semibold text-foreground">
        {label} {required ? <span className="text-accent" aria-hidden>*</span> : <span className="font-normal text-muted-foreground">(opcional)</span>}
      </label>
      {el}
      {errors[k] && (
        <p id={`e-${k}`} className="mt-1.5 text-sm text-destructive">{errors[k]}</p>
      )}
    </div>
  );
  const a = (k: keyof Fields, required = true) => ({
    id: `f-${k}`,
    name: k,
    value: f[k],
    required,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
    className: inputCls,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("nombre", "Nombre", true, <input type="text" autoComplete="name" {...a("nombre")} onChange={(e) => set("nombre")(e.target.value)} />)}
        {field("empresa", "Empresa", false, <input type="text" autoComplete="organization" {...a("empresa", false)} onChange={(e) => set("empresa")(e.target.value)} />)}
        {field("correo", "Correo electrónico", true, <input type="email" autoComplete="email" {...a("correo")} onChange={(e) => set("correo")(e.target.value)} />)}
        {field("telefono", "Teléfono", true, <input type="tel" autoComplete="tel" {...a("telefono")} onChange={(e) => set("telefono")(e.target.value)} />)}
        <div className="sm:col-span-2">
          {field("servicio", "Servicio de interés", true,
            <select {...a("servicio")} onChange={(e) => set("servicio")(e.target.value)}>
              <option value="">Selecciona una opción</option>
              {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>,
          )}
        </div>
        {field("descripcion", "Descripción del proyecto", true, <textarea rows={5} {...a("descripcion")} onChange={(e) => set("descripcion")(e.target.value)} />)}
      </div>
      <p className="mt-5 text-sm text-muted-foreground">
        Al continuar se abrirá tu aplicación de correo con un mensaje prellenado. Deberás enviarlo desde ahí para completar tu solicitud.
      </p>
      <button type="submit" className="focus-ring mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-accent px-6 font-semibold text-accent-foreground transition hover:brightness-110 sm:w-auto">
        Preparar solicitud por correo
      </button>
      <div aria-live="polite">
        {prepared && (
          <p className="mt-5 rounded-md border border-accent/40 bg-accent/10 p-4 text-sm text-foreground">
            Abrimos tu aplicación de correo con los datos de tu solicitud. Revisa el mensaje y presiona “Enviar” para que llegue a {EMAIL}. Si no se abrió, escríbenos directamente a ese correo.
          </p>
        )}
      </div>
    </form>
  );
}
