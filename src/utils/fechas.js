const MESES = [
  "ENE",
  "FEB",
  "MAR",
  "ABR",
  "MAY",
  "JUN",
  "JUL",
  "AGO",
  "SEP",
  "OCT",
  "NOV",
  "DIC",
];
const DIAS = [
  "domingo",
  "lunes",
  "martes",
  "miércoles",
  "jueves",
  "viernes",
  "sábado",
];
const MESES_LARGO = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

export function formatearFecha(iso) {
  const f = new Date(iso);
  const horas = f.getHours();
  const min = String(f.getMinutes()).padStart(2, "0");
  const sufijo = horas >= 12 ? "p. m." : "a. m.";
  const hora12 = horas % 12 === 0 ? 12 : horas % 12;
  return {
    dia: String(f.getDate()),
    mes: MESES[f.getMonth()],
    hora: `${hora12}:${min} ${sufijo}`,
  };
}

export function formatearFechaLarga(iso) {
  const f = new Date(iso);
  return `${DIAS[f.getDay()]} ${f.getDate()} de ${MESES_LARGO[f.getMonth()]}`;
}
