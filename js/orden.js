import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";
import { obtenerArquetipoPorId } from "./arquetipos.js";

const auth = getAuth(app);
const db = getFirestore(app);

const AVATAR_FALLBACK = "img/default-avatar.jpg";

const PALMARES_PNJ = {
  "aurelius vane": [],
  "lady elena astralis": [],
  "thorne shadowbane": [],
  "bruno markahierro": [],
  "lyrandel susurroviento": [],
  "zephyr compass": []
};

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }
  aplicarLaurelesAPnjs();
  await cargarOrdenAventureros();
});

function escaparHtml(texto = "") {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function resolverAvatar(data = {}) {
  const candidato = data.photoURL || data.avatar || data.imagen_avatar || "";
  if (!candidato || typeof candidato !== "string") return AVATAR_FALLBACK;
  return candidato.startsWith("/") ? candidato.slice(1) : candidato;
}

async function obtenerCampeonTemporadaAnterior(aventureros = []) {
  // 1. Intentar leer configuración explícita de cierre de temporada
  try {
    const [prevSnap, actualSnap] = await Promise.all([
      getDoc(doc(db, "configuracion", "temporadaAnterior")),
      getDoc(doc(db, "configuracion", "temporadaActual"))
    ]);

    const rawPrev = prevSnap.exists() ? prevSnap.data() : null;
    const rawActual = actualSnap.exists() ? actualSnap.data() : null;
    const fuente =
      rawPrev?.campeon ||
      rawPrev?.campeonAnterior ||
      rawActual?.campeonAnterior ||
      rawPrev ||
      null;

    if (fuente && (fuente.nombre || fuente.uid || fuente.userId)) {
      const idMatch = fuente.uid || fuente.userId || fuente.id;
      const docMatch = idMatch ? aventureros.find((a) => a.id === idMatch) : null;
      return {
        nombre: fuente.nombre || docMatch?.nombre || "Campeón Anterior",
        clase: fuente.clase || docMatch?.clase || "Aventurero",
        avatar: resolverAvatar({
          photoURL: fuente.photoURL || docMatch?.avatar,
          imagen_avatar: fuente.imagen_avatar
        }),
        temporadaLabel:
          fuente.temporadaId ||
          rawPrev?.temporadaId ||
          rawActual?.temporadaAnteriorId ||
          "Temporada anterior",
        prestigioTemporada: Number(fuente.prestigioTemporada ?? fuente.prestigio ?? 0) || 0,
        titulosTemporada: docMatch?.titulosTemporada || []
      };
    }
  } catch (err) {
    console.warn("Aviso al leer campeón de temporada anterior:", err);
  }

  // 2. Fallback: buscar el último título de campeón guardado en los aventureros
  let mejorTitulo = null;
  for (const av of aventureros) {
    if (!Array.isArray(av.titulosTemporada) || av.titulosTemporada.length === 0) continue;
    const ultimo = av.titulosTemporada[av.titulosTemporada.length - 1];
    mejorTitulo = {
      nombre: av.nombre,
      clase: av.clase,
      avatar: av.avatar,
      temporadaLabel: ultimo?.nombre || ultimo?.temporadaId || "Temporada anterior",
      prestigioTemporada: Number(ultimo?.prestigioTemporada ?? ultimo?.prestigio ?? 0) || 0,
      titulosTemporada: av.titulosTemporada
    };
  }

  return mejorTitulo;
}

async function cargarOrdenAventureros() {
  try {
    const aventurerosRef = collection(db, "aventureros");
    const snapshot = await getDocs(aventurerosRef);

    let listaAventureros = [];

    snapshot.forEach((docSnap) => {
      const data = docSnap.data() || {};
      const arquetipo = obtenerArquetipoPorId(data.clase);

      listaAventureros.push({
        id: docSnap.id,
        nombre: data.nombre || data.nombreReal || data.email || "Aventurero Anónimo",
        claseRaw: data.clase || "",
        clase: arquetipo?.nombre || data.clase || "Aventurero",
        rol: data.rol || data.tipoUsuario || "Aventurero",
        prestigioTemporada: Number(data.prestigioTemporada) || 0,
        titulosTemporada: Array.isArray(data.titulosTemporada) ? data.titulosTemporada : [],
        avatar: resolverAvatar(data),
        paginasLeidas: Number(data.paginasLeidas) || 0,
        librosCompletados: Number(data.librosCompletados) || 0
      });
    });

    // Excluir cuentas administrativas
    listaAventureros = listaAventureros.filter((a) => {
      const nombre = a.nombre.toLowerCase();
      const rol = a.rol.toLowerCase();
      return nombre !== "admin" && rol !== "admin";
    });

    if (listaAventureros.length === 0) {
      mostrarCampeonAnterior(null);
      mostrarCampeonActual(null);
      mostrarRestoAventureros([]);
      return;
    }

    // Separar Archimago si existe como cuenta real (sin borrar el árbol PNJ superior)
    const idxArchimago = listaAventureros.findIndex(
      (a) =>
        a.rol.toLowerCase() === "archimago" ||
        a.claseRaw.toLowerCase() === "archimago"
    );
    if (idxArchimago !== -1) {
      listaAventureros.splice(idxArchimago, 1);
    }

    // Orden dinámico por prestigio de temporada
    listaAventureros.sort((a, b) => {
      if (b.prestigioTemporada !== a.prestigioTemporada) {
        return b.prestigioTemporada - a.prestigioTemporada;
      }
      if (b.librosCompletados !== a.librosCompletados) {
        return b.librosCompletados - a.librosCompletados;
      }
      if (b.paginasLeidas !== a.paginasLeidas) {
        return b.paginasLeidas - a.paginasLeidas;
      }
      return a.nombre.localeCompare(b.nombre, "es");
    });

    const campeonAnterior = await obtenerCampeonTemporadaAnterior(listaAventureros);
    const campeonActual = listaAventureros[0] || null;
    const resto = listaAventureros.slice(1);

    mostrarCampeonAnterior(campeonAnterior);
    mostrarCampeonActual(campeonActual);
    mostrarRestoAventureros(resto);
  } catch (error) {
    console.error("Error al cargar la Orden de Aventureros:", error);
  }
}

function mostrarCampeonAnterior(campeon) {
  const contenedor = document.getElementById("contenedor-campeon-anterior");
  if (!contenedor) return;

  if (!campeon) {
    contenedor.innerHTML = `
      <div class="campeon-card campeon-anterior-card campeon-vacio">
        <div class="corona-badge">🏛️ CAMPEÓN TEMPORADA ANTERIOR</div>
        <p class="sin-datos">Aún no hay campeón registrado de la temporada pasada.</p>
      </div>
    `;
    return;
  }

  contenedor.innerHTML = `
    <div class="campeon-card campeon-anterior-card">
      <div class="corona-badge">🏛️ CAMPEÓN · ${escaparHtml(campeon.temporadaLabel)}</div>
      <div class="campeon-avatar-frame">
        <img src="${escaparHtml(campeon.avatar)}" alt="${escaparHtml(campeon.nombre)}" onerror="this.onerror=null;this.src='${AVATAR_FALLBACK}';">
      </div>
      <h2>${escaparHtml(campeon.nombre)}${renderizarMedallasTemporada(campeon.titulosTemporada)}</h2>
      <span class="campeon-clase">${escaparHtml(campeon.clase)}</span>
      ${
        campeon.prestigioTemporada > 0
          ? `<div class="campeon-stats"><span>✨ Prestigio Final: <strong>${Math.round(campeon.prestigioTemporada)}</strong></span></div>`
          : ""
      }
    </div>
  `;
}

function mostrarCampeonActual(campeon) {
  const contenedor = document.getElementById("contenedor-campeon");
  if (!contenedor) return;

  if (!campeon) {
    contenedor.innerHTML = `<p class="sin-datos">No hay un Campeón de temporada todavía.</p>`;
    return;
  }

  const avatarImg = document.getElementById("top-user-avatar");
  const nameEl = document.getElementById("top-user-name");
  const tooltipName = document.getElementById("tooltip-top-name");
  const prestigioEl = document.getElementById("top-user-prestigio");
  const librosEl = document.getElementById("top-user-libros");
  const paginasEl = document.getElementById("top-user-paginas");

  if (avatarImg && nameEl && prestigioEl && librosEl && paginasEl) {
    avatarImg.src = campeon.avatar;
    avatarImg.alt = campeon.nombre;
    avatarImg.onerror = () => {
      avatarImg.onerror = null;
      avatarImg.src = AVATAR_FALLBACK;
    };
    nameEl.innerHTML = `${escaparHtml(campeon.nombre)}${renderizarMedallasTemporada(campeon.titulosTemporada)}`;
    if (tooltipName) tooltipName.textContent = campeon.nombre;
    prestigioEl.textContent = Math.round(campeon.prestigioTemporada);
    librosEl.textContent = campeon.librosCompletados;
    paginasEl.textContent = campeon.paginasLeidas;
    return;
  }

  contenedor.innerHTML = `
    <div class="campeon-card">
      <div class="corona-badge">👑 CAMPEÓN DE TEMPORADA</div>
      <div class="campeon-avatar-frame">
        <img src="${escaparHtml(campeon.avatar)}" alt="${escaparHtml(campeon.nombre)}" onerror="this.onerror=null;this.src='${AVATAR_FALLBACK}';">
      </div>
      <h2>${escaparHtml(campeon.nombre)}${renderizarMedallasTemporada(campeon.titulosTemporada)}</h2>
      <span class="campeon-clase">${escaparHtml(campeon.clase)}</span>
      <div class="campeon-stats">
        <span>✨ Prestigio Temporada: <strong>${Math.round(campeon.prestigioTemporada)}</strong></span>
        <span>📖 Páginas: <strong>${campeon.paginasLeidas}</strong></span>
        <span>📚 Libros: <strong>${campeon.librosCompletados}</strong></span>
      </div>
    </div>
  `;
}

function mostrarRestoAventureros(lista) {
  const contenedorLista = document.getElementById("lista-aventureros");
  if (!contenedorLista) return;

  contenedorLista.innerHTML = "";

  if (lista.length === 0) {
    contenedorLista.innerHTML = `<p class="sin-mas-aventureros">No hay más aventureros en la clasificación.</p>`;
    return;
  }

  lista.forEach((aventurero, idx) => {
    const puestoReal = idx + 2; // #1 es el campeón actual
    const item = document.createElement("div");
    item.className = "aventurero-item";
    item.innerHTML = `
      <span class="puesto">#${puestoReal}</span>
      <img class="mini-avatar" src="${escaparHtml(aventurero.avatar)}" alt="${escaparHtml(aventurero.nombre)}" onerror="this.onerror=null;this.src='${AVATAR_FALLBACK}';">
      <div class="info">
        <strong>${escaparHtml(aventurero.nombre)}${renderizarMedallasTemporada(aventurero.titulosTemporada)}</strong>
        <span>${escaparHtml(aventurero.clase)}</span>
      </div>
      <span class="prestigio" title="Prestigio de temporada">✨ ${Math.round(aventurero.prestigioTemporada)}</span>
    `;
    contenedorLista.appendChild(item);
  });
}

function renderizarMedallasTemporada(titulosTemporada = []) {
  if (!Array.isArray(titulosTemporada) || titulosTemporada.length === 0) return "";

  return titulosTemporada
    .map((t) => {
      const etiqueta = escaparHtml(t?.nombre || `Campeón de ${t?.temporadaId || "Temporada"}`);
      const icono = escaparHtml(t?.emblema || "🏆");
      return `<span class="badge-campeon-temporada" title="${etiqueta}" style="margin-left: 6px; cursor: help;">${icono}</span>`;
    })
    .join("");
}

function aplicarLaurelesAPnjs() {
  const nodos = document.querySelectorAll(".tree-node:not(.top-node)");
  nodos.forEach((nodo) => {
    const nombreEl = nodo.querySelector(".node-name");
    if (!nombreEl) return;

    const clave = nombreEl.textContent.trim().toLowerCase();
    const titulos = PALMARES_PNJ[clave] || [];
    if (titulos.length === 0 || nodo.querySelector(".laureles-pnj")) return;

    const span = document.createElement("span");
    span.className = "laureles-pnj";
    span.title = titulos.map((t) => t.nombre || t.temporadaId).join(" · ");
    span.style.marginLeft = "6px";
    span.textContent = titulos.map((t) => t.emblema || "🏆").join(" ");
    nombreEl.appendChild(span);
  });
}