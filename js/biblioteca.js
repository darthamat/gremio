// js/biblioteca.js
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  where,
  or,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";
import { registrarLecturaLibre } from "./gestorLibros.js";
import { asegurarHiloTaberna } from "./taberna.js";
import { inicializarBuscadorGremio, abrirBuscadorGremio } from "./buscadorGremio.js";

const auth = getAuth(app);
const db = getFirestore(app);

let currentUser = null;
let librosBibliotecaCache = [];
let anioSeleccionado = "todos";
let resizeObserverEstante = null;

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }
  currentUser = user;
  await cargarBiblioteca();
});

function crearSlugLibro(titulo = "") {
  return String(titulo)
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_");
}

function parsearFechaSegura(fechaBruta) {
  if (!fechaBruta) return null;
  const fechaObj =
    typeof fechaBruta?.toDate === "function"
      ? fechaBruta.toDate()
      : new Date(fechaBruta);
  return Number.isNaN(fechaObj.getTime()) ? null : fechaObj;
}

function formatearFechaLectura(fechaBruta) {
  const fechaObj = parsearFechaSegura(fechaBruta);
  if (!fechaObj) return null;
  return fechaObj.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function obtenerFechaYAnioLibro(libro, entradaPersonal = null) {
  const fechaBruta =
    entradaPersonal?.fechaFinLectura ||
    entradaPersonal?.fechaCompletado ||
    entradaPersonal?.fechaTerminado ||
    libro.fechaFinLectura ||
    libro.fechaCompletado ||
    libro.fechaTerminado ||
    libro.fechaCreacion;

  const fechaObj = parsearFechaSegura(fechaBruta);
  if (!fechaObj) {
    return { fechaBruta: null, fechaObj: null, anioKey: "sin_fecha" };
  }

  return {
    fechaBruta,
    fechaObj,
    anioKey: String(fechaObj.getFullYear())
  };
}

async function cargarMapaMisLibros(uid) {
  const mapa = new Map();
  try {
    const snap = await getDocs(collection(db, "aventureros", uid, "misLibros"));
    snap.forEach((docSnap) => {
      const data = docSnap.data() || {};
      const clave = data.libroId || docSnap.id;
      mapa.set(clave, data);
      if (data.titulo) {
        const slug = crearSlugLibro(data.titulo);
        if (slug && !mapa.has(slug)) mapa.set(slug, data);
      }
    });
  } catch (error) {
    console.warn("Aviso al cargar fechas personales de misLibros:", error);
  }
  return mapa;
}

function observarResizeEstante() {
  const estante = document.getElementById("estante-libros");
  if (!estante || typeof ResizeObserver === "undefined") return;

  if (resizeObserverEstante) {
    resizeObserverEstante.disconnect();
  }

  let ultimoAncho = estante.clientWidth;
  let timer = null;

  resizeObserverEstante = new ResizeObserver(() => {
    const anchoActual = estante.clientWidth;
    if (!anchoActual || Math.abs(anchoActual - ultimoAncho) < 24) return;
    ultimoAncho = anchoActual;

    clearTimeout(timer);
    timer = setTimeout(() => {
      if (librosBibliotecaCache.length > 0) {
        renderizarEstantesBiblioteca();
      }
    }, 120);
  });

  resizeObserverEstante.observe(estante);
}

async function cargarBiblioteca() {
  try {
    const estante = document.getElementById("estante-libros");
    if (!estante) return;

    estante.innerHTML = "";
    librosBibliotecaCache = [];

    // 1. Obtener datos oficiales del aventurero (Sincronización de Contadores)
    const aventureroRef = doc(db, "aventureros", currentUser.uid);
    const aventureroSnap = await getDoc(aventureroRef);

    if (aventureroSnap.exists()) {
      const dataAventurero = aventureroSnap.data();
      const prestigioHistorico = Number(dataAventurero.prestigio) || 0;
      const prestigioTemporada = Number(dataAventurero.prestigioTemporada) || 0;

      const elemLibros = document.getElementById("total-libros");
      const elemPaginas = document.getElementById("total-paginas");
      const elemXp = document.getElementById("total-xp");
      const elemPrestigio = document.getElementById("total-prestigio");
      const elemMarcapaginas =
        document.getElementById("total-marcapaginas") || document.getElementById("contador-marcapaginas");

      if (elemLibros) elemLibros.textContent = dataAventurero.librosCompletados || 0;
      if (elemPaginas) elemPaginas.textContent = dataAventurero.paginasLeidas || 0;
      if (elemXp) elemXp.textContent = `${dataAventurero.xp || 0} XP`;
      if (elemPrestigio) {
        elemPrestigio.textContent = prestigioHistorico + prestigioTemporada;
        elemPrestigio.title = `Histórico: ${prestigioHistorico} | Temporada: ${prestigioTemporada}`;
      }
      if (elemMarcapaginas) elemMarcapaginas.textContent = dataAventurero.marcapaginas || 0;
    }

    // 2. Cargar fechas personales de terminación desde misLibros
    const mapaMisLibros = await cargarMapaMisLibros(currentUser.uid);

    // 3. Cargar libros de la estantería
    const q = query(
      collection(db, "biblioteca"),
      or(
        where("lectores", "array-contains", currentUser.uid),
        where("usuarioId", "==", currentUser.uid)
      )
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      sincronizarSelectorAnios();
      const resumen = document.getElementById("resumen-estantes-biblioteca");
      if (resumen) resumen.textContent = "";
      estante.innerHTML = `<p class="sin-datos">Tu estantería está vacía. Completa retos o añade lecturas libres para llenar tus pergaminos.</p>`;
      return;
    }

    snapshot.forEach((docSnap) => {
      const libro = { id: docSnap.id, ...docSnap.data() };
      const entradaPersonal =
        mapaMisLibros.get(libro.id) ||
        mapaMisLibros.get(crearSlugLibro(libro.titulo || "")) ||
        null;

      const { fechaBruta, fechaObj, anioKey } = obtenerFechaYAnioLibro(libro, entradaPersonal);

      librosBibliotecaCache.push({
        libro,
        entradaPersonal,
        fechaBruta,
        fechaObj,
        anioKey
      });
    });

    observarResizeEstante();
    renderizarEstantesBiblioteca();
  } catch (error) {
    console.error("Error al cargar la biblioteca:", error);
  }
}

function sincronizarSelectorAnios() {
  const select = document.getElementById("filtro-anio-biblioteca");
  if (!select) return;

  const aniosNumericos = [
    ...new Set(
      librosBibliotecaCache
        .map((item) => item.anioKey)
        .filter((k) => /^\d{4}$/.test(k))
    )
  ].sort((a, b) => Number(b) - Number(a));

  const tieneSinFecha = librosBibliotecaCache.some((item) => item.anioKey === "sin_fecha");

  const opciones = [
    `<option value="todos">Todos los años</option>`,
    ...aniosNumericos.map((anio) => `<option value="${anio}">${anio}</option>`),
    ...(tieneSinFecha ? [`<option value="sin_fecha">Sin fecha</option>`] : [])
  ];

  select.innerHTML = opciones.join("");

  const valorValido =
    anioSeleccionado === "todos" ||
    aniosNumericos.includes(anioSeleccionado) ||
    (anioSeleccionado === "sin_fecha" && tieneSinFecha);

  anioSeleccionado = valorValido ? anioSeleccionado : "todos";
  select.value = anioSeleccionado;

  if (select.dataset.bound !== "true") {
    select.dataset.bound = "true";
    select.addEventListener("change", () => {
      anioSeleccionado = select.value;
      renderizarEstantesBiblioteca();
    });
  }
}

function partirEnBaldasPorAncho(elementosLomo, anchoContenedor) {
  const baldas = [];
  let baldaActual = [];
  let anchoAcumulado = 0;
  const gap = 6;
  const paddingHorizontal = 36;
  const limiteAncho = Math.max(240, anchoContenedor - paddingHorizontal);

  elementosLomo.forEach(({ el, anchoEstimado }) => {
    const coste = anchoEstimado + (baldaActual.length > 0 ? gap : 0);
    if (baldaActual.length > 0 && anchoAcumulado + coste > limiteAncho) {
      baldas.push(baldaActual);
      baldaActual = [el];
      anchoAcumulado = anchoEstimado;
    } else {
      baldaActual.push(el);
      anchoAcumulado += coste;
    }
  });

  if (baldaActual.length > 0) baldas.push(baldaActual);
  return baldas;
}

function renderizarEstantesBiblioteca() {
  const estante = document.getElementById("estante-libros");
  const resumen = document.getElementById("resumen-estantes-biblioteca");
  if (!estante) return;

  sincronizarSelectorAnios();

  const filtrados = librosBibliotecaCache
    .filter((item) => anioSeleccionado === "todos" || item.anioKey === anioSeleccionado)
    .sort((a, b) => (b.fechaObj?.getTime() || 0) - (a.fechaObj?.getTime() || 0));

  estante.innerHTML = "";

  if (filtrados.length === 0) {
    estante.innerHTML = `<p class="sin-datos">No hay libros registrados para el filtro seleccionado.</p>`;
    if (resumen) resumen.textContent = "";
    return;
  }

  const anchoContenedor = estante.clientWidth || estante.parentElement?.clientWidth || 800;

  const grupos =
    anioSeleccionado === "todos"
      ? [...new Set(filtrados.map((x) => x.anioKey))].map((key) => ({
          key,
          titulo: key === "sin_fecha" ? "Sin fecha registrada" : `Año ${key}`,
          items: filtrados.filter((x) => x.anioKey === key)
        }))
      : [
          {
            key: anioSeleccionado,
            titulo: anioSeleccionado === "sin_fecha" ? "Sin fecha registrada" : `Año ${anioSeleccionado}`,
            items: filtrados
          }
        ];

  let totalBaldas = 0;

  grupos.forEach((grupo) => {
    const seccionAnio = document.createElement("section");
    seccionAnio.className = "bloque-anio-biblioteca";

    const encabezado = document.createElement("h3");
    encabezado.className = "titulo-anio-biblioteca";
    encabezado.textContent = `${grupo.titulo} (${grupo.items.length})`;
    seccionAnio.appendChild(encabezado);

    const lomosPreparados = grupo.items.map(({ libro, entradaPersonal, fechaBruta }) => {
      const paginasNum = Number(entradaPersonal?.paginas ?? libro.paginas) || 100;
      const anchoEstimado = Math.min(Math.max(paginasNum / 12, 28), 65);
      const el = crearElementoLomoLibro(libro, entradaPersonal, fechaBruta);
      return { el, anchoEstimado };
    });

    const baldas = partirEnBaldasPorAncho(lomosPreparados, anchoContenedor);
    totalBaldas += baldas.length;

    baldas.forEach((lomosBalda) => {
      const balda = document.createElement("div");
      balda.className = "balda-estanteria";
      lomosBalda.forEach((lomo) => balda.appendChild(lomo));
      seccionAnio.appendChild(balda);
    });

    estante.appendChild(seccionAnio);
  });

  if (resumen) {
    resumen.textContent = `${filtrados.length} libro(s) en ${totalBaldas} balda(s)`;
  }
}

let tooltipGlobal = document.getElementById("tooltip-global");
if (!tooltipGlobal) {
  tooltipGlobal = document.createElement("div");
  tooltipGlobal.id = "tooltip-global";
  tooltipGlobal.className = "tooltip-libro-global";
  document.body.appendChild(tooltipGlobal);
}

function obtenerColorSegunGenero(libro) {
  if (libro.colorLomo) return libro.colorLomo;
  if (libro.color) return libro.color;

  let generosTexto = "";
  if (Array.isArray(libro.generos)) {
    generosTexto = libro.generos.join(" ").toLowerCase();
  } else if (typeof libro.genero === "string") {
    generosTexto = libro.genero.toLowerCase();
  }

  if (generosTexto.includes("fantasia") || generosTexto.includes("fantasía")) {
    return "#2e7d32";
  }
  if (generosTexto.includes("ficcion") || generosTexto.includes("ficción")) {
    return "#c62828";
  }
  if (generosTexto.includes("terror") || generosTexto.includes("miedo") || generosTexto.includes("suspense")) {
    return "#521e86";
  }

    if (generosTexto.includes("suspense") || generosTexto.includes("novela negra") || generosTexto.includes("policiacia") || generosTexto.includes("crimen") || generosTexto.includes("negra") ) {
    return "#1c1b1d";
  }

  if (
    generosTexto.includes("no ficcion") ||
    generosTexto.includes("no-ficción") ||
    generosTexto.includes("historia") ||
    generosTexto.includes("biografia") ||
    generosTexto.includes("ensayo")
  ) {
    return "#d4af37";
  }

  const esReto =
    libro.esReto ||
    libro.tipoOrigen === "RETO_GREMIO" ||
    (Array.isArray(libro.retosAsociados) && libro.retosAsociados.length > 0);
  return esReto ? "#8e44ad" : "#8b263e";
}

function crearElementoLomoLibro(libro, entradaPersonal = null, fechaBruta = null) {
  const lomo = document.createElement("div");
  lomo.className = "lomo-libro";

  const paginasNum = Number(entradaPersonal?.paginas ?? libro.paginas) || 100;
  const ancho = Math.min(Math.max(paginasNum / 12, 28), 65);
  const alto = Math.min(Math.max(180 + paginasNum / 10, 190), 240);

  const esReto =
    Boolean(entradaPersonal?.esReto) ||
    libro.esReto ||
    libro.tipoOrigen === "RETO_GREMIO" ||
    (Array.isArray(libro.retosAsociados) && libro.retosAsociados.length > 0);

  const colorFondo = obtenerColorSegunGenero(entradaPersonal || libro);

  lomo.style.width = `${ancho}px`;
  lomo.style.height = `${alto}px`;
  lomo.style.backgroundColor = colorFondo;

  const fechaTexto = formatearFechaLectura(fechaBruta) || "Fecha no registrada";

  const tituloSpan = document.createElement("span");
  tituloSpan.className = "lomo-titulo";
  tituloSpan.textContent = libro.titulo || entradaPersonal?.titulo || "Sin título";
  lomo.appendChild(tituloSpan);

  const urlPortada =
    entradaPersonal?.portadaUrl ||
    libro.portadaUrl ||
    libro.imagenUrl ||
    "https://via.placeholder.com/100x150/1e1e2f/f39c12?text=Sin+Portada";

  lomo.addEventListener("mouseenter", (e) => {
    tooltipGlobal.innerHTML = `
      <div class="tooltip-cuerpo">
        <img src="${urlPortada}" alt="Portada" class="tooltip-portada" onerror="this.onerror=null;this.src='https://via.placeholder.com/100x150/1e1e2f/f39c12?text=Sin+Portada';" />
        <div class="tooltip-info">
          <div class="tooltip-titulo">📖 ${libro.titulo || entradaPersonal?.titulo || "Sin título"}</div>
          <div class="tooltip-autor"><em>de ${libro.autor || entradaPersonal?.autor || "Autor desconocido"}</em></div>
          <hr class="tooltip-divisor">
          <div class="tooltip-detalle">📄 <strong>${paginasNum}</strong> páginas</div>
          <div class="tooltip-detalle">📅 Leído: <strong>${fechaTexto}</strong></div>
          ${
            esReto
              ? '<div class="tooltip-badge">📜 Reto del Gremio</div>'
              : '<div class="tooltip-badge badge-libre">📚 Lectura Libre</div>'
          }
        </div>
      </div>
    `;

    tooltipGlobal.style.display = "block";
    posicionarTooltip(e);
  });

  lomo.addEventListener("mousemove", (e) => {
    posicionarTooltip(e);
  });

  lomo.addEventListener("mouseleave", () => {
    tooltipGlobal.style.display = "none";
  });

  return lomo;
}

function posicionarTooltip(e) {
  const offset = 15;
  let left = e.clientX + offset;
  let top = e.clientY - tooltipGlobal.offsetHeight / 2;

  if (left + tooltipGlobal.offsetWidth > window.innerWidth - 10) {
    left = e.clientX - tooltipGlobal.offsetWidth - offset;
  }

  if (top < 10) {
    top = 10;
  } else if (top + tooltipGlobal.offsetHeight > window.innerHeight - 10) {
    top = window.innerHeight - tooltipGlobal.offsetHeight - 10;
  }

  tooltipGlobal.style.left = `${left}px`;
  tooltipGlobal.style.top = `${top}px`;
}

// Control del Modal Rápido en la Biblioteca
const modal = document.getElementById("modal-libro");
const btnAbrirModal = document.getElementById("btn-abrir-modal");
const btnCerrarModal = document.getElementById("btn-cerrar-modal");
const formLibro = document.getElementById("form-libro");

if (btnAbrirModal && modal) {
  btnAbrirModal.addEventListener("click", () => modal.classList.remove("oculto"));
}

if (btnCerrarModal && modal) {
  btnCerrarModal.addEventListener("click", () => modal.classList.add("oculto"));
}

if (formLibro) {
  formLibro.addEventListener("submit", async (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo")?.value.trim() || "";
    const autor = document.getElementById("autor")?.value.trim() || "Desconocido";
    const paginas = Number(document.getElementById("paginas")?.value) || 0;
    const color = document.getElementById("color")?.value || "#8b263e";
    const generoInput = document.getElementById("genero")?.value || "Fantasía";

    if (!titulo) return;

    try {
      const libroId = crearSlugLibro(titulo);

      const datosLibroParaAtlas = {
        id: libroId,
        titulo,
        autor,
        paginas,
        genero: generoInput,
        generos: [generoInput],
        portadaUrl: "https://via.placeholder.com/100x150/1e1e2f/f39c12?text=Sin+Portada",
        fechaTerminado: new Date().toISOString(),
        colorLomo: color,
        tipoOrigen: "LECTURA_LIBRE"
      };

      const resultado = await registrarLecturaLibre(currentUser.uid, datosLibroParaAtlas);
      if (!resultado?.exito) {
        throw resultado?.error || new Error("No se pudo registrar la lectura libre.");
      }

      await asegurarHiloTaberna(currentUser.uid, datosLibroParaAtlas, "misiones");

      const notaRepetido = resultado.yaRegistrado
        ? "\nℹ️ Esta obra ya figuraba en tu registro de lecturas (no se duplicaron páginas/libros)."
        : "";

      alert(
        `🎉 ¡Lectura libre registrada con éxito!\n\n🏆 +${resultado.prestigio || 0} Prestigio de Temporada\n🔖 +${resultado.marcapaginas || 0} Marcapáginas${notaRepetido}\n📚 El lomo luce en tu Estantería, el Atlas ha sido iluminado y ¡se ha abierto su debate en la Taberna!`
      );

      if (modal) modal.classList.add("oculto");
      formLibro.reset();
      await cargarBiblioteca();
    } catch (error) {
      console.error("Error al guardar la lectura libre:", error);
      alert("❌ Ocurrió un error al registrar el libro y sus recompensas.");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  inicializarBuscadorGremio();

  document.getElementById("btn-abrir-buscador")?.addEventListener("click", () => {
    abrirBuscadorGremio();
  });
});