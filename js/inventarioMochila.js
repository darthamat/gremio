export const CAPACIDAD_MOCHILA_BASE = 12;

export function obtenerCapacidadMochila(aventurero = {}) {
  const base = Number(aventurero?.capacidadMochila) || CAPACIDAD_MOCHILA_BASE;
  const bonoConstitucion = Math.max(
    0,
    Math.floor(((Number(aventurero?.constitucion) || 10) - 10) / 4)
  );
  const mejorasForja = Math.max(0, Number(aventurero?.mejorasMochila) || 0);
  return base + bonoConstitucion + mejorasForja;
}

export function calcularHuecosOcupados(mochila = []) {
  return Array.isArray(mochila) ? mochila.filter(Boolean).length : 0;
}

/**
 * Comprueba si cabe un objeto nuevo (1 objeto = 1 hueco).
 * No muta la mochila original.
 */
export function evaluarIngresoEnMochila(aventurero = {}, objetoNuevo = {}) {
  const mochilaActual = Array.isArray(aventurero?.mochila)
    ? aventurero.mochila.filter(Boolean)
    : [];
  const capacidad = obtenerCapacidadMochila(aventurero);
  const huecosActuales = calcularHuecosOcupados(mochilaActual);

  if (huecosActuales >= capacidad) {
    return {
      ok: false,
      motivo: "MOCHILA_LLENA",
      huecosActuales,
      huecosResultantes: huecosActuales + 1,
      capacidad
    };
  }

  const siguienteMochila = [
    ...mochilaActual,
    {
      ...objetoNuevo,
      equipado: Boolean(objetoNuevo?.equipado)
    }
  ];

  return {
    ok: true,
    mochila: siguienteMochila,
    huecosOcupados: siguienteMochila.length,
    capacidad
  };
}


