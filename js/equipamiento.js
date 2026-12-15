export const LIMITES_EQUIPAMIENTO = {
  pequeno: 10,
  arma: 2,
  escudo: 1,
  armadura: 1,
  casco: 1,
  ropa: 1,
  capa: 1,
  anillo: 10,
  varita: 1,
  guante: 1,
  zapatos: 1
};

export function normalizarSlotObjeto(obj = {}) {
  const rawSlot = String(obj.slot || obj.tipoSlot || obj.categoriaSlot || "").trim().toLowerCase();
  if (rawSlot && LIMITES_EQUIPAMIENTO[rawSlot] !== undefined) {
    return rawSlot;
  }
  const tamano = String(obj.tamano || "").trim().toLowerCase();
  if (tamano === "pequeno" || tamano === "pequeño") return "pequeno";
  return "pequeno";
}

export function normalizarTamanoObjeto(obj = {}) {
  if (obj.tamano) return String(obj.tamano).trim();
  const slot = normalizarSlotObjeto(obj);
  if (slot === "pequeno" || slot === "anillo" || slot === "guante" || slot === "zapatos") {
    return "Pequeño";
  }
  if (slot === "armadura" || slot === "escudo" || slot === "arma") {
    return "Grande";
  }
  return "Mediano";
}

export function obtenerObjetosEquipados(mochila = []) {
  if (!Array.isArray(mochila)) return [];
  return mochila.filter((item) => Boolean(item?.equipado));
}

export function alternarEquipadoEnMochila(mochila = [], indice) {
  const copia = mochila.map((item) => ({
    ...item,
    equipado: Boolean(item?.equipado)
  }));

  const objetivo = copia[indice];
  if (!objetivo) {
    return { ok: false, mochila: copia, mensaje: "No se encontró el objeto." };
  }

  if (objetivo.equipado) {
    objetivo.equipado = false;
    return {
      ok: true,
      mochila: copia,
      mensaje: `Has desequipado "${objetivo.nombre || objetivo.titulo || "Objeto"}".`
    };
  }

  const slot = normalizarSlotObjeto(objetivo);
  const limite = LIMITES_EQUIPAMIENTO[slot] ?? 1;
  const ocupados = copia.filter(
    (item, idx) => idx !== indice && item.equipado && normalizarSlotObjeto(item) === slot
  ).length;

  if (ocupados >= limite) {
    return {
      ok: false,
      mochila: copia,
      mensaje: `Límite alcanzado para "${slot}" (${ocupados}/${limite}). Desequipa otro antes.`
    };
  }

  objetivo.equipado = true;
  return {
    ok: true,
    mochila: copia,
    mensaje: `Has equipado "${objetivo.nombre || objetivo.titulo || "Objeto"}".`
  };
}