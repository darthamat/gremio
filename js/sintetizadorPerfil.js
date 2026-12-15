/**
 * js/sintetizadorPerfil.js
 * Genera resúmenes narrativos y arquetipos del perfil del lector
 * basándose en rasgos, cicatrices, equipo y atributos D&D acumulados.
 */

import { calcularEstadoAventurero, calcularStatsTotales } from "./sistemaGamificacion.js";

function normalizarListaHuellas(datos) {
  if (!datos) return [];

  if (Array.isArray(datos)) {
    return datos.map((item, idx) => {
      if (typeof item === "string") {
        return { id: item, nombre: item, contador: 1 };
      }
      const id = item?.id || `item_${idx}`;
      const nombre = String(item?.nombre || item?.titulo || id).trim();
      const contador = Number(item?.contador || item?.acumulaciones || 1) || 1;
      return { ...item, id, nombre, contador };
    });
  }

  if (typeof datos === "object") {
    return Object.entries(datos).map(([id, val]) => {
      if (typeof val === "object" && val !== null) {
        const nombre = String(val.nombre || val.titulo || id).trim();
        const contador = Number(val.contador || val.acumulaciones || 1) || 1;
        return { id, ...val, nombre, contador };
      }
      return {
        id,
        nombre: id,
        contador: typeof val === "number" ? val : 1
      };
    });
  }

  return [];
}

