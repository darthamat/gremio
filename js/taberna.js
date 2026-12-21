// js/taberna.js
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  runTransaction,
  collection,
  query,
  where,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";
import {
  generarIntervencionesSeguidoresEnComentario,
  renderizarIntervencionesSeguidoresHtml
} from "./vocesSeguidoresTaberna.js";

const auth = getAuth(app);
const db = getFirestore(app);

let currentUser = null;
let userDataActual = {};
let seccionActiva = "todas"; // 'todas' | 'retos' | 'misiones'
let hilosCargados = [];
let textoBusqueda = "";
let filtroMes = "";
let filtroGenero = "";
const hilosAbiertos = new Set();

function escapeHTML(texto = "") {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function crearSlugSeguro(valor = "") {
  return String(valor)
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "_");
}

function generarIdEntrada() {
  return `ent_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function etiquetaOrigen(tipo = "retos") {
  if (tipo === "misiones") return "📜 Misión / Lectura libre";
  return "⚔️ Reto mensual";
}

function normalizarGeneroHilo(hilo = {}) {
  const g = String(hilo.genero || "").trim();
  return g || "Sin género";
}

function obtenerClaveMesHilo(hilo = {}) {
  const entradas = Array.isArray(hilo.comentarios) ? hilo.comentarios : [];
  const ultimaEntrada = entradas[entradas.length - 1];
  const candidata = ultimaEntrada?.fecha || hilo.actualizadoEn || hilo.fechaCreacion || "";
  const fecha = new Date(candidata);
  if (Number.isNaN(fecha.getTime())) return "";
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  return `${fecha.getFullYear()}-${mes}`;
}

function formatearEtiquetaMes(claveYYYYMM) {
  const [anio, mes] = claveYYYYMM.split("-").map(Number);
  if (!anio || !mes) return claveYYYYMM;
  const fecha = new Date(anio, mes - 1, 1);
  return fecha.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }
  currentUser = user;

  try {
    const userSnap = await getDoc(doc(db, "aventureros", user.uid));
    if (userSnap.exists()) {
      userDataActual = userSnap.data();
    }
  } catch (err) {
    console.warn("Aviso al cargar datos del aventurero en la taberna:", err);
  }

  inicializarTabs();
  inicializarBuscador();

  const urlParams = new URLSearchParams(window.location.search);
  const seccionUrl = urlParams.get("seccion");
  if (seccionUrl === "todas" || seccionUrl === "retos" || seccionUrl === "misiones") {
    seccionActiva = seccionUrl;
    sincronizarBotonesTab();
  }

  await cargarHilosTaberna(seccionActiva);
});

function sincronizarBotonesTab() {
  document.querySelectorAll(".btn-tab-foro").forEach((b) => {
    b.classList.toggle("activo", b.getAttribute("data-seccion") === seccionActiva);
  });
}

function inicializarTabs() {
  const botones = document.querySelectorAll(".btn-tab-foro");
  botones.forEach((btn) => {
    if (btn.dataset.tabForoBound === "true") return;
    btn.dataset.tabForoBound = "true";

    btn.addEventListener("click", () => {
      seccionActiva = btn.getAttribute("data-seccion") || "todas";
      sincronizarBotonesTab();
      cargarHilosTaberna(seccionActiva);
    });
  });
}

function inicializarBuscador() {
  const input = document.getElementById("buscador-hilos-taberna");
  if (!input || input.dataset.bound === "true") return;
  input.dataset.bound = "true";

  input.addEventListener("input", () => {
    textoBusqueda = input.value.trim().toLowerCase();
    renderizarListaHilos();
  });
}

export async function asegurarHiloTaberna(userId, datosLibro = {}, tipoSeccion = "retos") {
  try {
    const baseSlug = crearSlugSeguro(datosLibro.id || datosLibro.titulo || "obra");
    const hiloId = `hilo_${baseSlug || "obra"}`;
    const hiloRef = doc(db, "taberna_hilos", hiloId);
    const snap = await getDoc(hiloRef);

    const tipoNormalizado = tipoSeccion === "misiones" ? "misiones" : "retos";
    const generoLimpio = String(datosLibro.genero || "").trim();

    if (!snap.exists()) {
      await setDoc(hiloRef, {
        tipo: tipoNormalizado,
        tituloLibro: datosLibro.titulo || "Obra sin título",
        autor: datosLibro.autor || "Desconocido",
        genero: generoLimpio || "Sin género",
        portadaUrl: datosLibro.portadaUrl || "",
        creadorHiloId: userId,
        comentarios: [],
        fechaCreacion: new Date().toISOString(),
        actualizadoEn: new Date().toISOString()
      });
    } else if (generoLimpio && !snap.data()?.genero) {
      await setDoc(hiloRef, { genero: generoLimpio }, { merge: true });
    }
  } catch (err) {
    console.error("Error al asegurar el hilo en la taberna:", err);
  }
}

async function cargarHilosTaberna(tipoSeccion) {
  const contenedor = document.getElementById("contenedor-hilos");
  if (!contenedor) return;

  contenedor.innerHTML = `<p style="text-align: center; font-style: italic; color: #f3e5ab;">Consultando los anales del foro en la Taberna...</p>`;

  try {
    const baseCol = collection(db, "taberna_hilos");
    const q =
      tipoSeccion === "todas"
        ? baseCol
        : query(baseCol, where("tipo", "==", tipoSeccion));

    const querySnapshot = await getDocs(q);
    hilosCargados = [];

    querySnapshot.forEach((docSnap) => {
      hilosCargados.push({ id: docSnap.id, ...docSnap.data() });
    });

    if (hilosCargados.length > 0 && hilosAbiertos.size === 0) {
      hilosAbiertos.add(hilosCargados[0].id);
    }

    renderizarListaHilos();
  } catch (err) {
    console.error("Error al cargar la taberna:", err);
    contenedor.innerHTML = "<p style='color: #ff6b6b; text-align: center;'>Error al invocar los murmullos de la taberna.</p>";
  }
}

function sincronizarOpcionesFiltros() {
  const selectMes = document.getElementById("filtro-mes-taberna");
  const selectGenero = document.getElementById("filtro-genero-taberna");

  if (selectMes) {
    const meses = [...new Set(hilosCargados.map(obtenerClaveMesHilo).filter(Boolean))]
      .sort()
      .reverse();
    selectMes.innerHTML =
      `<option value="">Todos los meses</option>` +
      meses
        .map((m) => `<option value="${escapeHTML(m)}">${escapeHTML(formatearEtiquetaMes(m))}</option>`)
        .join("");
    selectMes.value = meses.includes(filtroMes) ? filtroMes : "";
    filtroMes = selectMes.value;

    if (selectMes.dataset.bound !== "true") {
      selectMes.dataset.bound = "true";
      selectMes.addEventListener("change", () => {
        filtroMes = selectMes.value;
        renderizarListaHilos();
      });
    }
  }

  if (selectGenero) {
    const hilosMisiones = hilosCargados.filter((h) => h.tipo === "misiones");
    const fuente = hilosMisiones.length > 0 ? hilosMisiones : hilosCargados;
    const generos = [...new Set(fuente.map(normalizarGeneroHilo))].sort((a, b) =>
      a.localeCompare(b, "es")
    );

    selectGenero.innerHTML =
      `<option value="">Todos los géneros</option>` +
      generos.map((g) => `<option value="${escapeHTML(g)}">${escapeHTML(g)}</option>`).join("");
    selectGenero.value = generos.includes(filtroGenero) ? filtroGenero : "";
    filtroGenero = selectGenero.value;
    selectGenero.disabled = seccionActiva === "retos";

    if (selectGenero.dataset.bound !== "true") {
      selectGenero.dataset.bound = "true";
      selectGenero.addEventListener("change", () => {
        filtroGenero = selectGenero.value;
        renderizarListaHilos();
      });
    }
  }
}

function normalizarEntradas(comentarios = []) {
  const lista = Array.isArray(comentarios) ? comentarios : [];
  return lista.map((item, idx) => ({
    ...item,
    id: item?.id || `legacy_${idx}`
  }));
}

function renderRespuestaAnidada(respuesta, depth = 1) {
  const autor = escapeHTML(respuesta.nombreUsuario || "Aventurero del Gremio");
  const texto = escapeHTML(respuesta.opinion || "");
  const vocesHtml = renderizarIntervencionesSeguidoresHtml(respuesta.intervencionesSeguidores);
  const margen = Math.min(depth, 3) * 18;

  return `
    <div class="respuesta-anidada" style="margin-left: ${margen}px; padding: 9px 12px; margin-top: 8px; border-left: 2px solid #8b5a2b; background: rgba(255, 248, 231, 0.55); border-radius: 0 4px 4px 0;">
      <div style="display: flex; justify-content: space-between; gap: 8px; font-size: 0.84rem;">
        <strong>↳ ${autor}</strong>
        <span style="color: #714624; font-size: 0.78rem;">Réplica</span>
      </div>
      <p style="margin: 4px 0 0; font-size: 0.86rem; color: #3b2219; white-space: pre-line;">${texto}</p>
      ${vocesHtml}
    </div>
  `;
}

function renderizarListaHilos() {
  sincronizarOpcionesFiltros();

  const contenedor = document.getElementById("contenedor-hilos");
  if (!contenedor) return;

  const filtrados = hilosCargados.filter((h) => {
    if (textoBusqueda) {
      const titulo = String(h.tituloLibro || "").toLowerCase();
      const autor = String(h.autor || "").toLowerCase();
      const genero = normalizarGeneroHilo(h).toLowerCase();
      if (!titulo.includes(textoBusqueda) && !autor.includes(textoBusqueda) && !genero.includes(textoBusqueda)) {
        return false;
      }
    }

    if (filtroMes && obtenerClaveMesHilo(h) !== filtroMes) {
      return false;
    }

    if (seccionActiva === "misiones" && filtroGenero && normalizarGeneroHilo(h) !== filtroGenero) {
      return false;
    }

    return true;
  });

  if (filtrados.length === 0) {
    contenedor.innerHTML = `
      <div style="text-align: center; padding: 40px; background: rgba(243,229,171,0.1); border: 2px dashed #8b5a2b; border-radius: 6px; color: #f3e5ab;">
        <p>🍺 Aún no hay hilos de lectura que coincidan con este filtro.</p>
        <small>Completa un reto mensual o una lectura libre para abrir el debate del libro.</small>
      </div>`;
    return;
  }

  contenedor.innerHTML = "";

  filtrados.forEach((hilo) => {
    const entradas = normalizarEntradas(hilo.comentarios);
    const resenasPrincipales = entradas.filter((e) => !e.parentId);
    const respuestasPorPadre = new Map();

    entradas.forEach((e) => {
      if (!e.parentId) return;
      const arr = respuestasPorPadre.get(e.parentId) || [];
      arr.push(e);
      respuestasPorPadre.set(e.parentId, arr);
    });

    const puntuadas = resenasPrincipales.filter((r) => Number(r.puntuacion) > 0);
    const sumaNotas = puntuadas.reduce((acc, r) => acc + Number(r.puntuacion), 0);
    const notaMedia = puntuadas.length > 0 ? (sumaNotas / puntuadas.length).toFixed(1) : "Sin calificar";

    const estaAbierto = hilosAbiertos.has(hilo.id);
    const tituloSeguro = escapeHTML(hilo.tituloLibro || "Obra sin título");
    const autorSeguro = escapeHTML(hilo.autor || "Desconocido");
    const generoSeguro = escapeHTML(normalizarGeneroHilo(hilo));
    const portadaSegura = hilo.portadaUrl ? escapeHTML(hilo.portadaUrl) : "";
    const origenTexto = escapeHTML(etiquetaOrigen(hilo.tipo));

    const tarjeta = document.createElement("article");
    tarjeta.className = "hilo-card hilo-foro-libro";

    tarjeta.innerHTML = `
      <div class="hilo-cabecera-libro" style="display: flex; gap: 15px; align-items: center; justify-content: space-between; flex-wrap: wrap;">
        <div style="display: flex; gap: 14px; align-items: center; flex: 1; min-width: 240px;">
          ${portadaSegura ? `<img src="${portadaSegura}" alt="${tituloSeguro}" style="width: 58px; height: 84px; object-fit: cover; border-radius: 4px; border: 1px solid #8b5a2b;" onerror="this.style.display='none'">` : ""}
          <div>
            <span class="badge-origen-hilo" style="font-size: 0.75rem; color: #714624; font-weight: bold;">${origenTexto}</span>
            <h3 class="hilo-titulo" style="margin: 2px 0 4px;">📖 ${tituloSeguro}</h3>
            <p style="margin: 0; font-size: 0.85rem; color: #5c4033;">
              Autor: <strong>${autorSeguro}</strong> · Género: <strong>${generoSeguro}</strong> · ${resenasPrincipales.length} reseña(s) · ${entradas.length - resenasPrincipales.length} réplica(s)
            </p>
          </div>
        </div>
        <div style="display: flex; gap: 10px; align-items: center;">
          <span class="estrellas-badge">⭐ Media: ${notaMedia} / 10</span>
          <button type="button" class="btn-toggle-hilo" data-hilo-id="${escapeHTML(hilo.id)}" style="padding: 6px 12px; border-radius: 4px; border: 1px solid #8b5a2b; background: #fff8e7; cursor: pointer; font-weight: bold;">
            ${estaAbierto ? "Plegar hilo" : "Abrir debate"}
          </button>
        </div>
      </div>

      <div class="cuerpo-hilo-foro" style="display: ${estaAbierto ? "block" : "none"}; margin-top: 14px;">
        <div class="lista-comentarios">
          ${resenasPrincipales.length === 0 ? '<p style="font-size:0.85rem; color:#5c4033; font-style:italic;">Nadie ha inaugurado la reseña de este libro todavía.</p>' : ""}
          ${resenasPrincipales
            .map((c) => {
              const usuarioSeguro = escapeHTML(c.nombreUsuario || "Aventurero del Gremio");
              const opinionSegura = escapeHTML(c.opinion || "");
              const puntuacionSegura = Number(c.puntuacion || 0);
              const vocesHtml = renderizarIntervencionesSeguidoresHtml(c.intervencionesSeguidores);
              const hijos = respuestasPorPadre.get(c.id) || [];
              const idEscapado = escapeHTML(c.id);
              const hiloEscapado = escapeHTML(hilo.id);

              return `
                <div class="comentario-item">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; gap: 8px; flex-wrap: wrap;">
                    <strong style="color: #2a150c; font-size: 0.9rem;">🛡️ ${usuarioSeguro}</strong>
                    <span class="estrellas-badge">⭐ Puntuación: ${puntuacionSegura} / 10</span>
                  </div>
                  <p style="margin: 4px 0 0; font-size: 0.9rem; color: #3b2219; white-space: pre-line;">${opinionSegura}</p>
                  ${vocesHtml}
                  <div style="margin-top: 8px;">
                    <button type="button" class="btn-responder-comentario" onclick="window.toggleCajaRespuesta('${hiloEscapado}', '${idEscapado}')" style="font-size: 0.78rem; padding: 3px 8px; border-radius: 4px; border: 1px solid #8b5a2b; background: transparent; color: #5c4033; cursor: pointer;">
                      ↩ Responder (${hijos.length})
                    </button>
                  </div>
                  <div id="caja-respuesta-${hiloEscapado}-${idEscapado}" style="display: none; margin-top: 8px;">
                    <textarea id="text-respuesta-${hiloEscapado}-${idEscapado}" rows="2" placeholder="Responde a esta reseña..." style="width: 100%; padding: 8px; border: 1px solid #8b5a2b; background: #fff8e7; border-radius: 4px; box-sizing: border-box;"></textarea>
                    <button type="button" onclick="window.enviarRespuestaHilo('${hiloEscapado}', '${idEscapado}')" style="margin-top: 6px; padding: 5px 10px; border-radius: 4px; border: 1px solid #8b5a2b; background: #8b5a2b; color: #fff8e7; cursor: pointer; font-size: 0.82rem;">
                      Publicar réplica
                    </button>
                  </div>
                  ${hijos.map((r) => renderRespuestaAnidada(r, 1)).join("")}
                </div>
              `;
            })
            .join("")}
        </div>

        <div class="form-comentario" style="margin-top: 14px;">
          <label style="font-weight: bold; font-size: 0.9rem; display: block; margin-bottom: 5px;">✍️ Nueva reseña principal del libro:</label>
          <div style="display: flex; gap: 10px; margin-bottom: 10px; align-items: center; flex-wrap: wrap;">
            <label style="font-size: 0.85rem; font-weight: bold;">Puntuación (1 a 10):</label>
            <select id="select-nota-${escapeHTML(hilo.id)}" style="padding: 5px 10px; border-radius: 4px; border: 1px solid #8b5a2b; background: #fff8e7; font-weight: bold;">
              <option value="10">⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐ 10 - Obra Maestra</option>
              <option value="9">⭐⭐⭐⭐⭐⭐⭐⭐⭐ 9 - Excelente</option>
              <option value="8">⭐⭐⭐⭐⭐⭐⭐⭐ 8 - Muy Notable</option>
              <option value="7">⭐⭐⭐⭐⭐⭐⭐ 7 - Notable</option>
              <option value="6" selected>⭐⭐⭐⭐⭐⭐ 6 - Bien</option>
              <option value="5">⭐⭐⭐⭐⭐ 5 - Pasable</option>
              <option value="4">⭐⭐⭐⭐ 4 - Mediocre</option>
              <option value="3">⭐⭐⭐ 3 - Flojo</option>
              <option value="2">⭐⭐ 2 - Malo</option>
              <option value="1">⭐ 1 - Infumable</option>
            </select>
          </div>
          <textarea id="text-opinion-${escapeHTML(hilo.id)}" rows="3" placeholder="¿Qué te ha parecido el libro? Trama, personajes, ritmo..." style="width: 100%; padding: 10px; border: 1px solid #8b5a2b; background: #fff8e7; border-radius: 4px; font-family: inherit; box-sizing: border-box;"></textarea>
          <button type="button" class="btn-enviar-opinion" onclick="window.enviarOpinionHilo('${escapeHTML(hilo.id)}')">💬 Publicar Reseña en el Hilo</button>
        </div>
      </div>
    `;

    const btnToggle = tarjeta.querySelector(".btn-toggle-hilo");
    btnToggle?.addEventListener("click", () => {
      if (hilosAbiertos.has(hilo.id)) {
        hilosAbiertos.delete(hilo.id);
      } else {
        hilosAbiertos.add(hilo.id);
      }
      renderizarListaHilos();
    });

    contenedor.appendChild(tarjeta);
  });
}

window.toggleCajaRespuesta = function (hiloId, comentarioId) {
  const caja = document.getElementById(`caja-respuesta-${hiloId}-${comentarioId}`);
  if (!caja) return;
  caja.style.display = caja.style.display === "none" ? "block" : "none";
};

async function anexarEntradaConTransaccion(hiloId, nuevaEntrada) {
  const hiloRef = doc(db, "taberna_hilos", hiloId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(hiloRef);
    if (!snap.exists()) return;
    const data = snap.data() || {};
    const actuales = Array.isArray(data.comentarios) ? data.comentarios : [];
    tx.update(hiloRef, {
      comentarios: [...actuales, nuevaEntrada],
      actualizadoEn: new Date().toISOString()
    });
  });
}

window.enviarOpinionHilo = async function (hiloId) {
  if (!currentUser) {
    alert("Debes iniciar sesión para publicar en la Taberna.");
    return;
  }

  const selectNota = document.getElementById(`select-nota-${hiloId}`);
  const textOpinion = document.getElementById(`text-opinion-${hiloId}`);
  if (!selectNota || !textOpinion) return;

  const puntuacion = Number(selectNota.value);
  const opinion = textOpinion.value.trim();
  if (!opinion) {
    alert("Por favor, escribe tu reseña antes de publicar.");
    return;
  }

  try {
    const userSnap = await getDoc(doc(db, "aventureros", currentUser.uid));
    if (userSnap.exists()) userDataActual = userSnap.data();

    const hiloSnap = await getDoc(doc(db, "taberna_hilos", hiloId));
    const tituloLibro = hiloSnap.exists() ? hiloSnap.data()?.tituloLibro || "" : "";

    const intervencionesSeguidores = generarIntervencionesSeguidoresEnComentario(
      userDataActual.seguidores || [],
      { tituloLibro }
    );

    const nuevaEntrada = {
      id: generarIdEntrada(),
      parentId: null,
      userId: currentUser.uid,
      nombreUsuario: userDataActual.nombre || "Aventurero del Gremio",
      puntuacion,
      opinion,
      intervencionesSeguidores,
      fecha: new Date().toISOString()
    };

    await anexarEntradaConTransaccion(hiloId, nuevaEntrada);
    hilosAbiertos.add(hiloId);
    textOpinion.value = "";
    await cargarHilosTaberna(seccionActiva);
  } catch (err) {
    console.error("Error al publicar reseña:", err);
    alert("No se pudo registrar tu reseña en el foro.");
  }
};

window.enviarRespuestaHilo = async function (hiloId, comentarioPadreId) {
  if (!currentUser) {
    alert("Debes iniciar sesión para responder en la Taberna.");
    return;
  }

  const textarea = document.getElementById(`text-respuesta-${hiloId}-${comentarioPadreId}`);
  if (!textarea) return;

  const opinion = textarea.value.trim();
  if (!opinion) {
    alert("Escribe una réplica antes de enviarla.");
    return;
  }

  try {
    const userSnap = await getDoc(doc(db, "aventureros", currentUser.uid));
    if (userSnap.exists()) userDataActual = userSnap.data();

    const hiloSnap = await getDoc(doc(db, "taberna_hilos", hiloId));
    const tituloLibro = hiloSnap.exists() ? hiloSnap.data()?.tituloLibro || "" : "";

    const intervencionesSeguidores = generarIntervencionesSeguidoresEnComentario(
      userDataActual.seguidores || [],
      { tituloLibro }
    );

    const nuevaReplica = {
      id: generarIdEntrada(),
      parentId: comentarioPadreId,
      userId: currentUser.uid,
      nombreUsuario: userDataActual.nombre || "Aventurero del Gremio",
      puntuacion: 0,
      opinion,
      intervencionesSeguidores,
      fecha: new Date().toISOString()
    };

    await anexarEntradaConTransaccion(hiloId, nuevaReplica);
    hilosAbiertos.add(hiloId);
    textarea.value = "";
    await cargarHilosTaberna(seccionActiva);
  } catch (err) {
    console.error("Error al publicar réplica:", err);
    alert("No se pudo registrar tu réplica.");
  }
};