import { BANCO_OBJETOS_MAGICOS, OBJETOS_LEGENDARIOS_MAGICOS } from "./objetosMagicos.js";
import { NUEVOS_OBJETOS_EQUIPO } from "./equipo.js";
import { BANCO_SEGUIDORES, BANCO_SEGUIDORES_NORMALIZADO } from "./seguidores.js";

export {
  BANCO_OBJETOS_MAGICOS,
  OBJETOS_LEGENDARIOS_MAGICOS,
  NUEVOS_OBJETOS_EQUIPO,
  BANCO_SEGUIDORES,
  BANCO_SEGUIDORES_NORMALIZADO
};

export const CATALOGO_OBJETOS = [...BANCO_OBJETOS_MAGICOS, ...NUEVOS_OBJETOS_EQUIPO];
export const OBJETOS_DATA = CATALOGO_OBJETOS;

export const MAX_ACOMPANANTES_ABSOLUTO = 4;

export const TRAMOS_LIMITE_POR_PRESTIGIO = [
  { minPrestigio: 0, maxAcompanantes: 1 },
  { minPrestigio: 300, maxAcompanantes: 2 },
  { minPrestigio: 800, maxAcompanantes: 3 },
  { minPrestigio: 1500, maxAcompanantes: 4 }
];

export const TRAMOS_LIMITE_POR_NIVEL = [
  { minNivel: 1, maxAcompanantes: 1 },
  { minNivel: 4, maxAcompanantes: 2 },
  { minNivel: 8, maxAcompanantes: 3 },
  { minNivel: 12, maxAcompanantes: 4 }
];

