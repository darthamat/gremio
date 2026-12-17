// js/perfil.js
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  getDocs,
  arrayUnion,
  arrayRemove,
  increment
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";
import { renderizarEstadisticasAcordeon } from "./perfilEstadisticas.js";
import { procesarRecompensaPorGeneros } from "./sistemaGamificacion.js";
import { actualizarBarraNivelUI } from "./controlNivel.js";
import { BANCO_SEGUIDORES } from "./objetosData.js";
import { generarResumenEvolucion } from "./sintetizadorPerfil.js";

// Módulos del Gremio
import { inicializarBuscadorGremio, abrirBuscadorGremio } from "./buscadorGremio.js";
import { registrarLibroEnBibliotecaYAtlas } from "./gestorLibros.js";
import { generarEnfrentamientoFinal } from "./maestroCalabozo.js";
import { mostrarModalEncuentro } from "./modalCombate.js";
import { asegurarHiloTaberna } from "./taberna.js";
import { calcularEstadoAventurero } from "./sistemaEstados.js";


import {
  comprobarBienvenidaTemporada,
  } from "./temporadas.js";

const auth = getAuth(app);
const db = getFirestore(app);

const DEFAULT_AVATAR_URL =
  "https://res.cloudinary.com/dwuokewzr/image/upload/f_auto/q_auto/copy_of_a599e021d2da1ca05dd6386f21028047_oar2gi.jpg";
const DEFAULT_COVER_URL = "https://via.placeholder.com/150x220?text=Sin+Portada";

