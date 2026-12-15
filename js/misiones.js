// js/misiones.js
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  arrayUnion,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";

const auth = getAuth(app);
const db = getFirestore(app);

let currentUserId = null;
let userData = null;
let todasLasMisiones = [];
let filtroActivo = "mes_actual"; // 'todas', 'mes_actual', 'en_curso', 'completadas'

const DEFAULT_COVER_URL = "https://via.placeholder.com/150x220?text=Sin+Portada";

function parsearFechaMision(valorFecha) {
  if (!valorFecha) return new Date();
  if (typeof valorFecha?.toDate === "function") {
    const d = valorFecha.toDate();
    return Number.isNaN(d.getTime()) ? new Date() : d;
  }
  const d = new Date(valorFecha);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }
  currentUserId = user.uid;

  try {
    const userSnap = await getDoc(doc(db, "aventureros", user.uid));
    userData = userSnap.exists() ? userSnap.data() : {};
  } catch (err) {
    console.warn("Aviso al cargar datos del aventurero en misiones:", err);
    userData = {};
  }

  inicializarModalCreacion();
  await cargarTablonMisiones();
});

async function cargarTablonMisiones() {
  const contenedor = document.getElementById("tablon-misiones-lista");
  if (!contenedor) return;

  contenedor.innerHTML = `<p style="text-align: center; color: #f3e5ab; font-style: italic; width: 100%;">Examinando pergaminos en el tablón...</p>`;

  try {
    const querySnap = await getDocs(collection(db, "misionesSecundarias"));
    todasLasMisiones = [];

    querySnap.forEach((docSnap) => {
      const data = docSnap.data();
      todasLasMisiones.push({
        id: docSnap.id,
        ...data,
        fechaCreacionObj: parsearFechaMision(data.fechaCreacion)
      });
    });

    renderizarPestanasFiltros();
    renderizarMisionesFiltradas();
  } catch (error) {
    console.error("Error al cargar misiones:", error);
    contenedor.innerHTML =
      "<p style='color: #ff6b6b; text-align: center; width: 100%;'>Error al consultar los archivos del tablón.</p>";
  }
}

function renderizarPestanasFiltros() {
  const contenedorCiclos = document.getElementById("contenedor-pestanas-ciclos");
  if (!contenedorCiclos) return;

  contenedorCiclos.innerHTML = `
    <button type="button" class="btn-ciclo ${filtroActivo === "mes_actual" ? "activo" : ""}" data-filtro="mes_actual">🗡️ Mes en Curso</button>
    <button type="button" class="btn-ciclo ${filtroActivo === "en_curso" ? "activo" : ""}" data-filtro="en_curso">⏳ Mis Misiones Aceptadas</button>
    <button type="button" class="btn-ciclo ${filtroActivo === "completadas" ? "activo" : ""}" data-filtro="completadas">📜 Histórico Completadas</button>
    <button type="button" class="btn-ciclo ${filtroActivo === "todas" ? "activo" : ""}" data-filtro="todas">🌍 Todas las Misiones</button>
  `;

  contenedorCiclos.querySelectorAll(".btn-ciclo").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      filtroActivo = e.currentTarget.getAttribute("data-filtro");
      renderizarPestanasFiltros();
      renderizarMisionesFiltradas();
    });
  });
}

