// js/eventoRake.js
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  arrayUnion,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";

const db = getFirestore(app);

const DOC_ARCO_PATH = ["mundoEstado", "arco_anomander_rake"];

// Paleta "Amarillo Luna Maldita" para reinos reconquistados por Engendro de Luna
export const ESTILO_LUNA_MALDITA = {
  estado: "luna_maldita",
  colorLomo: "#c9a227",
  colorBorde: "#8c6d14",
  fondoTarjeta: "linear-gradient(160deg, #1d1911 0%, #2c2310 65%, #14120e 100%)",
  acentoTexto: "#e5c454",
  etiqueta: "🌑 Reconquistado · Engendro de Luna"
};

const REINOS_CANDIDATOS = [
  { id: "fantasia", nombre: "Fantasía" },
  { id: "terror", nombre: "Terror" },
  { id: "historica", nombre: "Histórica" },
  { id: "ciencia_ficcion", nombre: "Ciencia Ficción" },
  { id: "novela_negra", nombre: "Novela Negra" }
];

const CRONICAS_RESPALDO = {
  1: {
    subtitulo: "Temporada I · Episodio VI — La Sombra sobre el Umbral",
    cuerpo:
      "Una mole flotante de piedra oscura y niebla cenicienta rasga el cielo de los reinos de tinta: Engendro de Luna ha llegado. Bajo el filo de Dragnipur y la mirada implacable de Anomander Rake, el reino de {{REINO}} cae bajo el yugo de una reconquista maldita, teñido de un amarillo enfermizo que pesa sobre cada página."
  },
  2: {
    subtitulo: "Temporada II · Episodio VI — El Avance de la Luna Maldita",
    cuerpo:
      "La guerra en el mundo de la lectura recrudece. Anomander Rake no se detiene en su primer bastión: Engendro de Luna proyecta su sombra sobre las rutas del Atlas y estrecha el cerco alrededor de {{REINO}}. Los tomos parecen más densos y el aire de la taberna huele a ceniza y acero antiguo."
  },
  3: {
    subtitulo: "Temporada III · Episodio VI — El Repliegue del Señor de Engendro de Luna",
    cuerpo:
      "Tras tres estaciones resistiendo el asedio, la voluntad conjunta de los lectores quiebra el avance de la amenaza. Anomander Rake, midiendo el coste de la contienda en este mundo de tinta, ordena el repliegue de Engendro de Luna y abandona el territorio. La luz regresa a {{REINO}} y la maldición amarilla se disipa."
  }
};

const WORKER_CRONICA_RAKE_URL = "https://rake.darthamat.workers.dev/";

export async function generarCronicaRakeDesdeWorker({
  temporada,
  episodio,
  fase,
  reinoId,
  reinoNombre,
  libroReferencia = "",
  tituloObra = ""
}) {
  if (!WORKER_CRONICA_RAKE_URL || WORKER_CRONICA_RAKE_URL.includes("TU-WORKER")) {
    return "";
  }

  try {
    const resp = await fetch(WORKER_CRONICA_RAKE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        temporada,
        episodio,
        fase,
        reinoId,
        reinoNombre,
        libroReferencia,
        tituloObra
      })
    });

    if (!resp.ok) return "";

    const data = await resp.json();
    return String(data?.cronica || "").trim();
  } catch (_) {
    return "";
  }
}


function normalizarClaveReino(valor = "") {
  return String(valor)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9_]+/g, "_");
}