// Límites de ranuras de equipamiento
const LIMITES_EQUIPAMIENTO = {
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

let currentUserId = null;
let currentUserDocRef = null;
let misionesLocales = [];

function obtenerNombreItem(item, fallback = "Elemento") {
  if (!item) return fallback;
  return String(item.nombre || item.titulo || item.name || item.title || fallback).trim();
}

function normalizarClave(texto) {
  return String(texto || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function normalizarSlotObjeto(obj = {}) {
  const rawSlot = normalizarClave(obj.slot || obj.tipoSlot || obj.categoriaSlot || "");
  if (rawSlot && LIMITES_EQUIPAMIENTO[rawSlot] !== undefined) {
    return rawSlot;
  }
  const tamano = normalizarClave(obj.tamano || "");
  if (tamano === "pequeno") return "pequeno";
  return "pequeno";
}

function normalizarTamanoObjeto(obj = {}) {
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

function obtenerObjetosEquipados(mochila = []) {
  if (!Array.isArray(mochila)) return [];
  return mochila.filter((item) => Boolean(item?.equipado));
}

function alternarEquipadoEnMochila(mochila = [], indice) {
  const copia = mochila.map((item) => ({
    ...item,
    equipado: Boolean(item?.equipado)
  }));

  const objetivo = copia[indice];
  if (!objetivo) {
    return { ok: false, mochila: copia, mensaje: "No se encontró el objeto en la mochila." };
  }

  if (objetivo.equipado) {
    objetivo.equipado = false;
    return {
      ok: true,
      mochila: copia,
      mensaje: `Has desequipado "${obtenerNombreItem(objetivo, "Objeto")}".`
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
      mensaje: `Ya tienes el máximo equipado para "${slot}" (${ocupados}/${limite}). Desequipa otro antes.`
    };
  }

  objetivo.equipado = true;
  return {
    ok: true,
    mochila: copia,
    mensaje: `Has equipado "${obtenerNombreItem(objetivo, "Objeto")}".`
  };
}

function crearSlugLibro(titulo = "", autor = "") {
  const base = `${titulo}-${autor}`.trim();
  return (
    normalizarClave(base)
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-") || "obra-gremio"
  );
}

function objetoYaExisteEnMochila(mochila = [], objeto) {
  if (!objeto) return true;
  const claveNueva = normalizarClave(obtenerNombreItem(objeto, ""));
  return mochila.some(
    (item) =>
      (objeto.id && item?.id && objeto.id === item.id) ||
      (claveNueva && normalizarClave(obtenerNombreItem(item, "")) === claveNueva)
  );
}

function buscarFichaBancoSeguidor(seg) {
  if (!Array.isArray(BANCO_SEGUIDORES) || !seg) return null;
  const claveSeg = normalizarClave(obtenerNombreItem(seg, ""));
  return (
    BANCO_SEGUIDORES.find(
      (b) =>
        (seg.id && b.id && seg.id === b.id) ||
        (claveSeg && normalizarClave(obtenerNombreItem(b, "")) === claveSeg)
    ) || null
  );
}

function obtenerFraseAleatoriaSeguidor(seg) {
  const fichaBanco = buscarFichaBancoSeguidor(seg);
  const poolFrases = [];

  if (Array.isArray(seg?.frasesFinalLectura)) poolFrases.push(...seg.frasesFinalLectura);
  if (Array.isArray(fichaBanco?.frasesFinalLectura)) poolFrases.push(...fichaBanco.frasesFinalLectura);
  if (Array.isArray(seg?.frases)) poolFrases.push(...seg.frases);
  if (Array.isArray(fichaBanco?.frases)) poolFrases.push(...fichaBanco.frases);
  if (seg?.frase) poolFrases.push(seg.frase);
  if (fichaBanco?.frase) poolFrases.push(fichaBanco.frase);

  const frasesLimpias = [...new Set(poolFrases.map((f) => String(f || "").trim()).filter(Boolean))];
  if (frasesLimpias.length === 0) {
    return "Un aliado silencioso en el camino.";
  }

  return frasesLimpias[Math.floor(Math.random() * frasesLimpias.length)];
}

function calcularBonificadoresEquipo(
  mochilaEquipada = [],
  seguidores = [],
  prestigioBase = 0,
  marcapaginasBase = 0,
  seguidorRecienDesbloqueado = null
) {
  let multiplicadorPrestigio = 1;
  let bonusPrestigioFijo = 0;
  let bonusMarcapaginas = 0;
  const bonosStats = {};
  const notasActivas = [];

  for (const obj of mochilaEquipada) {
    const fx = obj?.efectos || {};
    if (typeof fx.prestigioBonus === "number") bonusPrestigioFijo += fx.prestigioBonus;
    if (typeof fx.marcapaginasBonus === "number") bonusMarcapaginas += fx.marcapaginasBonus;
    if (typeof fx.multiplicadorPrestigio === "number" && fx.multiplicadorPrestigio > 0) {
      multiplicadorPrestigio = Math.max(multiplicadorPrestigio, fx.multiplicadorPrestigio);
    }

    const clave = normalizarClave(`${obj?.id || ""} ${obtenerNombreItem(obj, "")}`);

    if (clave.includes("pluma_fenix") || clave.includes("pluma de fenix")) {
      multiplicadorPrestigio = Math.max(multiplicadorPrestigio, 1.5);
      notasActivas.push("Pluma de Fénix (x1.5 Prestigio)");
    }

    if (clave.includes("marca_dragon") || clave.includes("marcapaginas del dragon")) {
      bonusMarcapaginas += 100;
      notasActivas.push("Marcapáginas del Dragón (+100 Marcapáginas)");
    }

    if (clave.includes("pluma_cuervo") || clave.includes("pluma de cuervo")) {
      bonusPrestigioFijo += 15;
      notasActivas.push("Pluma de Cuervo de Tinta Eterna (+15 Prestigio)");
    }

    if (clave.includes("monoculo")) {
      bonusPrestigioFijo += 25;
      notasActivas.push("Monóculo de los Mundos Perdidos (+25 Prestigio)");
    }

    if (clave.includes("colgante") || clave.includes("lagrima de dragon")) {
      bonusPrestigioFijo += 40;
      notasActivas.push("Colgante de Lágrima de Dragón (+40 Prestigio)");
    }

    if (clave.includes("grimorio")) {
      multiplicadorPrestigio = Math.max(multiplicadorPrestigio, 1.25);
      notasActivas.push("Grimorio (x1.25 Prestigio)");
    }

    const nombreObj = obtenerNombreItem(obj, "Objeto mágico");
    if (
      (fx.prestigioBonus || fx.marcapaginasBonus || fx.multiplicadorPrestigio) &&
      !notasActivas.some((n) => n.startsWith(nombreObj))
    ) {
      notasActivas.push(`${nombreObj} (Activo)`);
    }
  }

  for (const seg of seguidores) {
    const ficha = buscarFichaBancoSeguidor(seg) || seg;
    const efectos = ficha?.efectos || {};
    for (const [stat, valor] of Object.entries(efectos)) {
      if (stat === "prestigio") continue;
      if (typeof valor === "number") {
        bonosStats[stat] = (bonosStats[stat] || 0) + valor;
      }
    }
  }

  if (seguidorRecienDesbloqueado) {
    const fichaNueva = buscarFichaBancoSeguidor(seguidorRecienDesbloqueado) || seguidorRecienDesbloqueado;
    const prestigioSeg = Number(fichaNueva?.efectos?.prestigio) || 0;
    if (prestigioSeg !== 0) {
      bonusPrestigioFijo += prestigioSeg;
      const nombreSeg = obtenerNombreItem(fichaNueva, "Compañero");
      notasActivas.push(`${nombreSeg} (${prestigioSeg > 0 ? `+${prestigioSeg}` : prestigioSeg} Prestigio)`);
    }
  }

  const prestigioFinal = Math.max(0, Math.round(prestigioBase * multiplicadorPrestigio) + bonusPrestigioFijo);
  const marcapaginasFinal = Math.max(1, marcapaginasBase + bonusMarcapaginas);

  return {
    prestigioFinal,
    marcapaginasFinal,
    bonosStats,
    notasActivas
  };
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  currentUserId = user.uid;
  currentUserDocRef = doc(db, "aventureros", user.uid);

  inicializarAcordeon();
  inicializarCerrarSesion();
  inicializarAvatar();

  try {
    await cargarDatosAventurero(currentUserDocRef);
    await cargarMisionesSecundariasPerfil(user.uid);
  } catch (err) {
    console.error("Error al cargar el perfil del aventurero:", err);
  }
});

async function cargarDatosAventurero(docRef) {
  const snap = await getDoc(docRef);
  if (!snap.exists()) return;

  const data = snap.data();
  misionesLocales = Array.isArray(data.misionesSecundarias) ? data.misionesSecundarias : [];

  const elNombre = document.getElementById("char-name");
  if (elNombre) elNombre.textContent = data.nombre || "Aventurero";

  const elPrestigio =
    document.getElementById("char-prestige") ||
    document.getElementById("char-prestigio") ||
    document.getElementById("contador-prestigio");
  if (elPrestigio) elPrestigio.textContent = data.prestigio || 0;

  actualizarBarraNivelUI(data.xp || 0);

  const elMarcapaginas =
    document.getElementById("char-marcapaginas") || document.getElementById("contador-marcapaginas");
  if (elMarcapaginas) elMarcapaginas.textContent = data.marcapaginas || 0;

  const elPaginas = document.getElementById("char-paginas");
  if (elPaginas) elPaginas.textContent = data.paginasLeidas || data.paginas || 0;

  const elLibros = document.getElementById("char-libros");
  if (elLibros) {
    const librosTerminados =
      data.librosCompletados ?? misionesLocales.filter((m) => m.estado === "TERMINADA").length;
    elLibros.textContent = librosTerminados;
  }

  const avatarImg = document.getElementById("char-avatar") || document.querySelector(".avatar-img");
  if (avatarImg) {
    avatarImg.onerror = () => {
      avatarImg.onerror = null;
      avatarImg.src = DEFAULT_AVATAR_URL;
    };
    avatarImg.src = data.avatarUrl || data.avatar || DEFAULT_AVATAR_URL;
  }

  const rasgosOrigen = data.estadisticas?.rasgos || data.rasgos || {};
  const cicatricesOrigen = data.estadisticas?.cicatrices || data.cicatrices || {};
  const mochilaActual = data.mochila || data.objetosMagicos || [];
  const mochilaEquipada = obtenerObjetosEquipados(mochilaActual);
  const seguidoresActuales = data.seguidores || [];

  const { bonosStats } = calcularBonificadoresEquipo(mochilaEquipada, seguidoresActuales, 0, 0, null);
  const atributosConEquipo = { ...(data.estadisticas?.atributos || {}) };
  for (const [stat, delta] of Object.entries(bonosStats)) {
    atributosConEquipo[stat] = (Number(atributosConEquipo[stat]) || 0) + delta;
  }

  const datosEstadisticas = {
    ...data.estadisticas,
    atributos: atributosConEquipo,
    rasgos: rasgosOrigen,
    cicatrices: cicatricesOrigen,
    mochila: mochilaEquipada,
    seguidores: seguidoresActuales
  };

  renderizarEstadisticasAcordeon(datosEstadisticas);
  renderizarRasgosYCicatrices(rasgosOrigen, cicatricesOrigen);
  renderizarMisiones(misionesLocales);
  renderizarMochilaYSeguidores(data);
  renderizarCronicaAventurero(datosEstadisticas);

  if (currentUserId) {
    const estadoTemporada = await comprobarBienvenidaTemporada(db, currentUserId, data);
    const badgeEpisodio = document.getElementById("badge-episodio-actual");
    if (badgeEpisodio && estadoTemporada) {
      badgeEpisodio.textContent = `📺 ${estadoTemporada.nombreTemporada} · Ep. ${estadoTemporada.episodioNumero}: ${estadoTemporada.tituloEpisodio}`;
    }
  }


}

function renderizarCronicaAventurero(estadisticas = {}) {

const { tituloArquetipo, resumenTextual } = generarResumenEvolucion(estadisticas);

const elClase = document.getElementById("char-class");
if (elClase && tituloArquetipo && tituloArquetipo !== "Neófito de las Letras") {
  elClase.textContent = tituloArquetipo;
}

  const contenedor = document.getElementById("cronica-aventurero");
  if (!contenedor) return;

  try {
    const { tituloArquetipo, resumenTextual } = generarResumenEvolucion(estadisticas);
    const estado = calcularEstadoAventurero(
      estadisticas.atributos || {},
      estadisticas.rasgos || [],
      estadisticas.cicatrices || [],
      { semillaVariacion: currentUserId || "" }
    );

    contenedor.innerHTML = `
      <div style="background: rgba(34, 24, 18, 0.88); border: 1px solid #b7791f; border-left: 4px solid #f6e05e; border-radius: 6px; padding: 14px 16px; margin-bottom: 16px;">
        <small style="display: block; text-transform: uppercase; letter-spacing: 0.06em; color: #d69e2e; font-size: 0.72rem; margin-bottom: 4px;">
          ✨ Crónica del Aventurero
        </small>
        <h3 style="margin: 0 0 8px 0; font-family: 'Cinzel', serif; color: #f6e05e; font-size: 1.1rem;">
          ${tituloArquetipo}
        </h3>
        <p style="margin: 0 0 12px 0; color: #edf2f7; font-size: 0.92rem; line-height: 1.5;">
          ${resumenTextual}
        </p>
        <div class="estado-aventurero-badge ${estado.claseCSS || ""}" style="border-top: 1px solid rgba(214, 158, 46, 0.35); padding-top: 10px;">
          <strong style="color: #f6ad55; font-size: 0.92rem;">${estado.icono} Estado actual: ${estado.titulo}</strong>
          <p style="margin: 4px 0 0 0; color: #e2d1b3; font-size: 0.84rem;">${estado.descripcion}</p>
        </div>
      </div>
    `;
  } catch (err) {
    console.warn("Aviso al generar la crónica y el estado del aventurero:", err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  inicializarBuscadorGremio();

  const btnAbrirModal = document.getElementById("btn-abrir-buscador-mision");
  if (btnAbrirModal) {
    btnAbrirModal.addEventListener("click", () => {
      abrirBuscadorGremio();
    });
  }
});

function renderizarRasgosYCicatrices(rasgos = {}, cicatrices = {}) {
  const contenedorRasgos = document.getElementById("contenedor-rasgos");
  const contenedorCicatrices = document.getElementById("contenedor-cicatrices");

  const procesarLista = (datos) => {
    if (!datos) return [];
    if (Array.isArray(datos)) {
      return datos.map((item) =>
        typeof item === "string"
          ? { nombre: item, acumulaciones: 1, icono: "✨", desc: "" }
          : {
              nombre: obtenerNombreItem(item, "Desconocido"),
              acumulaciones: Number(item.contador || item.acumulaciones || 1),
              icono: item.icono || "✨",
              desc: item.desc || item.descripcion || ""
            }
      );
    }
    return Object.entries(datos).map(([key, val]) => {
      if (typeof val === "object" && val !== null) {
        return {
          nombre: obtenerNombreItem(val, key),
          acumulaciones: Number(val.contador || val.acumulaciones || 1),
          icono: val.icono || "✨",
          desc: val.desc || ""
        };
      }
      return { nombre: key, acumulaciones: typeof val === "number" ? val : 1, icono: "✨", desc: "" };
    });
  };

  if (contenedorRasgos) {
    const lista = procesarLista(rasgos);
    contenedorRasgos.innerHTML =
      lista.length === 0
        ? `<p style="color:#a393b5; font-size:0.9rem;">Ningún rasgo obtenido aún.</p>`
        : lista
            .map(
              (r) =>
                `<div class="item-huella rasgo" title="${r.desc}"><span>${r.icono}</span><strong>${r.nombre} +${r.acumulaciones}</strong></div>`
            )
            .join("");
  }

  if (contenedorCicatrices) {
    const lista = procesarLista(cicatrices);
    contenedorCicatrices.innerHTML =
      lista.length === 0
        ? `<p style="color:#a393b5; font-size:0.9rem;">Tu historial está limpio de cicatrices.</p>`
        : lista
            .map(
              (c) =>
                `<div class="item-huella cicatriz" title="${c.desc}"><span>${c.icono || "🩸"}</span><strong>${c.nombre} +${c.acumulaciones}</strong></div>`
            )
            .join("");
  }
}

function inicializarAcordeon() {
  const botones = document.querySelectorAll(".acordeon-botones .btn-tab:not(.btn-enlace)");
  const panelContenido = document.getElementById("panel-contenido");

  botones.forEach((boton) => {
    if (boton.dataset.acordeonBound === "true") return;
    boton.dataset.acordeonBound = "true";

    boton.addEventListener("click", () => {
      const tabNombre = boton.getAttribute("data-tab");
      const tabObjetivo = document.getElementById(`tab-${tabNombre}`);

      if (!tabObjetivo || !panelContenido) return;

      if (boton.classList.contains("activo")) {
        boton.classList.remove("activo");
        panelContenido.classList.add("oculto");
        document.querySelectorAll(".tab-contenido").forEach((tc) => tc.classList.add("oculto"));
        return;
      }

      document.querySelectorAll(".tab-contenido").forEach((tc) => tc.classList.add("oculto"));
      botones.forEach((b) => b.classList.remove("activo"));

      boton.classList.add("activo");
      panelContenido.classList.remove("oculto");
      tabObjetivo.classList.remove("oculto");
    });
  });
}

function renderizarMisiones(misiones) {
  const contenedor = document.getElementById("contenedor-misiones");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  if (!misiones || misiones.length === 0) {
    contenedor.innerHTML = `
      <div class="sin-misiones-box">
        <p class="sin-datos">No tienes exploraciones de portales activas.</p>
        <a href="misiones.html" class="btn-ir-tablon">⚔️ Explorar Portales Comunitarios</a>
      </div>`;
    return;
  }

  misiones.forEach((mision, index) => {
    const tarjeta = document.createElement("div");
    const esTerminada = mision.estado === "TERMINADA";
    tarjeta.className = `mision-card ${esTerminada ? "mision-completada" : "mision-en-progreso"}`;

    tarjeta.innerHTML = `
      ${mision.portadaUrl ? `<img src="${mision.portadaUrl}" class="mision-portada-thumb" alt="Portada">` : ""}
      <div class="mision-info">
        <strong>${mision.titulo}</strong>
        <small>${mision.autor}</small>
        <p>📖 ${mision.paginas} págs | Estado: <strong>${mision.estado}</strong></p>
        ${mision.esGrupal ? `<p class="badge-grupo">👥 Exploración en Grupo (+Puntos Clan)</p>` : ""}
      </div>
      <div class="mision-acciones-btn">
        ${!esTerminada ? `<button class="btn-accion btn-completar" data-index="${index}">✅ Completar Lectura</button>` : ""}
        <button class="btn-accion btn-cancelar" data-index="${index}">❌ ${esTerminada ? "Eliminar" : "Abandonar"}</button>
      </div>
    `;

    const btnCompletar = tarjeta.querySelector(".btn-completar");
    if (btnCompletar) {
      btnCompletar.addEventListener("click", () => completarMisionLocal(index));
    }

    const btnCancelar = tarjeta.querySelector(".btn-cancelar");
    if (btnCancelar) {
      btnCancelar.addEventListener("click", () => eliminarMisionLocal(index));
    }

    contenedor.appendChild(tarjeta);
  });
}

async function resolverFinalizacionLectura({
  userId,
  tituloLibro,
  autorLibro,
  paginas,
  generoLibro,
  generosArr,
  portadaUrl,
  libroId,
  seccionTaberna = "misiones",
  esGrupal = false
}) {
  const avisoCarga = document.createElement("div");
  avisoCarga.style.cssText =
    "position:fixed; top:20px; right:20px; background:#2a221b; color:#ffd700; border:2px solid #8b5a2b; padding:12px 20px; border-radius:6px; z-index:10000; font-family:'Cinzel',serif;";
  avisoCarga.textContent = "🔮 Invocando el desafío final de la obra...";
  document.body.appendChild(avisoCarga);

  let encuentro;
  try {
    encuentro = await generarEnfrentamientoFinal(tituloLibro, autorLibro, generoLibro);
  } finally {
    avisoCarga.remove();
  }

  await mostrarModalEncuentro(encuentro);

  const userRef = doc(db, "aventureros", userId);
  const userSnap = await getDoc(userRef);
  const userData = userSnap.exists() ? userSnap.data() : {};

  const yaLeidoEnMisLibros = (await getDoc(doc(db, `aventureros/${userId}/misLibros`, libroId))).exists();

  const prestigioBase = paginas + Math.floor(Math.random() * (paginas + 1));
  const marcapaginasBase = Math.floor(Math.random() * (paginas || 1)) + 1;

  const mochilaActual = userData.mochila || userData.objetosMagicos || [];
  const seguidoresActuales = userData.seguidores || [];

  const mochilaActualizada = [...mochilaActual];
  let mensajeObjeto = "";
  if (encuentro.recompensaObjeto) {
    const nombreObj = obtenerNombreItem(encuentro.recompensaObjeto, "Artefacto Mágico");
    if (!objetoYaExisteEnMochila(mochilaActualizada, encuentro.recompensaObjeto)) {
      mochilaActualizada.push({
        ...encuentro.recompensaObjeto,
        nombre: nombreObj,
        equipado: Boolean(encuentro.recompensaObjeto?.equipado)
      });
      const rarezaTexto = encuentro.recompensaObjeto.rareza || encuentro.recompensaObjeto.rarity || "";
      const efectoTexto = encuentro.recompensaObjeto.efecto || encuentro.recompensaObjeto.descripcion || "";
      const detalle = rarezaTexto || efectoTexto ? ` (${[rarezaTexto, efectoTexto].filter(Boolean).join(": ")})` : "";
      mensajeObjeto = `\n🎁 ¡Objeto obtenido! "${nombreObj}"${detalle}`;
    } else {
      mensajeObjeto = `\n🎒 Ya poseías "${nombreObj}" en tu mochila.`;
    }
  }

  const nuevosSeguidores = [...seguidoresActuales];
  let seguidorRecienDesbloqueado = null;
  let mensajeSeguidor = "";
  if (encuentro.seguidorDesbloqueado) {
    const fichaSeg = buscarFichaBancoSeguidor(encuentro.seguidorDesbloqueado) || encuentro.seguidorDesbloqueado;
    const nombreSeg = obtenerNombreItem(fichaSeg, "Compañero");
    const yaExiste = seguidoresActuales.some(
      (s) => normalizarClave(obtenerNombreItem(s, "")) === normalizarClave(nombreSeg)
    );
    if (!yaExiste) {
      const frasesSeg = Array.isArray(fichaSeg.frasesFinalLectura) ? fichaSeg.frasesFinalLectura : undefined;
      const nuevoSeg = {
        id: fichaSeg.id || encuentro.seguidorDesbloqueado.id || null,
        nombre: nombreSeg,
        frase:
          frasesSeg?.[0] || fichaSeg.frase || encuentro.seguidorDesbloqueado.frase || obtenerFraseAleatoriaSeguidor(fichaSeg),
        frasesFinalLectura: frasesSeg,
        efectos: fichaSeg.efectos || null,
        origen: tituloLibro
      };
      nuevosSeguidores.push(nuevoSeg);
      seguidorRecienDesbloqueado = nuevoSeg;
      mensajeSeguidor = `\n👥 ¡Nuevo compañero! "${nombreSeg}" se ha unido a tus viajes.`;
    }
  }

  const mochilaEquipada = obtenerObjetosEquipados(mochilaActualizada);
  const { prestigioFinal, marcapaginasFinal, notasActivas } = calcularBonificadoresEquipo(
    mochilaEquipada,
    nuevosSeguidores,
    prestigioBase,
    marcapaginasBase,
    seguidorRecienDesbloqueado
  );

  let bonusClanText = "";
  if (esGrupal && userData.clanId) {
    const clanRef = doc(db, "clanes", userData.clanId);
    const puntosExtraClan = Math.ceil(paginas * 0.5);
    await updateDoc(clanRef, { puntosClan: increment(puntosExtraClan) });
    bonusClanText = `\n🛡️ ¡+${puntosExtraClan} Puntos aportados a tu Clan por lectura compartida!`;
  }

  const updatesUsuario = {
    prestigio: increment(prestigioFinal),
    marcapaginas: increment(marcapaginasFinal),
    mochila: mochilaActualizada,
    seguidores: nuevosSeguidores
  };

  //if (!yaLeidoEnMisLibros) {
   // updatesUsuario.paginasLeidas = increment(paginas);
   // updatesUsuario.librosCompletados = increment(1);
 // }

  await updateDoc(userRef, updatesUsuario);

  const listaGeneros = Array.isArray(generosArr) && generosArr.length > 0 ? generosArr : [generoLibro];
  const resultadoRecompensa = await procesarRecompensaPorGeneros(userId, listaGeneros, paginas);

  let infoRecompensas = "";
  if (resultadoRecompensa && Array.isArray(resultadoRecompensa.recompensas) && resultadoRecompensa.recompensas.length > 0) {
    const nombresObtenidos = resultadoRecompensa.recompensas
      .map((r) => `${r.item?.icono || (r.tipo === "rasgos" ? "✨" : "🩸")} ${obtenerNombreItem(r.item, "Huella")}`)
      .join(", ");
    infoRecompensas = `\n✨ Rasgos/Cicatrices: ${nombresObtenidos}`;
  }

  const datosLibroParaAtlas = {
    id: libroId,
    titulo: tituloLibro,
    autor: autorLibro,
    paginas,
    genero: generoLibro,
    portadaUrl: portadaUrl || DEFAULT_COVER_URL,
    fechaTerminado: new Date().toISOString()
  };

  await registrarLibroEnBibliotecaYAtlas(userId, datosLibroParaAtlas);
  await asegurarHiloTaberna(userId, datosLibroParaAtlas, seccionTaberna);

  const notasEquipoTexto = notasActivas.length > 0 ? `\n⚡ Efectos activos: ${notasActivas.join(" · ")}` : "";
  const notaRepetido = yaLeidoEnMisLibros ? "\nℹ️ Esta obra ya figuraba en tu historial de lecturas." : "";

  return {
    prestigioFinal,
    marcapaginasFinal,
    notasEquipoTexto,
    mensajeObjeto,
    mensajeSeguidor,
    infoRecompensas,
    bonusClanText,
    notaRepetido
  };
}

async function completarMisionLocal(index) {
  try {
    const mision = misionesLocales[index];
    if (!mision) return;

    const paginas = Number(mision.paginas) || 0;
    const generoLibro = mision.genero || (Array.isArray(mision.generos) ? mision.generos[0] : "Fantasía");
    const tituloLibro = mision.titulo || "Exploración Personal";
    const autorLibro = mision.autor || "Desconocido";
    const libroId = mision.libroId || crearSlugLibro(tituloLibro, autorLibro);

    const resumen = await resolverFinalizacionLectura({
      userId: currentUserId,
      tituloLibro,
      autorLibro,
      paginas,
      generoLibro,
      generosArr: mision.generos,
      portadaUrl: mision.portadaUrl || DEFAULT_COVER_URL,
      libroId,
      seccionTaberna: "misiones",
      esGrupal: Boolean(mision.esGrupal)
    });

    misionesLocales[index] = { ...mision, libroId, estado: "TERMINADA" };
    await updateDoc(currentUserDocRef, { misionesSecundarias: misionesLocales });

    alert(
      `🎉 ¡Portal del libro Explorado con Éxito!\n\n🏆 +${resumen.prestigioFinal} Prestigio\n🔖 +${resumen.marcapaginasFinal} Marcapáginas${resumen.notasEquipoTexto}${resumen.mensajeObjeto}${resumen.mensajeSeguidor}${resumen.infoRecompensas}${resumen.bonusClanText}${resumen.notaRepetido}`
    );

    await cargarDatosAventurero(currentUserDocRef);
  } catch (error) {
    console.error("Error al completar la misión local:", error);
    alert("❌ Error al procesar la recompensa de la misión.");
  }
}

async function eliminarMisionLocal(index) {
  const mision = misionesLocales[index];
  if (!mision) return;

  const esTerminada = mision.estado === "TERMINADA";
  const mensajeConfirmacion = esTerminada
    ? `⚠️ ¿Estás seguro de eliminar el libro "${mision.titulo}" ya completado?\n\nEsto restará sus páginas leídas y descontará 1 libro finalizado, además de quitarlo de tu lista.`
    : "¿Deseas abandonar o quitar esta misión de tu lista?";

  if (!confirm(mensajeConfirmacion)) return;

  try {
    const actualizacionesFirestore = {};

 if (esTerminada) {
      const paginas = Number(mision.paginas) || 0;
      const libroId = mision.libroId || crearSlugLibro(mision.titulo || "exploracion", mision.autor || "");
      const miLibroRef = doc(db, `aventureros/${currentUserId}/misLibros`, libroId);
      const miLibroSnap = await getDoc(miLibroRef);

      if (miLibroSnap.exists()) {
        actualizacionesFirestore.paginasLeidas = increment(-paginas);
        actualizacionesFirestore.librosCompletados = increment(-1);
        await deleteDoc(miLibroRef);
      }
    }

    misionesLocales.splice(index, 1);
    actualizacionesFirestore.misionesSecundarias = misionesLocales;

    await updateDoc(currentUserDocRef, actualizacionesFirestore);

    alert("🗑️ Misión eliminada correctamente.");
    await cargarDatosAventurero(currentUserDocRef);
  } catch (err) {
    console.error("Error al eliminar misión local:", err);
    alert("❌ Hubo un error al eliminar la misión.");
  }
}

async function cargarMisionesSecundariasPerfil(userId) {
  const contenedor = document.getElementById("lista-misiones-usuario");
  if (!contenedor) return;

  try {
    contenedor.innerHTML =
      "<small style='color: #a393b5; font-style: italic;'>Examinando tus contratos activos en el gremio...</small>";

    const q = query(collection(db, "misionesSecundarias"), where("usuariosAceptaron", "array-contains", userId));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      contenedor.innerHTML = `<p style="font-size: 0.85rem; font-style: italic; color: #a393b5;">No estás participando en ninguna misión secundaria actualmente. ¡Visita el tablón para unirte a expediciones!</p>`;
      return;
    }

    const misionesEnCurso = [];
    const misionesTerminadas = [];

    querySnapshot.forEach((misionDoc) => {
      const data = misionDoc.data();
      const id = misionDoc.id;
      const yaCompleto = Array.isArray(data.usuariosCompletaron) && data.usuariosCompletaron.includes(userId);
      const objetoMision = { id, data, esCreador: data.creadorId === userId };

      if (yaCompleto) misionesTerminadas.push(objetoMision);
      else misionesEnCurso.push(objetoMision);
    });

    contenedor.innerHTML = "";

    const divEnCurso = document.createElement("div");
    divEnCurso.className = "seccion-misiones-perfil";
    divEnCurso.innerHTML = `<h3 class="grupo-misiones-titulo">⏳ Expediciones en Curso (${misionesEnCurso.length})</h3>`;

    if (misionesEnCurso.length === 0) {
      divEnCurso.innerHTML += `<p style="font-size: 0.8rem; color: #a393b5; font-style: italic; margin-bottom: 15px;">No tienes ningún contrato activo pendiente de entrega.</p>`;
    } else {
      misionesEnCurso.forEach((m) => {
        divEnCurso.appendChild(crearTarjetaMisionRPG(m.id, m.data, userId, m.esCreador, false));
      });
    }
    contenedor.appendChild(divEnCurso);

    const divTerminadas = document.createElement("div");
    divTerminadas.className = "seccion-misiones-perfil";

    if (misionesTerminadas.length === 0) {
      divTerminadas.innerHTML = `
        <h3 class="grupo-misiones-titulo">📜 Histórico de Obras Conquistadas (0)</h3>
        <p style="font-size: 0.8rem; color: #a393b5; font-style: italic;">Aún no has completado ningún contrato de este tablón.</p>
      `;
    } else {
      const detalleHistorico = document.createElement("details");
      detalleHistorico.style.cssText =
        "background: rgba(16, 28, 20, 0.4); border: 1px solid #2e7d32; border-radius: 8px; padding: 12px 15px; margin-top: 15px;";

      detalleHistorico.innerHTML = `
        <summary style="cursor: pointer; font-family: 'Cinzel', serif; font-weight: bold; font-size: 1.05rem; color: #5cdb95; user-select: none;">
          📜 Ver Histórico de Obras Conquistadas (${misionesTerminadas.length})
        </summary>
        <div style="margin-top: 15px;" id="contenedor-lista-terminadas"></div>
      `;

      const contenedorTerminadas = detalleHistorico.querySelector("#contenedor-lista-terminadas");
      misionesTerminadas.forEach((m) => {
        contenedorTerminadas.appendChild(crearTarjetaMisionRPG(m.id, m.data, userId, m.esCreador, true));
      });

      divTerminadas.appendChild(detalleHistorico);
    }

    contenedor.appendChild(divTerminadas);
  } catch (err) {
    console.error("Error al cargar misiones secundarias del perfil:", err);
    contenedor.innerHTML = "<small style='color:#ff6b6b;'>Error al cargar tus misiones secundarias.</small>";
  }
}

function crearTarjetaMisionRPG(id, data, userId, esCreador, yaCompleto) {
  const tarjeta = document.createElement("div");
  tarjeta.className = `mision-card-rpg ${yaCompleto ? "terminada" : ""}`;

  const portada = data.portadaUrl || data.portada || DEFAULT_COVER_URL;
  const titulo = data.titulo || "Misión";
  const autor = data.autor || "Desconocido";

  tarjeta.innerHTML = `
    <div class="mision-info-inner">
      <img src="${portada}" alt="${titulo}" onerror="this.onerror=null;this.src='${DEFAULT_COVER_URL}'">
      <div class="mision-textos">
        <strong>${titulo}</strong>
        <small>Autor: ${autor} | ${yaCompleto ? '✅ <span style="color:#5cdb95;">Conquistado</span>' : '⏳ <span style="color:#f39c12;">En lectura</span>'}</small>
      </div>
    </div>
    <div class="mision-acciones-rpg" id="acciones-rpg-${id}"></div>
  `;

  const divAcciones = tarjeta.querySelector(`#acciones-rpg-${id}`);

if (!yaCompleto) {
    const btnTerminar = document.createElement("button");
    btnTerminar.className = "btn-rpg-accion btn-rpg-terminar";
    btnTerminar.innerHTML = "🏁 Terminar";
    btnTerminar.onclick = () => completarMisionDesdePerfil(id, data, userId);
    divAcciones.appendChild(btnTerminar);

    const btnAbandonar = document.createElement("button");
    btnAbandonar.className = "btn-rpg-accion btn-rpg-eliminar";
    btnAbandonar.innerHTML = "🏳️ Abandonar";
    btnAbandonar.onclick = () => abandonarMisionSecundariaPerfil(id, data.titulo, userId);
    divAcciones.appendChild(btnAbandonar);
  }

  if (esCreador) {
    const btnEliminar = document.createElement("button");
    btnEliminar.className = "btn-rpg-accion btn-rpg-eliminar";
    btnEliminar.innerHTML = "🗑️ Borrar";
    btnEliminar.onclick = () => eliminarMisionSecundariaPerfil(id);
    divAcciones.appendChild(btnEliminar);
  }

  return tarjeta;
}

async function completarMisionDesdePerfil(id, data, userId) {
  if (
    !confirm(
      `¿Deseas dar por terminado el libro "${data.titulo}"? ¡Te enfrentarás a su prueba final antes de reclamar tu gloria!`
    )
  ) {
    return;
  }

  try {
    const generoLibro = data.genero || (Array.isArray(data.generos) ? data.generos[0] : "Fantasía");
    const paginas = Number(data.paginas) || 100;
    const tituloLibro = data.titulo || "Misión Secundaria";
    const autorLibro = data.autor || "Desconocido";
    const libroId = data.libroId || crearSlugLibro(tituloLibro, autorLibro);

    const resumen = await resolverFinalizacionLectura({
      userId,
      tituloLibro,
      autorLibro,
      paginas,
      generoLibro,
      generosArr: data.generos,
      portadaUrl: data.portadaUrl || data.portada || DEFAULT_COVER_URL,
      libroId,
      seccionTaberna: "misiones",
      esGrupal: false
    });

    await updateDoc(doc(db, "misionesSecundarias", id), {
      usuariosCompletaron: arrayUnion(userId)
    });

    alert(
      `🎉 ¡Desafío superado y misión completada!\n\n🏆 +${resumen.prestigioFinal} Puntos de Prestigio\n🔖 +${resumen.marcapaginasFinal} Marcapáginas${resumen.notasEquipoTexto}${resumen.mensajeObjeto}${resumen.mensajeSeguidor}${resumen.infoRecompensas}${resumen.notaRepetido}\n📚 El lomo ya luce en tu Estantería, el Atlas ha sido iluminado y ¡se ha abierto su debate en la Taberna!`
    );

    await cargarDatosAventurero(currentUserDocRef);
    await cargarMisionesSecundariasPerfil(userId);
  } catch (err) {
    console.error("Error al completar misión desde perfil con enfrentamiento:", err);
    alert("Hubo un error al procesar el combate final o registrar la obra.");
  }
}

async function eliminarMisionSecundariaPerfil(id) {
  if (!confirm("¿Estás seguro de querer eliminar este contrato del tablón gremial? Esta acción no se puede deshacer.")) {
    return;
  }
  try {
    await deleteDoc(doc(db, "misionesSecundarias", id));
    alert("Encargo eliminado del tablón.");
    await cargarMisionesSecundariasPerfil(currentUserId);
  } catch (err) {
    console.error("Error al eliminar misión:", err);
    alert("No se pudo eliminar el encargo.");
  }
}

async function abandonarMisionSecundariaPerfil(id, titulo, userId) {
  if (
    !confirm(
      `¿Seguro que quieres abandonar la misión "${titulo || "Misión Secundaria"}"? Podrás volver a unirte desde el tablón cuando quieras.`
    )
  ) {
    return;
  }

  try {
    await updateDoc(doc(db, "misionesSecundarias", id), {
      usuariosAceptaron: arrayRemove(userId)
    });

    alert("🏳️ Has abandonado la misión.");
    await cargarMisionesSecundariasPerfil(userId);
  } catch (err) {
    console.error("Error al abandonar misión secundaria:", err);
    alert("❌ No se pudo abandonar la misión.");
  }
}

function inicializarCerrarSesion() {
  const btnLogout = document.getElementById("btn-logout");
  if (btnLogout) {
    btnLogout.addEventListener("click", () => signOut(auth).then(() => (window.location.href = "index.html")));
  }
}

function inicializarAvatar() {
  const btnAvatar = document.getElementById("btn-cambiar-avatar") || document.getElementById("char-avatar");
  const inputAvatar = document.getElementById("input-avatar-file");

  if (!btnAvatar || !inputAvatar) return;

  btnAvatar.addEventListener("click", () => inputAvatar.click());

  inputAvatar.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "avatar_users");

      const res = await fetch("https://api.cloudinary.com/v1_1/dwuokewzr/image/upload", {
        method: "POST",
        body: formData
      });

      if (!res.ok) throw new Error("Error en subida de avatar");
      const data = await res.json();
      await updateDoc(currentUserDocRef, { avatarUrl: data.secure_url });
      alert("✨ Avatar actualizado");
      await cargarDatosAventurero(currentUserDocRef);
    } catch (err) {
      console.error(err);
      alert("❌ Fallo al cambiar el avatar");
    }
  });
}