function normalizarTexto(texto) {
  return String(texto || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function normalizarClaveSeguidor(seg) {
  if (!seg) return "";
  if (typeof seg === "string") return normalizarTexto(seg);
  return normalizarTexto(seg.id || seg.nombre || seg.titulo || "");
}

function buscarFichaObjeto(item) {
  if (!item) return null;
  const idBuscado = typeof item === "object" ? item.id : null;
  const nombreBuscado = normalizarTexto(
    typeof item === "object" ? (item.nombre || item.titulo || "") : item
  );

  return (
    CATALOGO_OBJETOS.find(
      (obj) =>
        (idBuscado && obj.id === idBuscado) ||
        (nombreBuscado &&
          (normalizarTexto(obj.nombre) === nombreBuscado ||
            normalizarTexto(obj.titulo) === nombreBuscado))
    ) || (typeof item === "object" ? item : null)
  );
}

export function obtenerRecompensaAleatoriaLocal() {
  const objetoAleatorio =
    CATALOGO_OBJETOS[Math.floor(Math.random() * CATALOGO_OBJETOS.length)];
  const seguidorAleatorio =
    BANCO_SEGUIDORES_NORMALIZADO[
      Math.floor(Math.random() * BANCO_SEGUIDORES_NORMALIZADO.length)
    ];

  return {
    objeto: objetoAleatorio,
    seguidor: seguidorAleatorio
  };
}

export function calcularBonosObjetosEnLectura(mochila = [], contexto = {}) {
  const generoNorm = normalizarTexto(contexto.genero || "");
  const paginas = Number(contexto.paginas) || 0;
  const esReto = Boolean(contexto.esReto);

  let prestigioBonus = 0;
  let xpBonus = 0;
  let marcapaginasBonus = 0;
  let multiplicadorPrestigio = 1;
  let multiplicadorXp = 1;
  const objetosAplicados = [];

  (Array.isArray(mochila) ? mochila : []).forEach((itemMochila) => {
    if (itemMochila && typeof itemMochila === "object" && itemMochila.equipado === false) {
      return;
    }

    const ficha = buscarFichaObjeto(itemMochila);
    const fx = ficha?.efectos || itemMochila?.efectos;
    if (!fx || typeof fx !== "object") return;

    if (Array.isArray(fx.generos) && fx.generos.length > 0) {
      const coincideGenero = fx.generos.some((g) => normalizarTexto(g) === generoNorm);
      if (!coincideGenero) return;
    }

    if (typeof fx.paginasMinimas === "number" && paginas < fx.paginasMinimas) {
      return;
    }

    if (fx.soloRetos && !esReto) {
      return;
    }

    if (typeof fx.prestigioBonus === "number") prestigioBonus += fx.prestigioBonus;
    if (typeof fx.xpBonus === "number") xpBonus += fx.xpBonus;
    if (typeof fx.marcapaginasBonus === "number") marcapaginasBonus += fx.marcapaginasBonus;

    if (typeof fx.multiplicadorPrestigio === "number" && fx.multiplicadorPrestigio > 0) {
      multiplicadorPrestigio = Math.max(multiplicadorPrestigio, fx.multiplicadorPrestigio);
    }

    if (typeof fx.multiplicadorXp === "number" && fx.multiplicadorXp > 0) {
      multiplicadorXp = Math.max(multiplicadorXp, fx.multiplicadorXp);
    }

    objetosAplicados.push(ficha?.nombre || ficha?.titulo || "Objeto mágico");
  });

  return {
    prestigioBonus,
    xpBonus,
    marcapaginasBonus,
    multiplicadorPrestigio,
    multiplicadorXp,
    objetosAplicados
  };
}

export function obtenerFraseSeguidor(seguidor) {
  if (!seguidor || typeof seguidor !== "object") return null;

  const frases =
    Array.isArray(seguidor.frasesFinalLectura) && seguidor.frasesFinalLectura.length > 0
      ? seguidor.frasesFinalLectura
      : seguidor.frase
      ? [seguidor.frase]
      : [];

  if (frases.length === 0) return null;

  const indice = Math.floor(Math.random() * frases.length);
  return frases[indice];
}

export function obtenerLimiteAcompanantesPorPrestigio(
  prestigioUsuario = 0,
  tramos = TRAMOS_LIMITE_POR_PRESTIGIO,
  topeAbsoluto = MAX_ACOMPANANTES_ABSOLUTO
) {
  const prestigio = Math.max(0, Number(prestigioUsuario) || 0);
  let limite = 1;

  for (const tramo of tramos) {
    if (prestigio >= Number(tramo.minPrestigio || 0)) {
      limite = Number(tramo.maxAcompanantes || limite);
    }
  }

  return Math.min(Math.max(1, limite), topeAbsoluto);
}

export function obtenerLimiteAcompanantesPorNivel(
  nivelUsuario = 1,
  tramos = TRAMOS_LIMITE_POR_NIVEL,
  topeAbsoluto = MAX_ACOMPANANTES_ABSOLUTO
) {
  const nivel = Math.max(1, Number(nivelUsuario) || 1);
  let limite = 1;

  for (const tramo of tramos) {
    if (nivel >= Number(tramo.minNivel || 1)) {
      limite = Number(tramo.maxAcompanantes || limite);
    }
  }

  return Math.min(Math.max(1, limite), topeAbsoluto);
}

export function evaluarSeguidorObtenido({
  seguidorObtenido,
  acompanantesActivos = [],
  prestigioUsuario = 0,
  nivelUsuario = null
}) {
  const actuales = Array.isArray(acompanantesActivos) ? [...acompanantesActivos] : [];
  const prestigio = Number(prestigioUsuario) || 0;
  const limite =
    typeof nivelUsuario === "number" || nivelUsuario
      ? obtenerLimiteAcompanantesPorNivel(nivelUsuario)
      : obtenerLimiteAcompanantesPorPrestigio(prestigioUsuario);

  if (!seguidorObtenido || typeof seguidorObtenido !== "object") {
    return {
      ok: false,
      estado: "invalido",
      limite,
      acompanantesActivos: actuales
    };
  }

  const requisito = Number(
    seguidorObtenido.prestigioRequerido ?? seguidorObtenido.minPrestigio ?? 0
  );
  if (prestigio < requisito) {
    return {
      ok: true,
      estado: "sin_prestigio_suficiente",
      prestigioRequerido: requisito,
      prestigioUsuario: prestigio,
      limite,
      acompanantesActivos: actuales
    };
  }

  const esUnico = seguidorObtenido.unico === true || seguidorObtenido.unico === "true";
  const claveNueva = normalizarClaveSeguidor(seguidorObtenido);
  const yaEstaActivo = actuales.some(
    (item) => normalizarClaveSeguidor(item) === claveNueva
  );

  if (esUnico && yaEstaActivo) {
    return {
      ok: true,
      estado: "duplicado_ignorado",
      limite,
      acompanantesActivos: actuales
    };
  }

  if (actuales.length < limite) {
    return {
      ok: true,
      estado: "anadido",
      limite,
      acompanantesActivos: [...actuales, seguidorObtenido]
    };
  }

  return {
    ok: true,
    estado: "cupo_lleno_elegir",
    limite,
    acompanantesActivos: actuales,
    candidato: seguidorObtenido
  };
}

export function resolverEleccionEnObtencion({
  candidato,
  acompanantesActivos = [],
  prestigioUsuario = 0,
  nivelUsuario = null,
  aceptarNuevo = false,
  idAcompananteADespedir = null
}) {
  const actuales = Array.isArray(acompanantesActivos) ? [...acompanantesActivos] : [];
  const limite =
    typeof nivelUsuario === "number" || nivelUsuario
      ? obtenerLimiteAcompanantesPorNivel(nivelUsuario)
      : obtenerLimiteAcompanantesPorPrestigio(prestigioUsuario);

  if (!aceptarNuevo) {
    return {
      ok: true,
      estado: "nuevo_descartado",
      descartado: candidato || null,
      limite,
      acompanantesActivos: actuales
    };
  }

  const claveSaliente = normalizarClaveSeguidor(idAcompananteADespedir);
  const idx = actuales.findIndex((item) => normalizarClaveSeguidor(item) === claveSaliente);

  if (idx === -1) {
    return {
      ok: false,
      estado: "acompanante_no_encontrado",
      limite,
      acompanantesActivos: actuales
    };
  }

  const [despedido] = actuales.splice(idx, 1);
  const nuevaLista = [...actuales, candidato].slice(0, limite);

  return {
    ok: true,
    estado: "reemplazo_completado",
    despedido,
    incorporado: candidato,
    limite,
    acompanantesActivos: nuevaLista
  };
}