function renderizarMisionesFiltradas() {
  const contenedor = document.getElementById("tablon-misiones-lista");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  const fechaHoy = new Date();
  const mesActual = fechaHoy.getMonth();
  const anoActual = fechaHoy.getFullYear();

  let misionesAVisualizar = [];

  if (filtroActivo === "mes_actual") {
    misionesAVisualizar = todasLasMisiones.filter((m) => {
      const f = m.fechaCreacionObj;
      return f.getMonth() === mesActual && f.getFullYear() === anoActual;
    });
  } else if (filtroActivo === "en_curso") {
    misionesAVisualizar = todasLasMisiones.filter((m) => {
      const aceptados = Array.isArray(m.usuariosAceptaron) ? m.usuariosAceptaron : [];
      const completados = Array.isArray(m.usuariosCompletaron) ? m.usuariosCompletaron : [];
      return aceptados.includes(currentUserId) && !completados.includes(currentUserId);
    });
  } else if (filtroActivo === "completadas") {
    misionesAVisualizar = todasLasMisiones
      .filter((m) => Array.isArray(m.usuariosCompletaron) && m.usuariosCompletaron.includes(currentUserId))
      .sort((a, b) => b.fechaCreacionObj - a.fechaCreacionObj);
  } else {
    misionesAVisualizar = [...todasLasMisiones].sort((a, b) => b.fechaCreacionObj - a.fechaCreacionObj);
  }

  if (misionesAVisualizar.length === 0) {
    let msgVacio = "No hay contratos registrados en esta sección.";
    if (filtroActivo === "mes_actual") msgVacio = "No hay misiones secundarias creadas durante este mes.";
    if (filtroActivo === "en_curso") msgVacio = "No tienes expediciones aceptadas pendientes de terminar.";
    if (filtroActivo === "completadas") msgVacio = "Aún no has completado ninguna misión secundaria.";

    contenedor.innerHTML = `<p style="text-align: center; color: #f3e5ab; font-style: italic; grid-column: 1/-1;">${msgVacio}</p>`;
    return;
  }

  const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

  misionesAVisualizar.forEach((mision) => {
    const usuariosCompletaron = Array.isArray(mision.usuariosCompletaron) ? mision.usuariosCompletaron : [];
    const usuariosAceptaron = Array.isArray(mision.usuariosAceptaron) ? mision.usuariosAceptaron : [];
    const completadoPorMi = usuariosCompletaron.includes(currentUserId);
    const yaUnido = usuariosAceptaron.includes(currentUserId);

    const card = document.createElement("div");
    card.className = `pergamino-card ${completadoPorMi ? "completado" : ""}`;

    const titulo = mision.titulo || mision.libro || "Misión sin título";
    const autor = mision.autor || "Desconocido";
    const proclama = mision.proclama || mision.mensaje || mision.mensajeProponente || mision.descripcion || "Sin proclama específica";
    const paginas = Number(mision.paginas) || 0;
    const creadorNombre = mision.creadorNombre || "Aventurero";
    const portadaUrl = mision.portadaUrl || DEFAULT_COVER_URL;
    const fechaTexto = `${meses[mision.fechaCreacionObj.getMonth()]} ${mision.fechaCreacionObj.getFullYear()}`;

    card.innerHTML = `
      <img src="${portadaUrl}" alt="${titulo}" style="width: 55px; height: 80px; object-fit: cover; border-radius: 3px; border: 1px solid #8b5a2b; flex-shrink: 0;" onerror="this.onerror=null;this.src='${DEFAULT_COVER_URL}'">
      <div style="flex-grow: 1;">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <h3 style="word-break: break-word; margin: 0;">📜 ${titulo}</h3>
          <small style="font-size: 0.65rem; color: #8b5a2b; font-weight: bold; flex-shrink: 0;">${fechaTexto}</small>
        </div>
        <div class="detalles-completos">
          <p style="margin: 3px 0; font-size: 0.8rem;"><strong>Autor:</strong> ${autor}</p>
          <p style="margin: 3px 0; font-size: 0.75rem; font-style: italic; color: #5c4033;">«${proclama}»</p>
          <p style="margin: 3px 0; font-size: 0.7rem; color: #714624;">📄 ${paginas} págs | 👤 Creado por: ${creadorNombre}</p>
        </div>
        <div style="margin-top: 6px;">
          ${
            completadoPorMi
              ? `<span style="font-size: 0.75rem; font-weight: bold; color: #2e7d32; display: block; text-align: center;">✅ Expedición Conquistada</span>`
              : !yaUnido
              ? `<button type="button" class="btn-accion-tablon btn-unirse" data-id="${mision.id}">🗡️ Unirse a la Exploración</button>`
              : `<span style="font-size: 0.75rem; font-weight: bold; color: #8b5a2b; display: block; text-align: center;">⏳ En curso (Termina en tu Perfil)</span>`
          }
        </div>
      </div>
    `;

    const btnUnirse = card.querySelector(".btn-unirse");
    if (btnUnirse) {
      btnUnirse.addEventListener("click", () => unirseAMisionPortal(mision.id));
    }

    contenedor.appendChild(card);
  });
}

async function unirseAMisionPortal(misionId) {
  try {
    const misionRef = doc(db, "misionesSecundarias", misionId);
    await updateDoc(misionRef, {
      usuariosAceptaron: arrayUnion(currentUserId)
    });

    alert("⚔️ ¡Te has unido a la expedición! El contrato ha sido marcado. Para darlo por terminado y enfrentarte al calabozo, visita tu Perfil.");
    await cargarTablonMisiones();
  } catch (error) {
    console.error("Error al unirse a la misión:", error);
    alert("❌ No se pudo firmar el contrato.");
  }
}

function inicializarModalCreacion() {
  const modal = document.getElementById("modal-buscador-mision");
  const btnAbrir = document.getElementById("btn-abrir-buscador-mision");
  const btnCerrar = document.getElementById("btn-cerrar-modal-mision");
  const form = document.getElementById("form-crear-portal");

  if (btnAbrir && modal && !btnAbrir.dataset.modalBound) {
    btnAbrir.dataset.modalBound = "true";
    btnAbrir.addEventListener("click", () => modal.classList.remove("oculto"));
  }

  if (btnCerrar && modal && !btnCerrar.dataset.modalBound) {
    btnCerrar.dataset.modalBound = "true";
    btnCerrar.addEventListener("click", () => modal.classList.add("oculto"));
  }

  if (form && !form.dataset.submitBound) {
    form.dataset.submitBound = "true";
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const titulo = document.getElementById("mision-titulo")?.value.trim() || "";
      const autor = document.getElementById("mision-autor")?.value.trim() || "Desconocido";
      const paginas = Number(document.getElementById("mision-paginas")?.value) || 100;
      const portadaUrl = document.getElementById("mision-portada-url")?.value.trim() || "";
      const proclama = document.getElementById("mision-proclama")?.value.trim() || "";

      if (!titulo) return;

      const nombreCreador = userData?.nombre || "Aventurero del Cónclave";

      try {
        await addDoc(collection(db, "misionesSecundarias"), {
          titulo,
          libro: titulo,
          autor,
          paginas,
          portadaUrl,
          proclama,
          mensajeProponente: proclama || `¡Aventureros! Os convoco a explorar el reino de ${titulo}.`,
          creadorId: currentUserId,
          creadorNombre: nombreCreador,
          activa: true,
          usuariosAceptaron: [currentUserId],
          usuariosCompletaron: [],
          fechaCreacion: serverTimestamp()
        });

        alert("📜 ¡Nuevo contrato clavado en el tablón con éxito!");
        modal.classList.add("oculto");
        form.reset();
        await cargarTablonMisiones();
      } catch (err) {
        console.error("Error al crear contrato:", err);
        alert("❌ No se pudo clavar el contrato en el roble.");
      }
    });
  }
}