function formatearNombreReino(generoId = "fantasia", generoTexto = "") {
  if (generoTexto && String(generoTexto).trim()) return String(generoTexto).trim();
  const encontrado = REINOS_CANDIDATOS.find((r) => r.id === generoId);
  if (encontrado) return encontrado.nombre;
  return generoId.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

async function elegirReinoObjetivo(userId) {
  try {
    const atlasSnap = await getDocs(collection(db, `aventureros/${userId}/atlas`));
    const generosUsuario = [];
    atlasSnap.forEach((d) => {
      const data = d.data() || {};
      const libroRef =
        data.ultimoLibroTitulo ||
        data.ultimoLibro ||
        data.libro ||
        data.titulo ||
        "";
      generosUsuario.push({
        id: normalizarClaveReino(d.id || data.genero || "fantasia"),
        nombre: formatearNombreReino(d.id, data.genero),
        libroReferencia: String(libroRef).trim()
      });
    });

    if (generosUsuario.length > 0) {
      return generosUsuario[Math.floor(Math.random() * generosUsuario.length)];
    }
  } catch (_) {}

  const base = REINOS_CANDIDATOS[Math.floor(Math.random() * REINOS_CANDIDATOS.length)];
  return { ...base, libroReferencia: "" };
}

async function sincronizarEstadoAtlasReino(userId, reinoId, reinoNombre, activoAsedio) {
  if (!userId || !reinoId) return;
  const atlasRef = doc(db, `aventureros/${userId}/atlas`, reinoId);
  await setDoc(
    atlasRef,
    {
      genero: reinoNombre,
      estadoTerritorio: activoAsedio ? ESTILO_LUNA_MALDITA.estado : null,
      ultimaActualizacion: serverTimestamp()
    },
    { merge: true }
  );
}

/**
 * Sincroniza el arco de 3 temporadas para el episodio 6 actual y muestra
 * el modal oscuro UNA SOLA VEZ por cada hito (t1_ep6, t2_ep6, t3_ep6).
 *
 * @param {Object} params
 * @param {string} params.userId
 * @param {number} params.temporada - 1, 2 o 3
 * @param {number} params.episodio - número de episodio actual
 * @param {Function} [params.generarCronicaFn] - opcional: async ({ temporada, fase, reinoNombre }) => string
 */
export async function comprobarYMostrarEventoRakeEp6({
  userId,
  temporada,
  episodio,
  imagenUrl = "./assets/images/Gardens1.jpg",
  generarCronicaFn = null
}) {
  const numTemporada = Number(temporada);
  const numEpisodio = Number(episodio);

  if (!userId || numEpisodio !== 6 || numTemporada < 1 || numTemporada > 3) {
    return { mostrado: false, fase: 0 };
  }

  const claveHito = `t${numTemporada}_ep6`;
  const userRef = doc(db, "aventureros", userId);
  const userSnap = await getDoc(userRef);
  const userData = userSnap.exists() ? userSnap.data() : {};

  const modalesVistos = Array.isArray(userData?.arcoRake?.modalesVistos)
    ? userData.arcoRake.modalesVistos
    : [];

  const arcoRef = doc(db, DOC_ARCO_PATH[0], DOC_ARCO_PATH[1]);
  const arcoSnap = await getDoc(arcoRef);
  let estadoGlobal = arcoSnap.exists()
    ? arcoSnap.data()
    : {
        activo: false,
        faseActual: 0,
        reinoObjetivoId: null,
        reinoObjetivoNombre: null,
        libroReferencia: "",
        cronicasPorFase: {}
      };

  let reinoId = estadoGlobal.reinoObjetivoId;
  let reinoNombre = estadoGlobal.reinoObjetivoNombre;
  let libroReferencia = String(estadoGlobal.libroReferencia || "").trim();

  if (!reinoId) {
    const elegido = await elegirReinoObjetivo(userId);
    reinoId = elegido.id;
    reinoNombre = elegido.nombre;
    libroReferencia = String(elegido.libroReferencia || "").trim();
  } else {
    reinoNombre = formatearNombreReino(reinoId, reinoNombre);
  }

  const faseObjetivo = numTemporada; // 1 -> T1 Ep6, 2 -> T2 Ep6, 3 -> T3 Ep6
  const cronicasPorFase = { ...(estadoGlobal.cronicasPorFase || {}) };

  if (!cronicasPorFase[String(faseObjetivo)]) {
    let textoCronica = "";
    if (typeof generarCronicaFn === "function") {
      try {
        textoCronica =
          (await generarCronicaFn({
            temporada: numTemporada,
            episodio: numEpisodio,
            fase: faseObjetivo,
            reinoId,
            reinoNombre,
            libroReferencia
          })) || "";
      } catch (_) {}
    }

    if (!textoCronica) {
      const plantilla = CRONICAS_RESPALDO[faseObjetivo] || CRONICAS_RESPALDO[1];
      textoCronica = plantilla.cuerpo.replace(/\{\{REINO\}\}/g, reinoNombre);
    }
    cronicasPorFase[String(faseObjetivo)] = textoCronica;
  }

  const debeAvanzarFase = Number(estadoGlobal.faseActual || 0) < faseObjetivo;
  const activoTrasHito = faseObjetivo < 3;

  if (debeAvanzarFase || !estadoGlobal.reinoObjetivoId || estadoGlobal.libroReferencia === undefined) {
    estadoGlobal = {
      ...estadoGlobal,
      activo: activoTrasHito,
      faseActual: Math.max(Number(estadoGlobal.faseActual || 0), faseObjetivo),
      reinoObjetivoId: reinoId,
      reinoObjetivoNombre: reinoNombre,
      libroReferencia,
      cronicasPorFase,
      actualizadoEn: serverTimestamp()
    };
    await setDoc(arcoRef, estadoGlobal, { merge: true });
  }

  // Sincroniza el estado del reino en el Atlas del usuario
  await sincronizarEstadoAtlasReino(userId, reinoId, reinoNombre, estadoGlobal.activo);

  // Si este usuario ya vio el modal de este episodio 6, no se vuelve a abrir
  if (modalesVistos.includes(claveHito)) {
    return {
      mostrado: false,
      claveHito,
      fase: estadoGlobal.faseActual,
      reinoId,
      reinoNombre,
      activo: estadoGlobal.activo
    };
  }

  const plantillaMeta = CRONICAS_RESPALDO[faseObjetivo] || CRONICAS_RESPALDO[1];
  const cronicaTexto = cronicasPorFase[String(faseObjetivo)];

  await abrirModalEngendroDeLuna({
    fase: faseObjetivo,
    subtitulo: plantillaMeta.subtitulo,
    titulo:
      faseObjetivo === 3
        ? "ANOMANDER RAKE SE REPLIEGA DE ENGENDRO DE LUNA"
        : faseObjetivo === 2
        ? "LA SOMBRA DE ENGENDRO DE LUNA AVANZA"
        : "ENGENDRO DE LUNA IRRUMPE EN EL ATLAS",
    reinoNombre,
    narracion: cronicaTexto,
    imagenUrl,
    esRetirada: faseObjetivo === 3
  });

  // Marca este hito como visto una única vez para este aventurero
  await updateDoc(userRef, {
    "arcoRake.modalesVistos": arrayUnion(claveHito),
    "arcoRake.ultimaFaseVista": faseObjetivo
  });

  return {
    mostrado: true,
    claveHito,
    fase: faseObjetivo,
    reinoId,
    reinoNombre,
    activo: estadoGlobal.activo
  };
}

function renderizarEscenaEngendroDeLuna({ imagenUrl, reinoNombre, esRetirada }) {
  const colorResplandor = esRetirada
    ? "rgba(159, 211, 165, 0.24)"
    : "rgba(218, 179, 56, 0.28)";
  const colorLuzCiudad = esRetirada ? "#9fd3a5" : "#e2be4b";

  const escenaFallbackSvg = `
    <svg viewBox="0 0 420 300" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cieloMoonVert" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#07070b" />
          <stop offset="55%" stop-color="#151318" />
          <stop offset="100%" stop-color="#0b0a0d" />
        </linearGradient>
        <radialGradient id="haloFlotanteVert" cx="50%" cy="35%" r="48%">
          <stop offset="0%" stop-color="${colorResplandor}" />
          <stop offset="100%" stop-color="rgba(0,0,0,0)" />
        </radialGradient>
        <linearGradient id="rocaFlotanteVert" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#26232c" />
          <stop offset="100%" stop-color="#0d0c10" />
        </linearGradient>
      </defs>

      <rect width="420" height="300" fill="url(#cieloMoonVert)" />
      <ellipse cx="210" cy="105" rx="165" ry="90" fill="url(#haloFlotanteVert)" />

      <circle cx="65" cy="42" r="1.4" fill="${colorLuzCiudad}" opacity="0.7" />
      <circle cx="135" cy="28" r="1" fill="#ffffff" opacity="0.5" />
      <circle cx="325" cy="36" r="1.4" fill="${colorLuzCiudad}" opacity="0.65" />
      <circle cx="375" cy="64" r="1.1" fill="#ffffff" opacity="0.45" />

      <g fill="#121116" stroke="#25222d" stroke-width="1">
        <rect x="20" y="218" width="34" height="82" />
        <rect x="58" y="202" width="30" height="98" />
        <rect x="92" y="224" width="38" height="76" />
        <rect x="135" y="208" width="32" height="92" />
        <rect x="172" y="220" width="42" height="80" />
        <rect x="220" y="206" width="34" height="94" />
        <rect x="260" y="222" width="38" height="78" />
        <rect x="304" y="204" width="36" height="96" />
        <rect x="346" y="218" width="52" height="82" />
      </g>

      <g fill="${colorLuzCiudad}" opacity="0.55">
        <rect x="66" y="212" width="3" height="4" />
        <rect x="74" y="220" width="3" height="4" />
        <rect x="144" y="218" width="3" height="4" />
        <rect x="186" y="230" width="3" height="4" />
        <rect x="314" y="214" width="3" height="4" />
        <rect x="358" y="228" width="3" height="4" />
      </g>

      <g class="moonspawn-flotante">
        <polygon points="125,102 295,102 262,144 224,134 210,164 194,134 156,144" fill="url(#rocaFlotanteVert)" stroke="${colorLuzCiudad}" stroke-opacity="0.45" stroke-width="1.2" />
        <rect x="158" y="76" width="22" height="26" fill="#18161d" stroke="${colorLuzCiudad}" stroke-opacity="0.35" />
        <rect x="196" y="62" width="28" height="40" fill="#1d1a23" stroke="${colorLuzCiudad}" stroke-opacity="0.5" />
        <polygon points="196,62 210,40 224,62" fill="#292432" stroke="${colorLuzCiudad}" stroke-opacity="0.5" />
        <rect x="240" y="78" width="20" height="24" fill="#18161d" stroke="${colorLuzCiudad}" stroke-opacity="0.35" />
      </g>
    </svg>
  `;

  if (!imagenUrl) {
    return `<div class="moonspawn-escena">${escenaFallbackSvg}</div>`;
  }

  return `
    <div class="moonspawn-escena">
      <img
        src="${imagenUrl}"
        alt="Engendro de Luna flotando sobre ${reinoNombre}"
        class="moonspawn-img moonspawn-flotante"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
      />
      <div class="moonspawn-fallback" style="display:none; width:100%; height:100%;">
        ${escenaFallbackSvg}
      </div>
    </div>
  `;
}

function abrirModalEngendroDeLuna({
  titulo,
  subtitulo,
  reinoNombre,
  narracion,
  imagenUrl = "./assets/images/Gardens1.jpg",
  esRetirada = false
}) {
  return new Promise((resolve) => {
    const existente = document.getElementById("modal-engendro-luna");
    if (existente) existente.remove();

    const colorBorde = esRetirada ? "#6f8f72" : "#bfa036";
    const colorAcento = esRetirada ? "#9fd3a5" : "#e3c24f";
    const colorBrillo = esRetirada
      ? "rgba(159, 211, 165, 0.22)"
      : "rgba(218, 179, 56, 0.24)";

    const overlay = document.createElement("div");
    overlay.id = "modal-engendro-luna";
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 10050;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 14px;
      background: radial-gradient(circle at top, rgba(212, 177, 58, 0.16), rgba(5, 5, 8, 0.94) 68%);
      backdrop-filter: blur(4px);
    `;

    overlay.innerHTML = `
      <style>
        @keyframes levitarEngendro {
          0%, 100% { transform: translateY(0px) scale(1.03); }
          50% { transform: translateY(-6px) scale(1.045); }
        }
        @keyframes pulsoLunaMaldita {
          0%, 100% { box-shadow: 0 0 28px rgba(0, 0, 0, 0.92), 0 0 14px ${colorBrillo}; }
          50% { box-shadow: 0 0 36px rgba(0, 0, 0, 0.96), 0 0 26px ${colorBrillo}; }
        }
        #modal-engendro-luna .moonspawn-caja {
          width: 100%;
          max-width: 480px;
          max-height: 90vh;
          overflow-y: auto;
          background: linear-gradient(180deg, #131117 0%, #09080b 100%);
          color: #ece6d5;
          border: 1px solid ${colorBorde};
          border-radius: 8px;
          padding: 18px 20px;
          font-family: 'Cinzel', Georgia, serif;
          animation: pulsoLunaMaldita 4.2s ease-in-out infinite;
        }
        #modal-engendro-luna .moonspawn-escena {
          position: relative;
          width: 100%;
          height: 270px;
          margin-bottom: 14px;
          border-radius: 6px;
          overflow: hidden;
          border: 1px solid rgba(212, 177, 58, 0.35);
          background: #09080c;
        }
        @media (min-width: 640px) {
          #modal-engendro-luna .moonspawn-escena {
            height: 300px;
          }
        }
        #modal-engendro-luna .moonspawn-escena::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(180deg, rgba(212, 177, 58, 0.06) 0%, rgba(11, 10, 13, 0.72) 100%);
        }
        #modal-engendro-luna .moonspawn-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 25%;
          display: block;
        }
        #modal-engendro-luna .moonspawn-flotante {
          transform-origin: center center;
          animation: levitarEngendro 5.5s ease-in-out infinite;
        }
      </style>

      <div role="dialog" aria-modal="true" class="moonspawn-caja">
        ${renderizarEscenaEngendroDeLuna({ imagenUrl, reinoNombre, esRetirada })}

        <div style="
          font-size: 0.76rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: ${colorAcento};
          margin-bottom: 6px;
        ">${subtitulo}</div>

        <h2 style="
          margin: 0 0 10px 0;
          font-size: 1.22rem;
          line-height: 1.3;
          color: #f7eed2;
        ">🌑 ${titulo}</h2>

        <div style="
          display: inline-block;
          margin-bottom: 12px;
          padding: 4px 10px;
          border-radius: 4px;
          font-size: 0.8rem;
          font-family: sans-serif;
          background: rgba(212, 177, 58, 0.12);
          border: 1px solid rgba(212, 177, 58, 0.45);
          color: ${colorAcento};
        ">
          Reino afectado: <strong>${reinoNombre}</strong> · ${esRetirada ? "Liberado" : "Amarillo Luna Maldita"}
        </div>

        <p style="
          margin: 0 0 18px 0;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 0.96rem;
          line-height: 1.6;
          color: #dcd4c0;
        ">${narracion}</p>

        <div style="display: flex; justify-content: flex-end;">
          <button id="btn-cerrar-modal-rake" type="button" style="
            cursor: pointer;
            padding: 10px 18px;
            border-radius: 5px;
            border: 1px solid ${colorBorde};
            background: rgba(212, 177, 58, 0.16);
            color: #fff6d6;
            font-family: 'Cinzel', Georgia, serif;
            font-size: 0.9rem;
            letter-spacing: 0.04em;
          ">
            ${esRetirada ? "Sellar la Crónica" : "Afrontar la Amenaza"}
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const btnCerrar = overlay.querySelector("#btn-cerrar-modal-rake");
    const cerrar = () => {
      overlay.remove();
      resolve();
    };

    btnCerrar.addEventListener("click", cerrar);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) cerrar();
    });
  });
}

