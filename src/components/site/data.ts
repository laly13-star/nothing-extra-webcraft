export const EMAIL = "redrock.tecnoconstruccion@gmail.com";
export const PHONES = [
  { display: "222 596 7779", intl: "522225967779" },
  { display: "222 568 9993", intl: "522225689993" },
];
export const WA_MESSAGE = "Hola, me interesa obtener información sobre los servicios de REDROCK TECNOCONSTRUCCIÓN.";
export const waLink = (intl: string) => `https://wa.me/${intl}?text=${encodeURIComponent(WA_MESSAGE)}`;
export const telLink = (intl: string) => `tel:+${intl}`;

export const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#objetivos", label: "Objetivos" },
  { href: "#sectores", label: "Sectores" },
  { href: "#contacto", label: "Contacto" },
];