async function alternarEquipoObjetoPerfil(indexReal) {
  if (!currentUserDocRef) return;

  const snap = await getDoc(currentUserDocRef);
  if (!snap.exists()) return;

  const data = snap.data();
  const mochilaBruta = Array.isArray(data.mochila)
    ? data.mochila
    : Array.isArray(data.objetosMagicos)
    ? data.objetosMagicos
    : [];

  const resultado = alternarEquipadoEnMochila(mochilaBruta, indexReal);
  if (!resultado.ok) {
    alert(`⚠️ ${resultado.mensaje}`);
    return;
  }

  await updateDoc(currentUserDocRef, {
    mochila: resultado.mochila,
    objetosMagicos: resultado.mochila
  });

  await cargarDatosAventurero(currentUserDocRef);
}

function renderizarMochilaYSeguidores(dataAventurero) {
  const contenedorObjetos = document.getElementById("contenedor-objetos-mochila");
  const contenedorSeguidores = document.getElementById("contenedor-seguidores-perfil");

  const objetosBrutos = dataAventurero.mochila || dataAventurero.objetosMagicos || [];
  const objetos = [];
  objetosBrutos.forEach((obj, indiceReal) => {
    if (!objetoYaExisteEnMochila(objetos, obj)) {
      objetos.push({
        ...obj,
        equipado: Boolean(obj?.equipado),
        _indiceReal: indiceReal
      });
    }
  });

  if (contenedorObjetos) {
    if (objetos.length === 0) {
      contenedorObjetos.innerHTML = `<p style="font-style: italic; color: #a393b5; font-size: 0.9rem;">Ningún artefacto mágico guardado.</p>`;
    } else {
      contenedorObjetos.innerHTML = objetos
        .map((obj) => {
          const icono = obj.icono || "🎁";
          const nombre = obtenerNombreItem(obj, "Artefacto Mágico");
          const efecto = obj.efecto || obj.descripcion || obj.desc || "Sin efecto descrito en los tomos.";
          const rareza = obj.rareza || obj.rarity || "";
          const slot = normalizarSlotObjeto(obj);
          const tamano = normalizarTamanoObjeto(obj);
          const estaEquipado = Boolean(obj.equipado);

          return `
            <div class="card-mochila-rpg ${estaEquipado ? "objeto-equipado" : ""}">
              <span class="icono-mochila-rpg">${icono}</span>
              <div class="info-mochila-rpg">
                <div class="cabecera-mochila-rpg">
                  <strong>${nombre}</strong>
                  ${rareza ? `<span class="badge-rareza-rpg">[${rareza}]</span>` : ""}
                  <span class="badge-slot-rpg">Tipo: ${slot}</span>
                  <span class="badge-tamano-rpg">Tamaño: ${tamano}</span>
                  <span class="badge-estado-equipo ${estaEquipado ? "equipado" : "guardado"}">
                    ${estaEquipado ? "✦ Equipado" : "En mochila"}
                  </span>
                </div>
                <small class="efecto-mochila-rpg">${efecto}</small>
              </div>
              <button
                type="button"
                class="btn-equipar-rpg ${estaEquipado ? "es-equipado" : "no-equipado"}"
                data-index-mochila="${obj._indiceReal}"
              >
                ${estaEquipado ? "Desequipar" : "Equipar"}
              </button>
            </div>
          `;
        })
        .join("");

      contenedorObjetos.querySelectorAll("[data-index-mochila]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const idxReal = Number(e.currentTarget.getAttribute("data-index-mochila"));
          alternarEquipoObjetoPerfil(idxReal);
        });
      });
    }
  }

  const seguidores = dataAventurero.seguidores || [];
  if (contenedorSeguidores) {
    if (seguidores.length === 0) {
      contenedorSeguidores.innerHTML = `<p style="font-style: italic; color: #a393b5; font-size: 0.9rem;">Aún viajas en solitario por las tierras del Gremio.</p>`;
    } else {
      contenedorSeguidores.innerHTML = seguidores
        .map((seg) => {
          const nombreSeg = obtenerNombreItem(seg, "Compañero");
          const fraseAleatoria = obtenerFraseAleatoriaSeguidor(seg);
          const origenHtml = seg.origen
            ? `<small style="display:block; color:#cbd5e0; font-size:0.75rem; margin-top:4px;">Origen: ${seg.origen}</small>`
            : "";

          return `
            <div style="background: rgba(31, 22, 17, 0.88); border-left: 4px solid #d69e2e; padding: 10px 14px; border-radius: 0 6px 6px 0; margin-bottom: 10px;">
              <strong style="color: #f6e05e; font-size: 0.95rem; display: block;">${nombreSeg}</strong>
              <p style="margin: 5px 0 0 0; font-size: 0.88rem; font-style: italic; color: #edf2f7;">«${fraseAleatoria}»</p>
              ${origenHtml}
            </div>
          `;
        })
        .join("");
    }
  }
}