export function extraerNumeroTemporada(estadoTemporada = {}) {
  const candidatos = [
    estadoTemporada.temporadaNumero,
    estadoTemporada.temporada,
    estadoTemporada.temporadaId,
    estadoTemporada.nombreTemporada
  ];

  for (const valor of candidatos) {
    if (typeof valor === "number" && Number.isInteger(valor)) {
      return valor;
    }
    if (typeof valor === "string") {
      const match = valor.match(/(\d+)/);
      if (match) return Number(match[1]);
    }
  }

  return 0;
}

export async function evaluarEventoRakeSiCorresponde({
  userId,
  temporada,
  episodio,
  imagenUrl = "./assets/images/Gardens1.jpg",
  generarCronicaFn = null
}) {
  const numTemporada = Number(temporada);
  const numEpisodio = Number(episodio);

  if (!userId || numEpisodio !== 6 || numTemporada < 1 || numTemporada > 3) {
    return { mostrado: false, motivo: "fuera_de_hito" };
  }

  return await comprobarYMostrarEventoRakeEp6({
    userId,
    temporada: numTemporada,
    episodio: numEpisodio,
    imagenUrl,
    generarCronicaFn
  });
}

export function normalizarReinoParaHexAtlas(reino = "") {
  const g = String(reino || "").toLowerCase();
  if (g.includes("fantasía") || g.includes("fantasia")) return "fantasia";
  if (g.includes("misterio") || g.includes("terror") || g.includes("thriller") || g.includes("negra")) {
    return "misterio";
  }
  if (g.includes("ciencia") || g.includes("ciencia-ficción") || g.includes("sci-fi")) {
    return "ciencia";
  }
  if (g.includes("ficcion") || g.includes("ficción") || g.includes("novela")) {
    return "ficcion";
  }
  return "erudito";
}
