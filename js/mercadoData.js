// Reglas de valoración de objetos en Marcapáginas para el Mercado y el Tendero Virtual.

export const PRECIO_BASE_MARCAPAGINAS = 200;

export const MULTIPLICADORES_RAREZA = {
  "Común": 1,
  "Comun": 1,
  "Poco común": 1.5,
  "Poco comun": 1.5,
  "Rara": 2.5,
  "Épica": 4,
  "Epica": 4,
  "Legendaria": 7
};

export const FACTOR_VENTA_TENDERO = 0.65;

function normalizarRareza(rareza) {
  return String(rareza || "Común")
    .trim()
    .normalize("NFD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .toLowerCase();
}

export function obtenerMultiplicadorRareza(rareza) {
  const claveNorm = normalizarRareza(rareza);
  const entrada = Object.entries(MULTIPLICADORES_RAREZA).find(
    ([k]) => normalizarRareza(k) === claveNorm
  );
  return entrada ? entrada[1] : 1;
}

/**
 * Calcula el precio de mercado sugerido en Marcapáginas según rareza y ranura.
 */
export function calcularPrecioMercado(objeto = {}) {
  const multRareza = obtenerMultiplicadorRareza(objeto.rareza);
  const bonusSlot =
    objeto.slot === "armadura" || objeto.slot === "escudo"
      ? 1.25
      : objeto.slot === "arma" || objeto.slot === "varita"
      ? 1.15
      : 1;

  return Math.max(10, Math.round(PRECIO_BASE_MARCAPAGINAS * multRareza * bonusSlot));
}

/**
 * Calcula lo que paga el tendero virtual al vender un objeto al instante.
 */
export function calcularPrecioTendero(objeto = {}) {
  const precioBaseMercado = calcularPrecioMercado(objeto);
  return Math.max(5, Math.round(precioBaseMercado * FACTOR_VENTA_TENDERO));
}