function limpiarTextoComparacion(texto = "") {
  return String(texto)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const ARQUETIPOS_REGLAS = [
  // 1. Combinaciones rasgo + cicatriz (matices más complejos; exigen bagaje real)
  {
    clavesRasgo: ["worldbuilding", "cosmico", "vision_epica", "vision epica", "mitic", "fantasi", "sueno", "asombro"],
    clavesCicatriz: ["evasion", "elegido", "mundano", "irreal", "paralisis"],
    titulo: "El Soñador Desterrado"
  },
  {
    clavesRasgo: ["critico", "analit", "erudito", "logica", "abstraccion", "premisas", "discurso", "empiric"],
    clavesCicatriz: ["cinismo", "escepticismo", "frialdad", "desilusion", "pedanteria", "intelectualizacion"],
    titulo: "El Filósofo Escéptico"
  },
  {
    clavesRasgo: ["valentia", "resiliencia", "voluntad", "coraje", "estres", "presion", "autorregulacion"],
    clavesCicatriz: ["hipervigilancia", "desconfianza", "sospecha", "alarma", "ansiedad", "nerviosismo"],
    titulo: "El Centinela de la Vigilia"
  },
  {
    clavesRasgo: ["deduccion", "psicologia", "incoherencias", "microexpresiones", "sombra", "reserva", "motivaciones"],
    clavesCicatriz: ["sospecha", "escepticismo", "frialdad", "pruebas", "desconfianza"],
    titulo: "El Sabueso de las Sombras"
  },
  {
    clavesRasgo: ["sensibilidad", "metaforico", "sintesis_expresiva", "estetica", "empatia", "afectiv", "intimidad"],
    clavesCicatriz: ["melancolia", "vulnerable", "idealismo", "refugio", "sobreanalisis", "desamor", "intensidad"],
    titulo: "El Poeta Herido"
  },
  {
    clavesRasgo: ["prospectivo", "tecnologic", "paradigma", "especulativo", "planetaria", "cientific"],
    clavesCicatriz: ["distopia", "pequenez", "artificial", "impaciencia", "ecoansiedad", "agotamiento", "niebla"],
    titulo: "El Profeta de la Frontera"
  },

  // 2. Arquetipos principales por familia de rasgos
  {
    clavesRasgo: ["worldbuilding", "cosmico", "vision_epica", "vision epica", "arquetipos", "mitic", "heroico", "leyenda"],
    titulo: "El Arquitecto de Mundos"
  },
  {
    clavesRasgo: ["sensibilidad", "metaforico", "sintesis_expresiva", "estetica", "lexica", "simbolica", "contemplativa", "resonancia"],
    titulo: "El Bardo de las Sutilezas"
  },
  {
    clavesRasgo: ["estres", "observacion_aguda", "observacion aguda", "miedo", "riesgos", "presion", "autorregulacion", "catartico"],
    titulo: "El Caminante del Umbral"
  },
  {
    clavesRasgo: ["pensamiento_critico", "pensamiento critico", "temporal", "cultura_general", "causal", "fuentes", "geopolitica", "historica", "historiador"],
    titulo: "El Cronista de los Siglos"
  },
  {
    clavesRasgo: ["argumentativa", "flexibilidad_mental", "abstraccion", "etico", "criterio_propio", "ambiguedad", "premisas", "metacognicion", "valores"],
    titulo: "El Dialéctico de la Razón"
  },
  {
    clavesRasgo: ["prospectivo", "tecnologic", "paradigma", "especulativo", "planetaria", "adaptabilidad", "cientific", "tecnico"],
    titulo: "El Explorador del Mañana"
  },
  {
    clavesRasgo: ["deduccion", "psicologia", "incoherencias", "metodica", "imparcialidad", "conductual", "pragmatismo_social", "reserva", "intereses"],
    titulo: "El Detective de la Bruma"
  },
  {
    clavesRasgo: ["estructuracion", "interdisciplinar", "sintesis", "metodologico", "pedagogia", "discurso", "multidisciplinar", "tesis", "densidad"],
    titulo: "El Erudito de la Síntesis"
  },
  {
    clavesRasgo: ["trayectorias", "exito", "vicario", "humildad_de_vida", "crisis", "contexto", "legado", "procesos", "caracter", "adversidad"],
    titulo: "El Guardián de las Vidas"
  },
  {
    clavesRasgo: ["relacional", "afectiv", "elocuencia", "necesidades", "fricciones", "cuidado", "valentia_afectiva", "intimidad", "vinculante"],
    titulo: "El Tejedor de Vínculos"
  },
  {
    clavesRasgo: ["universal", "sostenida", "lenguaje", "permanencia", "atemporalidad", "tragedia", "naturaleza_humana", "gusto_formado", "lento", "tradicion"],
    titulo: "El Custodio de los Clásicos"
  },
  {
    clavesRasgo: ["intuicion_afortunada", "claridad_sostenida", "corazon_templado", "audacia_del_azar", "segundo_aliento", "suerte", "azar"],
    titulo: "El Aventurero de la Fortuna"
  },
  {
    clavesRasgo: ["observador", "valentia", "detallista", "imaginativo", "paciente", "curioso", "organizada", "pragmatismo"],
    titulo: "El Caminante del Gremio"
  }
];

function coincideAlgunaClave(textoLimpio = "", claves = []) {
  return claves.some((clave) => textoLimpio.includes(limpiarTextoComparacion(clave)));
}

/**
 * Algoritmo para determinar el arquetipo dinámico combinando
 * huellas dominantes y el estado actual del aventurero, con requisitos
 * progresivos para que los títulos marcados se ganen con recorrido.
 */
function determinarArquetipoNarrativo(topRasgos = [], topCicatrices = [], estadoActual = {}) {
  const textoRasgos = topRasgos
    .map((r) => limpiarTextoComparacion(`${r?.id || ""} ${r?.nombre || ""}`))
    .join(" ");
  const textoCicatrices = topCicatrices
    .map((c) => limpiarTextoComparacion(`${c?.id || ""} ${c?.nombre || ""}`))
    .join(" ");

  const contRasgoPrincipal = Number(topRasgos[0]?.contador) || 0;
  const sumaTopRasgos = topRasgos.reduce((acc, r) => acc + (Number(r?.contador) || 1), 0);
  const contCicatrizPrincipal = Number(topCicatrices[0]?.contador) || 0;
  const sumaTopCicatrices = topCicatrices.reduce((acc, c) => acc + (Number(c?.contador) || 1), 0);

  // 1. Combinaciones rasgo + cicatriz: exigen rasgo bien asentado y cicatrices con peso real
  const tienePesoCompuesto =
    (contRasgoPrincipal >= 2 || sumaTopRasgos >= 3) &&
    (contCicatrizPrincipal >= 2 || sumaTopCicatrices >= 2);

  if (tienePesoCompuesto) {
    for (const regla of ARQUETIPOS_REGLAS) {
      if (regla.clavesCicatriz && regla.clavesCicatriz.length > 0) {
        if (
          coincideAlgunaClave(textoRasgos, regla.clavesRasgo) &&
          coincideAlgunaClave(textoCicatrices, regla.clavesCicatriz)
        ) {
          return regla.titulo;
        }
      }
    }
  }

  // 2. Arquetipos por familia de rasgos: exigen al menos x2 en el rasgo principal o 3 acumulaciones en total
  const tienePesoArquetipo = contRasgoPrincipal >= 2 || sumaTopRasgos >= 3;

  if (tienePesoArquetipo) {
    for (const regla of ARQUETIPOS_REGLAS) {
      if (!regla.clavesCicatriz || regla.clavesCicatriz.length === 0) {
        if (coincideAlgunaClave(textoRasgos, regla.clavesRasgo)) {
          return regla.titulo;
        }
      }
    }
  }

  return estadoActual.titulo || "Iniciado de las Páginas";
}

/**
 * Genera la narrativa de evolución del Aventurero Lector.
 * @param {Object} estadisticas - Objeto proveniente de Firestore o perfil.js
 * @returns {Object} { tituloArquetipo, resumenTextual, estadoActual, statsTotales }
 */
export function generarResumenEvolucion(estadisticas = {}) {
  const atributosBase = estadisticas.atributos || {};
  const mochila = estadisticas.mochila || estadisticas.objetosMagicos || [];
  const seguidores = estadisticas.seguidores || [];
  const equipoExtra = [
    ...(Array.isArray(mochila) ? mochila : []),
    ...(Array.isArray(seguidores) ? seguidores : [])
  ];

  const listaRasgos = normalizarListaHuellas(estadisticas.rasgos);
  const listaCicatrices = normalizarListaHuellas(estadisticas.cicatrices);

  if (listaRasgos.length === 0 && listaCicatrices.length === 0) {
    const statsBase = calcularStatsTotales(atributosBase, [], [], equipoExtra);
    return {
      tituloArquetipo: "Neófito de las Letras",
      resumenTextual:
        "Aún no has cruzado suficientes páginas para que las lecturas dejen marcas en tu carácter. Tu viaje como aventurero apenas comienza.",
      estadoActual: calcularEstadoAventurero(statsBase, [], []),
      statsTotales: statsBase
    };
  }

  const statsTotales = calcularStatsTotales(atributosBase, listaRasgos, listaCicatrices, equipoExtra);
  const estadoActual = calcularEstadoAventurero(statsTotales, listaRasgos, listaCicatrices);

  const topRasgos = [...listaRasgos].sort((a, b) => (b.contador || 1) - (a.contador || 1)).slice(0, 2);
  const topCicatrices = [...listaCicatrices].sort((a, b) => (b.contador || 1) - (a.contador || 1)).slice(0, 2);

  const tituloArquetipo = determinarArquetipoNarrativo(topRasgos, topCicatrices, estadoActual);

  let texto = "Tras tus travesías a través de las páginas, tu mente ha experimentado una transformación evidente. ";

  if (topRasgos.length > 0) {
    const nombresR = topRasgos
      .map((r) => `<strong>${r.nombre}</strong> (x${r.contador || 1})`)
      .join(" y ");
    texto += `La lectura constante ha forjado en ti rasgos como ${nombresR}, otorgándote una perspicacia y sensibilidad singulares ante el mundo. `;
  }

  if (topCicatrices.length > 0) {
    const nombresC = topCicatrices
      .map((c) => `<strong>${c.nombre}</strong> (x${c.contador || 1})`)
      .join(" y ");
    texto += `Sin embargo, cada historia profunda exige su tributo: cargas con la marca de ${nombresC}, lo que añade matices de cautela, distancia o dilemas a tu carácter. `;
  }

  const esEquilibradoGenerico =
    String(estadoActual?.titulo || "").toLowerCase().includes("equilibrado");

  if (esEquilibradoGenerico && tituloArquetipo !== "Neófito de las Letras" && tituloArquetipo !== estadoActual?.titulo) {
    texto += `Aunque mantienes un pulso sereno ante el camino, tu huella lectora te define hoy como <strong>${tituloArquetipo}</strong>. No vuelves de un libro siendo la misma persona: te transformas en un aventurero más despierto y complejo.`;
  } else {
    texto += `Actualmente, tu espíritu se manifiesta bajo la forma de un <strong>${estadoActual.titulo}</strong>. No vuelves de un libro siendo la misma persona: te transformas en un aventurero más despierto y complejo.`;
  }

  return {
    tituloArquetipo,
    resumenTextual: texto,
    estadoActual,
    statsTotales
  };
}