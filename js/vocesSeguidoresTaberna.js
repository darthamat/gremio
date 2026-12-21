// js/vocesSeguidoresTaberna.js
import { BANCO_SEGUIDORES, BANCO_SEGUIDORES_NORMALIZADO } from "./data/index.js";

const BANCO_ACTIVO =
  Array.isArray(BANCO_SEGUIDORES_NORMALIZADO) && BANCO_SEGUIDORES_NORMALIZADO.length > 0
    ? BANCO_SEGUIDORES_NORMALIZADO
    : BANCO_SEGUIDORES;

const PLANTILLAS_POSTURA = {
  gustado: [
    "Me ha gustado; deja el pulso alto hasta la última página.",
    "Buena marcha: me ha gustado más de lo que esperaba al cruzar el umbral.",
    "Ha dejado buen sabor en el campamento; sin duda me ha gustado."
  ],
  normal: [
    "Ha sido normal: cumple el camino sin deslumbrar ni estorbar.",
    "Paso correcto, ha sido normal; hay tomos que marcan más la guardia.",
    "Ni gloria ni ruina, ha sido normal para lo que hemos visto."
  ],
  no_gustado: [
    "No me ha gustado; se me ha hecho pesado en más de un trecho.",
    "Sinceramente, no me ha gustado: esperaba más filo en la trama.",
    "He mantenido el ojo abierto por lealtad, pero no me ha gustado."
  ]
};

function normalizarClave(item = {}) {
  if (!item) return "";
  if (typeof item === "string") {
    return item.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  const raw = item.id || item.nombre || item.titulo || "";
  return String(raw).trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function deduplicarSeguidoresLocal(seguidores = []) {
  const lista = Array.isArray(seguidores) ? seguidores : [];
  const mapa = new Map();

  for (const raw of lista) {
    if (!raw || typeof raw !== "object") continue;
    const fichaBanco = Array.isArray(BANCO_ACTIVO)
      ? BANCO_ACTIVO.find(
          (b) => (raw.id && b.id === raw.id) || normalizarClave(b) === normalizarClave(raw)
        )
      : null;

    const fusion = fichaBanco
      ? {
          ...fichaBanco,
          ...raw,
          efectos: raw.efectos || fichaBanco.efectos,
          opinionesTaberna: raw.opinionesTaberna || fichaBanco.opinionesTaberna
        }
      : raw;

    const clave = normalizarClave(fusion);
    if (!clave || mapa.has(clave)) continue;
    mapa.set(clave, fusion);
  }

  return Array.from(mapa.values());
}

function puntuacionAleatoria4a7() {
  return Math.floor(Math.random() * 4) + 4; // 4, 5, 6 o 7
}

function elegirPosturaYPuntuacion(seg) {
  const puntuacion = puntuacionAleatoria4a7();
  const claves = ["gustado", "normal", "no_gustado"];
  let postura = claves[Math.floor(Math.random() * claves.length)];

  if (puntuacion === 7 && postura === "no_gustado") postura = "normal";
  if (puntuacion === 4 && postura === "gustado") postura = "normal";

  const frasesSeguidor = Array.isArray(seg?.opinionesTaberna?.[postura])
    ? seg.opinionesTaberna[postura].filter(Boolean)
    : [];
  const opciones = frasesSeguidor.length > 0 ? frasesSeguidor : PLANTILLAS_POSTURA[postura];
  const veredicto = opciones[Math.floor(Math.random() * opciones.length)];

  return { postura, puntuacion, veredicto };
}

function extraerMatizPersonaje(seg) {
  const rol = String(seg?.rol || seg?.clase || seg?.arquetipo || seg?.titulo || "").trim();
  const fraseBase =
    seg?.frase ||
    (Array.isArray(seg?.frases) && seg.frases[0]) ||
    (Array.isArray(seg?.frasesFinalLectura) && seg.frasesFinalLectura[0]) ||
    "";

  const firma = rol ? `(${rol})` : "";
  const guiño = fraseBase ? ` — «${String(fraseBase).slice(0, 75)}»` : "";
  return { firma, guiño };
}

export function generarIntervencionesSeguidoresEnComentario(seguidoresUsuario = [], contexto = {}) {
  const lista = deduplicarSeguidoresLocal(seguidoresUsuario || []);
  if (lista.length === 0) return [];

  const tituloLibro = contexto?.tituloLibro ? String(contexto.tituloLibro).trim() : "";

  return lista.map((seg) => {
    const nombre = seg?.nombre || seg?.titulo || "Compañero";
    const { postura, puntuacion, veredicto } = elegirPosturaYPuntuacion(seg);
    const { firma, guiño } = extraerMatizPersonaje(seg);

    return {
      seguidorId: seg?.id || normalizarClave(seg),
      nombre,
      rol: seg?.rol || seg?.clase || "",
      puntuacion,
      postura,
      texto: `${veredicto}${guiño}`.trim(),
      firma,
      contextoLibro: tituloLibro
    };
  });
}

function escapeHTMLSimple(texto = "") {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderizarIntervencionesSeguidoresHtml(intervenciones = []) {
  if (!Array.isArray(intervenciones) || intervenciones.length === 0) return "";

  const etiquetasPostura = {
    gustado: "Me ha gustado",
    normal: "Ha sido normal",
    no_gustado: "No me ha gustado"
  };

  const filas = intervenciones
    .map((item) => {
      const etiqueta = etiquetasPostura[item.postura] || "Ha sido normal";
      const nombre = escapeHTMLSimple(item.nombre || "Compañero");
      const firma = item.firma ? `<span class="voz-rol">${escapeHTMLSimple(item.firma)}</span>` : "";
      const puntuacion = Number(item.puntuacion || 0);
      const texto = escapeHTMLSimple(item.texto || "");
      const postura = ["gustado", "normal", "no_gustado"].includes(item.postura)
        ? item.postura
        : "normal";

      return `
        <li class="taberna-voz-seguidor postura-${postura}">
          <div class="voz-cabecera">
            <strong>🤝 ${nombre}</strong>
            ${firma}
            <span class="voz-nota">★ ${puntuacion}/7 · ${etiqueta}</span>
          </div>
          <p class="voz-texto">${texto}</p>
        </li>
      `;
    })
    .join("");

  return `
    <div class="taberna-ecos-seguidores">
      <small class="ecos-titulo">Voces del séquito en este comentario</small>
      <ul class="ecos-lista">${filas}</ul>
    </div>
  `;
}