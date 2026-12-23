import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  arrayUnion,
  query,
  where,
  addDoc,
  serverTimestamp,
  writeBatch
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

import { app } from "./firebase-config.js";
import { registrarLibroEnBibliotecaYAtlas } from "./gestorLibros.js";
import { generarEnfrentamientoFinal } from "./maestroCalabozo.js";
import { mostrarModalEncuentro } from "./modalCombate.js";
import { asegurarHiloTaberna } from "./taberna.js";
import { obtenerLimiteAcompanantesPorNivel } from "./data/index.js";
import {
  aplicarRecompensasFinalizacionLibro,
  normalizarClaveItem
} from "./motorRecompensas.js";
import { avanzarEpisodioConReto } from "./temporadas.js";

const auth = getAuth(app);
const db = getFirestore(app);

let usuarioSesionId = null;
let ejecucionEnProceso = false; // 🛡️ Banderola anti-doble clic

const DEFAULT_COVER_URL = "https://via.placeholder.com/150x220?text=Sin+Portada";
const WORKER_IA_URL = "https://resumidor.darthamat.workers.dev";

function parsearFecha(valorFecha) {
  if (!valorFecha) return null;
  if (typeof valorFecha?.toDate === "function") {
    const d = valorFecha.toDate();
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const d = new Date(valorFecha);
  return Number.isNaN(d.getTime()) ? null : d;
}

async function preguntarReemplazoMochilaReto({ candidato, mochilaActual, huecosOcupados, capacidad }) {
  const nombreCandidato = candidato?.nombre || candidato?.titulo || "Nuevo Objeto";
  if (!Array.isArray(mochilaActual) || mochilaActual.length === 0) {
    return { aceptarNuevo: false };
  }

  const listado = mochilaActual
    .map((item, idx) => {
      const nombre = item?.nombre || item?.titulo || "Objeto";
      const marcaEquipo = item?.equipado ? " [EQUIPADO - se desequipará]" : "";
      return `${idx + 1}. ${nombre}${marcaEquipo}`;
    })
    .join("\n");

  const respuesta = prompt(
    `Tu mochila está llena (${huecosOcupados}/${capacidad} huecos).\n` +
      `Has ganado "${nombreCandidato}".\n\n` +
      `Escribe el número del objeto que quieres TIRAR para hacerle hueco (si está equipado, se desequipará), o pulsa Cancelar para dejarlo ir:\n\n` +
      `${listado}`
  );

  if (!respuesta) return { aceptarNuevo: false };

  const indice = parseInt(respuesta.trim(), 10) - 1;
  if (Number.isNaN(indice) || indice < 0 || indice >= mochilaActual.length) {
    alert("Selección no válida. El nuevo objeto no se ha guardado.");
    return { aceptarNuevo: false };
  }

  const elegido = mochilaActual[indice];
  const nombreElegido = elegido?.nombre || elegido?.titulo || "Objeto";
  const avisoEquipo = elegido?.equipado ? " (se desequipará y perderá)" : "";
  const confirmar = confirm(
    `¿Seguro que quieres tirar "${nombreElegido}"${avisoEquipo} para recoger "${nombreCandidato}"?`
  );

  if (!confirmar) return { aceptarNuevo: false };

  return { aceptarNuevo: true, indiceADescartar: indice };
}

async function preguntarReemplazoSeguidorReto({ candidato, acompanantesActivos, limite }) {
  const nombreCandidato = candidato?.nombre || candidato?.titulo || "Nuevo Compañero";
  const opcionesTexto = acompanantesActivos
    .map((s, i) => `${i + 1}. ${s?.nombre || s?.titulo || "Compañero"}`)
    .join("\n");

  const respuesta = prompt(
    `Tu grupo de acompañantes está completo (límite actual: ${limite}).\n` +
      `Ha aparecido "${nombreCandidato}".\n\n` +
      `Escribe el número del compañero al que deseas despedir para hacerle hueco, o pulsa Cancelar para rechazar a "${nombreCandidato}":\n\n` +
      `${opcionesTexto}`
  );

  if (!respuesta) return { aceptarNuevo: false };

  const indice = parseInt(respuesta.trim(), 10) - 1;
  if (Number.isNaN(indice) || indice < 0 || indice >= acompanantesActivos.length) {
    alert("Selección no válida. El nuevo compañero no se ha unido al grupo.");
    return { aceptarNuevo: false };
  }

  const elegido = acompanantesActivos[indice];
  return {
    aceptarNuevo: true,
    idAcompananteADespedir: elegido?.id || normalizarClaveItem(elegido)
  };
}

function construirTextoRecompensasMotor(resultadoMotor) {
  let msgBotin = "";
  if (resultadoMotor.infoObjeto) {
    const nombreObj = resultadoMotor.infoObjeto.objeto?.nombre || resultadoMotor.infoObjeto.objeto?.titulo || "Objeto Mágico";
    if (resultadoMotor.infoObjeto.estado === "anadido") {
      msgBotin += `\n🎁 Objeto en la Mochila: **${nombreObj}**`;
    } else if (resultadoMotor.infoObjeto.estado === "reemplazado") {
      const tirado = resultadoMotor.infoObjeto.objetoDescartado?.nombre || resultadoMotor.infoObjeto.objetoDescartado?.titulo || "Objeto anterior";
      msgBotin += `\n🔄 Objeto en la Mochila: **${nombreObj}** (descartaste "${tirado}")`;
    } else if (resultadoMotor.infoObjeto.estado === "descartado_cupo") {
      msgBotin += `\n🎒 Mochila llena: dejaste pasar **${nombreObj}**.`;
    } else if (resultadoMotor.infoObjeto.estado === "mochila_llena") {
      msgBotin += `\n⚠️ Mochila llena (${resultadoMotor.infoObjeto.huecosOcupados}/${resultadoMotor.infoObjeto.capacidad}): no cupo **${nombreObj}**.`;
    } else if (resultadoMotor.infoObjeto.estado === "duplicado") {
      msgBotin += `\n🎒 Ya poseías **${nombreObj}** en tu mochila.`;
    }
  }

  if (resultadoMotor.infoSeguidor) {
    const nombreSeg = resultadoMotor.infoSeguidor.seguidor?.nombre || "Compañero";
    if (resultadoMotor.infoSeguidor.estado === "anadido") {
      msgBotin += `\n🤝 Nuevo Aliado: **${nombreSeg}**`;
    } else if (resultadoMotor.infoSeguidor.estado === "reemplazado") {
      msgBotin += `\n🔄 Nuevo Aliado (por relevo): **${nombreSeg}**`;
    } else if (resultadoMotor.infoSeguidor.estado === "prestigio_insuficiente") {
      msgBotin += `\n🔒 **${nombreSeg}** requiere más prestigio para unirse.`;
    } else if (resultadoMotor.infoSeguidor.estado === "descartado_cupo") {
      msgBotin += `\n🛡️ **${nombreSeg}** no se unió por cupo completo.`;
    }
  }

  let msgHuellas = "";
  if (resultadoMotor.huellas && Array.isArray(resultadoMotor.huellas.recompensas)) {
    resultadoMotor.huellas.recompensas.forEach((r) => {
      if (r.tipo === "rasgos") {
        msgHuellas += `\n✨ Rasgo Impregnado: ${r.item.nombre}`;
      } else {
        msgHuellas += `\n👁️ Cicatriz Marcada: ${r.item.nombre}`;
      }
    });
  }

  const notaRepetido = resultadoMotor.yaRecompensadoEsteLibro
    ? "\nℹ️ Esta obra ya había sido recompensada anteriormente en tu historial."
    : "";

  return `${msgBotin}${msgHuellas}${notaRepetido}`;
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  if (usuarioSesionId === user.uid) return;
  usuarioSesionId = user.uid;

  await cargarYRenderizarRetos();
  await cargarMisionesSecundariasGlobales();
});

function formatearIdAMesYAno(idDocumento, fechaCreacion) {
  const patron = /^reto(\d{2})_(\d{2})$/i;
  const coincidencia = String(idDocumento || "").match(patron);

  const meses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  if (coincidencia) {
    const ano = `20${coincidencia[1]}`;
    const mesIndex = parseInt(coincidencia[2], 10) - 1;
    if (mesIndex >= 0 && mesIndex < 12) {
      return `${meses[mesIndex]} ${ano}`;
    }
  }

  const fechaObj = parsearFecha(fechaCreacion);
  if (fechaObj) {
    return `${meses[fechaObj.getMonth()]} ${fechaObj.getFullYear()}`;
  }

  return "Reto del Gremio";
}

function generarIdUnicoLibro(tituloBase, idRetoOriginal) {
  const textoLimpio = (tituloBase || "reto_gremio")
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_");

  const sufijo = idRetoOriginal && idRetoOriginal !== "actual" ? idRetoOriginal : "mes_actual";
  return `${textoLimpio}_${sufijo}`;
}

function obtenerResumenFallback(tituloLibro) {
  if (!tituloLibro) return "El portal permanece velado; aún no hay crónicas sobre este tomo.";
  const tituloNormalizado = tituloLibro.toLowerCase().trim();

  const resumenes = {
    "una novela de ajedrez": "Un portal se abre hacia una Viena de principios del siglo XX donde el tablero oculta batallas de ingenio y obsesión. Los exploradores deberán adentrarse en sus salones, resistir las sombras de la mente y reclamar el dominio de la partida para el Gremio.",
    "don quijote": "Las llanuras de La Mancha aguardan tras el umbral: un reino donde la caballería y la locura miden fuerzas. Cruzad sus caminos, enfrentad los molinos y gigantes que amenazan la cordura del viaje y conquistad su leyenda para el Gremio.",
    "el hobbit": "Se alza el portal hacia tierras salvajes y montañas ancestrales custodiadas por bestias codiciosas. Recorred la senda, expulsad las amenazas de la oscuridad y traed de vuelta la conquista de la obra para el Gremio.",
    "1984": "El umbral conduce a una metrópolis opresiva vigilada por ojos implacables. Infiltraos en sus calles, desafiad las amenazas que aplastan la libertad y conquistad su memoria para el Gremio."
  };

  for (const [clave, resumen] of Object.entries(resumenes)) {
    if (tituloNormalizado.includes(clave)) return resumen;
  }

  return `Un nuevo portal se abre hacia "${tituloLibro}". Adentraos en sus páginas, expulsad las amenazas que acechan en su interior y conquistad este mundo para el Gremio.`;
}

async function obtenerResumenDungeonMaster(reto) {
  const titulo = reto?.libro || reto?.titulo || "";
  if (!titulo) return "El portal permanece velado en los archivos del Gremio.";
  if (reto?.resumenDM) return reto.resumenDM;
  if (reto?.resumenObra) return reto.resumenObra;

  const claveCache = `gremio_dm_resumen_${reto?.id || titulo.toLowerCase().trim()}`;
  try {
    const cached = sessionStorage.getItem(claveCache);
    if (cached) return cached;
  } catch (_) {}

  const fallback = obtenerResumenFallback(titulo);
  if (!WORKER_IA_URL || WORKER_IA_URL.includes("TU-WORKER")) {
    return fallback;
  }

  const prompt = [
    "Actúa como el Dungeon Master del Gremio de Exploradores (un gremio literario de fantasía).",
    "Redacta una breve introducción del reto de lectura en 1 o 2 párrafos (máximo 110 palabras) en español.",
    "Presenta el libro como un PORTAL hacia su mundo: anima a los aventureros a explorarlo, expulsar las amenazas que lo acechan y conquistarlo para el Gremio.",
    "REGLA ESTRICTA: CERO SPOILERS. No reveles finales, giros argumentales ni desenlaces.",
    `Libro: "${titulo}"`,
    `Autor: "${reto?.autor || "Desconocido"}"`,
    `Reino/Género: "${reto?.genero || "No especificado"}"`
  ].join("\n");

  try {
    const resp = await fetch(WORKER_IA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt,
        tituloLibro: titulo,
        autorLibro: reto?.autor || "Desconocido",
        generoLibro: reto?.genero || "No especificado"
      })
    });

    if (!resp.ok) return fallback;

    const data = await resp.json();
    const texto = (
      data?.resumen ||
      data?.respuesta ||
      data?.text ||
      data?.response ||
      data?.resultado ||
      ""
    ).trim();
    if (!texto) return fallback;

    try {
      sessionStorage.setItem(claveCache, texto);
    } catch (_) {}

    if (reto?.id) {
      try {
        await updateDoc(doc(db, "retos", reto.id), { resumenDM: texto });
        reto.resumenDM = texto;
      } catch (errWrite) {
        console.warn("[retos.js] No se pudo guardar resumenDM en Firestore:", errWrite);
      }
    }

    return texto;
  } catch (err) {
    console.warn("[retos.js] Fallo al invocar al Dungeon Master IA, usando crónica de respaldo:", err);
    return fallback;
  }
}

async function obtenerBiografiaAutor(nombreAutor) {
  if (!nombreAutor || nombreAutor === "Desconocido") return "No hay registro en la gran biblioteca sobre este autor.";
  try {
    const respuesta = await fetch(`https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(nombreAutor)}`);
    if (!respuesta.ok) return `Información sobre ${nombreAutor} no encontrada en los archivos de la biblioteca.`;
    const datos = await respuesta.json();
    return datos.extract || `Biografía de ${nombreAutor} no disponible.`;
  } catch (err) {
    return `No se pudo consultar el oráculo para obtener la biografía de ${nombreAutor}.`;
  }
}

async function cargarYRenderizarRetos() {
  try {
    const userRef = doc(db, "aventureros", usuarioSesionId);
    const userSnap = await getDoc(userRef);
    const usuarioData = userSnap.exists() ? userSnap.data() : {};

    const retosAceptados = (usuarioData.retosAceptados || []).map((id) => String(id).trim());
    const retosCompletados = (usuarioData.retosCompletados || []).map((id) => String(id).trim());

    const snapshot = await getDocs(collection(db, "retos"));
    const todosLosRetos = [];

    snapshot.forEach((docSnap) => {
      todosLosRetos.push({
        id: String(docSnap.id).trim(),
        ...docSnap.data()
      });
    });

    const contenedorActual = document.getElementById("contenedor-reto-actual");

    if (todosLosRetos.length === 0) {
      if (contenedorActual) {
        contenedorActual.innerHTML = `<p class="sin-datos">No hay misiones activas registradas en el Cónclave.</p>`;
      }
      return;
    }

    const retoActual =
      todosLosRetos.find((r) => r.esActual === true) ||
      [...todosLosRetos].sort((a, b) => b.id.localeCompare(a.id))[0];

    const retosHistoricos = todosLosRetos
      .filter((r) => {
        if (r.id === retoActual.id) return false;
        if (
          retoActual.titulo &&
          r.titulo &&
          retoActual.titulo.toLowerCase() === r.titulo.toLowerCase() &&
          r.id.startsWith("reto")
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.id.localeCompare(a.id));

    const elProponente = document.getElementById("proponente-reto");
    const proponenteNombre = retoActual.proponente || "un misterioso aventurero del Cónclave";

    if (elProponente) {
      elProponente.textContent = proponenteNombre;
    }

    const esAceptadoActual = retosAceptados.includes(retoActual.id);
    const esCompletadoActual = retosCompletados.includes(retoActual.id);

    const claveCacheActual = `gremio_dm_resumen_${retoActual.id || (retoActual.libro || retoActual.titulo || "").toLowerCase().trim()}`;
    let resumenInicial = retoActual.resumenDM || retoActual.resumenObra || "";
    if (!resumenInicial) {
      try {
        resumenInicial = sessionStorage.getItem(claveCacheActual) || "";
      } catch (_) {}
    }
    const resumenFinal = resumenInicial || obtenerResumenFallback(retoActual.libro || retoActual.titulo);

    const autor = retoActual.autor || "Desconocido";
    const genero = retoActual.genero || "No especificado";
    const paginas = retoActual.paginas || "N/A";
    const fechaPublicacion = retoActual.fechaPublicacion || "Desconocida";
    const recompensaPuntos = Number(paginas) || 0;
    const portadaImagen = retoActual.portadaUrl || retoActual.portada || DEFAULT_COVER_URL;

    const mensajeProponente =
      retoActual.mensajeProponente ||
      retoActual.mensaje ||
      retoActual.proclama ||
      `Por orden del Archimago Aurelius Vane, yo, la gran Lectora Lady Elena Astralis, en nombre de ${proponenteNombre}, convoco a todos los miembros a explorar esta obra.`;

    const objetivoAdmin =
      retoActual.objetivoAdmin ||
      `Completar la lectura íntegra del tomo antes de que termine el ciclo mensual y compartir vuestras reflexiones en la Taberna de la Tinta.`;

    if (contenedorActual) {
      contenedorActual.innerHTML = `
        <div class="proclama-tematica-box">
          <div class="proclama-header">📜 Propuesto por ${proponenteNombre}</div>
          <p class="proclama-texto">«${mensajeProponente}»</p>
        </div>

        <div class="card-reto-actual">
          <div class="portada-frame">
            <img src="${portadaImagen}"
                 alt="${retoActual.titulo || "Misión del Mes"}"
                 onerror="this.onerror=null; this.src='${DEFAULT_COVER_URL}';">
            ${esCompletadoActual ? `<div class="sello-cera-css">COMPLETADO</div>` : ""}
          </div>
          <div class="info-reto-actual">
            <h2>${retoActual.titulo || "Misión del Mes"}</h2>

            <div class="bloque-resumen">
              <strong>📖 Resumen de la Obra:</strong>
              <p>${resumenFinal}</p>
            </div>

            <div class="ficha-tecnica">
              <div class="ficha-item">
                <span>✍️ Cronista:</span>
                <div class="ficha-item-autor">
                  <strong class="autor-hover" id="autor-link">${autor}</strong>
                  <div class="tooltip-autor" id="tooltip-autor">
                    <div class="tooltip-header">🔮 Biografía del Autor</div>
                    <div class="tooltip-body" id="tooltip-body">Cargando biografía...</div>
                  </div>
                </div>
              </div>
              <div class="ficha-item"><span>🏷️ Reino:</span> <strong>${genero}</strong></div>
              <div class="ficha-item"><span>📄 Páginas:</span> <strong>${paginas} pág.</strong></div>
              <div class="ficha-item"><span>📅 Publicación:</span> <strong>${fechaPublicacion}</strong></div>
            </div>

            <div class="bloque-objetivo-admin">
              <strong>🛡️ Mandato del Archimago:</strong>
              <p>${objetivoAdmin}</p>
            </div>

            <div class="meta-info">
              <span>📖 Tomo Asignado: <strong>${retoActual.libro || retoActual.titulo}</strong></span>
              <span>🏆 Recompensa Estimada: <strong>~${Math.round(recompensaPuntos * 0.65)} XP / Prestigio</strong></span>
            </div>

            <div class="acciones-reto">
              ${
                esCompletadoActual
                  ? `
                <div class="bloque-completado">
                  <div class="sello-completado">📜 MISIÓN CUMPLIDA</div>
                  <a href="taberna.html?retoId=${retoActual.id}" class="btn-magico btn-taberna">
                    🍻 Comentar en la Taberna
                  </a>
                </div>
              `
                  : `
                <button id="btn-aceptar" class="btn-magico ${esAceptadoActual ? "aceptado" : ""}" ${esAceptadoActual ? "disabled" : ""}>
                  ${esAceptadoActual ? "⚔️ Misión Aceptada" : "🗡️ Aceptar Misión"}
                </button>
                <button id="btn-terminar" class="btn-magico exito">
                  ✨ Marcar Misión Completada
                </button>
              `
              }
            </div>
          </div>
        </div>
      `;

      const autorLink = document.getElementById("autor-link");
      const tooltipBody = document.getElementById("tooltip-body");
      let biografiaCargada = false;

      if (autorLink && tooltipBody) {
        autorLink.addEventListener("mouseenter", async () => {
          if (!biografiaCargada && autor !== "Desconocido") {
            tooltipBody.textContent = await obtenerBiografiaAutor(autor);
            biografiaCargada = true;
          }
        });
      }

      if (!esCompletadoActual) {
        const btnAceptar = document.getElementById("btn-aceptar");
        const btnTerminar = document.getElementById("btn-terminar");

        if (btnAceptar && !esAceptadoActual) {
          btnAceptar.onclick = () => aceptarReto(retoActual.id);
        }
        if (btnTerminar) {
          btnTerminar.onclick = (e) => terminarReto(retoActual.id, recompensaPuntos, e.currentTarget);
        }
      }
    }

    if (!retoActual.resumenDM) {
      obtenerResumenDungeonMaster(retoActual).then((resumenIA) => {
        const elResumen = contenedorActual?.querySelector(".bloque-resumen p");
        if (elResumen && resumenIA) {
          elResumen.textContent = resumenIA;
        }
      });
    }

    const contenedorPasados = document.getElementById("contenedor-retos-pasados");
    if (contenedorPasados) {
      contenedorPasados.innerHTML = "";
      if (retosHistoricos.length === 0) {
        contenedorPasados.innerHTML = `<p class="sin-datos">No hay expediciones pasadas en el archivo del Cónclave.</p>`;
      } else {
        retosHistoricos.forEach((reto) => {
          const fueCompletado = retosCompletados.includes(reto.id);
          const puntosHistorico = Number(reto.paginas) || 0;
          const tituloFecha = formatearIdAMesYAno(reto.id, reto.fechaCreacion);

          const item = document.createElement("div");
          item.className = "card-reto-pasado";
          item.innerHTML = `
            <div class="portada-miniatura">
              <img src="${reto.portadaUrl || reto.portada || DEFAULT_COVER_URL}"
                   alt="${reto.titulo || "Reto Antiguo"}"
                   onerror="this.onerror=null; this.src='${DEFAULT_COVER_URL}';">
              ${fueCompletado ? `<div class="sello-completado mini">COMPLETADO</div>` : ""}
            </div>
            <div class="info-reto-pasado">
              <div class="fecha-reto-header">📅 Expedición de ${tituloFecha}</div>
              <h3>${reto.titulo || "Reto Antiguo"}</h3>
              <span class="proponente-pasado">Autor: <strong>${reto.autor || "Desconocido"}</strong></span>
              <span class="proponente-pasado">Páginas: <strong>${puntosHistorico} pág.</strong></span>

              <div class="acciones-reto-pasado">
                ${
                  fueCompletado
                    ? `
                  <a href="taberna.html?retoId=${reto.id}" class="btn-magico btn-taberna mini">
                    🍻 Comentar en la Taberna
                  </a>
                `
                    : `
                  <button class="btn-magico exito btn-completar-pasado" data-id="${reto.id}" data-puntos="${puntosHistorico}">
                    ✨ Completar (+${puntosHistorico} pág.)
                  </button>
                `
                }
              </div>
            </div>
          `;
          contenedorPasados.appendChild(item);
        });

        contenedorPasados.querySelectorAll(".btn-completar-pasado").forEach((btn) => {
          btn.onclick = async (e) => {
            const boton = e.currentTarget;
            const idReto = boton.getAttribute("data-id");
            const puntos = Number(boton.getAttribute("data-puntos")) || 0;
            await terminarReto(idReto, puntos, boton);
          };
        });
      }
    }
  } catch (error) {
    console.error("Error al cargar las misiones del Gremio:", error);
  }
}

// async function cargarMisionesSecundariasGlobales() {
//   const contenedor = document.getElementById("contenedor-retos-secundarios");
//   if (!contenedor) return;

//   contenedor.innerHTML = "";

//   try {
//     const q = query(collection(db, "misionesSecundarias"), where("activa", "==", true));
//     const snapshot = await getDocs(q);

//     if (snapshot.empty) {
//       contenedor.innerHTML = `<p class="sin-datos">No hay misiones secundarias activas en el tablero de anuncios.</p>`;
//       return;
//     }

//     snapshot.forEach((docSnap) => {
//       const mision = docSnap.data();
//       const idMision = docSnap.id;

//       const usuariosAceptaron = mision.usuariosAceptaron || [];
//       const usuariosCompletaron = mision.usuariosCompletaron || [];

//       const aceptadaPorMi = usuariosAceptaron.includes(usuarioSesionId);
//       const completadaPorMi = usuariosCompletaron.includes(usuarioSesionId);

//       const card = document.createElement("div");
//       card.className = "card-reto-pasado reto-secundario";
//       card.innerHTML = `
//         <div class="portada-miniatura">
//           <img src="${mision.portadaUrl || DEFAULT_COVER_URL}"
//                alt="${mision.titulo || "Misión Secundaria"}"
//                onerror="this.onerror=null; this.src='${DEFAULT_COVER_URL}';">
//           ${completadaPorMi ? `<div class="sello-completado mini">COMPLETADO</div>` : ""}
//         </div>
//         <div class="info-reto-pasado">
//           <span class="badge-tipo">Misión Secundaria</span>
//           <h3>${mision.titulo || "Misión Secundaria"}</h3>
//           <span class="proponente-pasado">Autor: <strong>${mision.autor || "Desconocido"}</strong></span>
//           <span class="proponente-pasado">Género: <strong>${mision.genero || "Fantasía"}</strong></span>
//           <span class="proponente-pasado">Páginas: <strong>${mision.paginas || 0} pág.</strong></span>
//           <span class="proponente-pasado"><small>Creada por: ${mision.creadorNombre || "Un Aventurero"}</small></span>

//           <div class="acciones-reto-pasado" style="margin-top: 10px;">
//             ${
//               completadaPorMi
//                 ? `
//               <span class="sello-completado mini">✨ Lectura Finalizada</span>
//             `
//                 : `
//               ${
//                 !aceptadaPorMi
//                   ? `
//                 <button class="btn-magico btn-aceptar-secundaria" data-id="${idMision}">
//                   🗡️ Unirme a la Misión
//                 </button>
//               `
//                   : `
//                 <button class="btn-magico exito btn-completar-secundaria" data-id="${idMision}">
//                   ✨ Marcar como Leído
//                 </button>
//               `
//               }
//             `
//             }
//           </div>
//         </div>
//       `;

//       contenedor.appendChild(card);
//     });

//     contenedor.querySelectorAll(".btn-aceptar-secundaria").forEach((btn) => {
//       btn.onclick = (e) => aceptarMisionSecundaria(e.currentTarget.getAttribute("data-id"));
//     });

//     contenedor.querySelectorAll(".btn-completar-secundaria").forEach((btn) => {
//       btn.onclick = (e) => completarMisionSecundaria(e.currentTarget.getAttribute("data-id"), e.currentTarget);
//     });
//   } catch (err) {
//     console.error("Error al cargar misiones secundarias globales:", err);
//   }
// }

function extraerFechaMision(mision = {}) {
  const candidatos = [
    mision.fechaCreacion,
    mision.creadaEn,
    mision.fecha,
    mision.createdAt
  ];

  for (const raw of candidatos) {
    const parsed = parsearFecha(raw);
    if (parsed) return parsed;
  }
  return null;
}

function obtenerClaveMes(fecha) {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  return `${anio}-${mes}`;
}

function formatearEtiquetaMes(claveMes) {
  if (claveMes === "sin-fecha") return "Sin fecha registrada";
  const [anioStr, mesStr] = claveMes.split("-");
  const anio = Number(anioStr);
  const mesIdx = Number(mesStr) - 1;
  const meses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];
  if (!Number.isFinite(anio) || mesIdx < 0 || mesIdx > 11) return claveMes;
  return `${meses[mesIdx]} ${anio}`;
}

function crearTarjetaMisionSecundaria(idMision, mision, usuarioUid) {
  const usuariosAceptaron = mision.usuariosAceptaron || [];
  const usuariosCompletaron = mision.usuariosCompletaron || [];

  const aceptadaPorMi = usuariosAceptaron.includes(usuarioUid);
  const completadaPorMi = usuariosCompletaron.includes(usuarioUid);

  const card = document.createElement("div");
  card.className = "card-reto-pasado reto-secundario";
  card.innerHTML = `
    <div class="portada-miniatura">
      <img src="${mision.portadaUrl || DEFAULT_COVER_URL}"
           alt="${mision.titulo || "Mision Secundaria"}"
           onerror="this.onerror=null; this.src='${DEFAULT_COVER_URL}';">
      ${completadaPorMi ? `<div class="sello-completado mini">COMPLETADO</div>` : ""}
    </div>
    <div class="info-reto-pasado">
      <span class="badge-tipo">Mision Secundaria</span>
      <h3>${mision.titulo || "Mision Secundaria"}</h3>
      <span class="proponente-pasado">Autor: <strong>${mision.autor || "Desconocido"}</strong></span>
      <span class="proponente-pasado">Genero: <strong>${mision.genero || "Fantasia"}</strong></span>
      <span class="proponente-pasado">Paginas: <strong>${mision.paginas || 0} pag.</strong></span>
      <span class="proponente-pasado"><small>Creada por: ${mision.creadorNombre || "Un Aventurero"}</small></span>

      <div class="acciones-reto-pasado" style="margin-top: 10px;">
        ${
          completadaPorMi
            ? `<span class="sello-completado mini">Lectura Finalizada</span>`
            : !aceptadaPorMi
              ? `<button class="btn-magico btn-aceptar-secundaria" data-id="${idMision}">Unirme a la Mision</button>`
              : `<button class="btn-magico exito btn-completar-secundaria" data-id="${idMision}">Marcar como Leido</button>`
        }
      </div>
    </div>
  `;
  return card;
}

async function cargarMisionesSecundariasGlobales() {
  const contenedor = document.getElementById("contenedor-retos-secundarios");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  try {
    const q = query(collection(db, "misionesSecundarias"), where("activa", "==", true));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      contenedor.innerHTML = `<p class="sin-datos">No hay misiones secundarias activas en el tablero de anuncios.</p>`;
      return;
    }

    const ahora = new Date();
    const claveMesActual = obtenerClaveMes(ahora);

    const misionesMesActual = [];
    const gruposPasados = new Map();

    const docsOrdenados = [];
    snapshot.forEach((docSnap) => {
      const mision = docSnap.data();
      const fecha = extraerFechaMision(mision);
      docsOrdenados.push({
        id: docSnap.id,
        data: mision,
        fecha,
        claveMes: fecha ? obtenerClaveMes(fecha) : "sin-fecha"
      });
    });

    docsOrdenados.sort((a, b) => {
      const tA = a.fecha ? a.fecha.getTime() : 0;
      const tB = b.fecha ? b.fecha.getTime() : 0;
      return tB - tA;
    });

    for (const item of docsOrdenados) {
      if (item.claveMes === claveMesActual) {
        misionesMesActual.push(item);
      } else {
        if (!gruposPasados.has(item.claveMes)) {
          gruposPasados.set(item.claveMes, []);
        }
        gruposPasados.get(item.claveMes).push(item);
      }
    }

    // 1. Bloque principal: solo el mes en curso a la vista
    const seccionActual = document.createElement("div");
    seccionActual.className = "misiones-secundarias-actual";
    seccionActual.innerHTML = `
      <h3 class="subtitulo-seccion-retos">Mes en curso (${formatearEtiquetaMes(claveMesActual)}) · ${misionesMesActual.length}</h3>
      <div class="grid-misiones-actual" id="grid-secundarias-actual"></div>
    `;

    const gridActual = seccionActual.querySelector("#grid-secundarias-actual");
    if (misionesMesActual.length === 0) {
      gridActual.innerHTML = `<p class="sin-datos">No hay misiones secundarias publicadas este mes.</p>`;
    } else {
      for (const item of misionesMesActual) {
        gridActual.appendChild(crearTarjetaMisionSecundaria(item.id, item.data, usuarioSesionId));
      }
    }
    contenedor.appendChild(seccionActual);

    // 2. Archivo de meses anteriores: colapsado y filtrable por mes
    const clavesPasadas = Array.from(gruposPasados.keys()).sort((a, b) => {
      if (a === "sin-fecha") return 1;
      if (b === "sin-fecha") return -1;
      return b.localeCompare(a);
    });

    if (clavesPasadas.length > 0) {
      const totalPasadas = clavesPasadas.reduce(
        (acc, clave) => acc + gruposPasados.get(clave).length,
        0
      );

      const detallesArchivo = document.createElement("details");
      detallesArchivo.className = "archivo-secundarias-pasadas";
      detallesArchivo.style.marginTop = "18px";

      const opcionesMes = clavesPasadas
        .map((clave) => {
          const cantidad = gruposPasados.get(clave).length;
          return `<option value="${clave}">${formatearEtiquetaMes(clave)} (${cantidad})</option>`;
        })
        .join("");

      detallesArchivo.innerHTML = `
        <summary style="cursor:pointer; font-weight:600;">
          Misiones de meses anteriores (${totalPasadas})
        </summary>
        <div class="barra-filtro-mes" style="margin:12px 0; display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <label for="filtro-mes-secundarias">Filtrar por mes:</label>
          <select id="filtro-mes-secundarias">
            <option value="todos">Todos los meses anteriores</option>
            ${opcionesMes}
          </select>
        </div>
        <div class="grid-misiones-pasadas" id="grid-secundarias-pasadas"></div>
      `;

      const selectMes = detallesArchivo.querySelector("#filtro-mes-secundarias");
      const gridPasadas = detallesArchivo.querySelector("#grid-secundarias-pasadas");

      const pintarPasadas = (filtro) => {
        gridPasadas.innerHTML = "";
        const clavesAmostrar = filtro === "todos" ? clavesPasadas : [filtro];

        for (const clave of clavesAmostrar) {
          const lista = gruposPasados.get(clave) || [];
          if (lista.length === 0) continue;

          const cabecera = document.createElement("h4");
          cabecera.className = "cabecera-mes-pasado";
          cabecera.textContent = `${formatearEtiquetaMes(clave)} (${lista.length})`;
          gridPasadas.appendChild(cabecera);

          for (const item of lista) {
            gridPasadas.appendChild(crearTarjetaMisionSecundaria(item.id, item.data, usuarioSesionId));
          }
        }

        enlazarAccionesSecundarias(gridPasadas);
      };

      selectMes.addEventListener("change", (e) => pintarPasadas(e.target.value));
      pintarPasadas("todos");
      contenedor.appendChild(detallesArchivo);
    }

    enlazarAccionesSecundarias(gridActual);
  } catch (err) {
    console.error("Error al cargar misiones secundarias globales:", err);
  }
}

function enlazarAccionesSecundarias(scope) {
  if (!scope) return;

  scope.querySelectorAll(".btn-aceptar-secundaria").forEach((btn) => {
    if (btn.dataset.bound === "true") return;
    btn.dataset.bound = "true";
    btn.onclick = (e) => aceptarMisionSecundaria(e.currentTarget.getAttribute("data-id"));
  });

  scope.querySelectorAll(".btn-completar-secundaria").forEach((btn) => {
    if (btn.dataset.bound === "true") return;
    btn.dataset.bound = "true";
    btn.onclick = (e) =>
      completarMisionSecundaria(e.currentTarget.getAttribute("data-id"), e.currentTarget);
  });
}

async function aceptarMisionSecundaria(misionId) {
  try {
    const misionRef = doc(db, "misionesSecundarias", misionId);
    await updateDoc(misionRef, {
      usuariosAceptaron: arrayUnion(usuarioSesionId)
    });
    await cargarMisionesSecundariasGlobales();
  } catch (error) {
    console.error("Error al unirse a la misión secundaria:", error);
  }
}

async function completarMisionSecundaria(misionId, elementoBoton) {
  if (ejecucionEnProceso) return;
  ejecucionEnProceso = true;

  if (elementoBoton) {
    elementoBoton.disabled = true;
    elementoBoton.dataset.textoOriginal = elementoBoton.textContent;
    elementoBoton.textContent = "⌛ Invocando al Maestro del Calabozo...";
  }

  try {
    const misionRef = doc(db, "misionesSecundarias", misionId);
    const misionSnap = await getDoc(misionRef);

    if (!misionSnap.exists()) return;

    const data = misionSnap.data();
    const yaCompletadaPorMi = (data.usuariosCompletaron || []).includes(usuarioSesionId);
    if (yaCompletadaPorMi) {
      await cargarMisionesSecundariasGlobales();
      return;
    }

    const esCreador = data.creadorId === usuarioSesionId;
    const paginas = Number(data.paginas) || 0;
    const genero = data.genero || "Fantasía";
    const tituloLibro = data.titulo || "Misión Secundaria";
    const autorLibro = data.autor || "Desconocido";

    const encuentro = await generarEnfrentamientoFinal(tituloLibro, autorLibro, genero);
    await mostrarModalEncuentro(encuentro);

    const userRef = doc(db, "aventureros", usuarioSesionId);
    const userSnap = await getDoc(userRef);
    const nivelActual = userSnap.exists() ? Number(userSnap.data()?.nivel) || 1 : 1;

    const idUnicoLibro = generarIdUnicoLibro(data.titulo, misionId);

    const resultadoMotor = await aplicarRecompensasFinalizacionLibro({
      userId: usuarioSesionId,
      libroId: idUnicoLibro,
      titulo: tituloLibro,
      autor: autorLibro,
      paginas,
      genero,
      generos: data.generos,
      esReto: false,
      encuentro,
      onMochilaLlenaObjeto: preguntarReemplazoMochilaReto,
      onCupoLlenoSeguidor: ({ candidato, acompanantesActivos, limite }) =>
        preguntarReemplazoSeguidorReto({
          candidato,
          acompanantesActivos,
          limite: limite ?? obtenerLimiteAcompanantesPorNivel(nivelActual)
        })
    });

    const datosLibro = {
      id: idUnicoLibro,
      titulo: data.titulo,
      autor: autorLibro,
      genero,
      paginas,
      portadaUrl: data.portadaUrl || DEFAULT_COVER_URL,
      fechaTerminado: new Date().toISOString()
    };

    await registrarLibroEnBibliotecaYAtlas(usuarioSesionId, datosLibro, {
      otorgarRecompensasObjeto: false,
      sumarContadoresLectura: false
    });

    const detallesExtra = construirTextoRecompensasMotor(resultadoMotor);

    await updateDoc(misionRef, {
      ...(esCreador ? { activa: false } : {}),
      usuariosCompletaron: arrayUnion(usuarioSesionId)
    });

    alert(
      `🎉 ¡Misión Secundaria Superada!\n\n✨ +${resultadoMotor.xpFinal} XP\n🏆 +${resultadoMotor.prestigioFinal} Prestigio\n🔖 +${resultadoMotor.marcapaginasFinal} Marcapáginas${detallesExtra}`
    );

    await asegurarHiloTaberna(usuarioSesionId, datosLibro, "misiones");
    await cargarMisionesSecundariasGlobales();
  } catch (error) {
    console.error("Error al completar la misión secundaria:", error);
    alert("Ocurrió un error al registrar la misión.");
  } finally {
    ejecucionEnProceso = false;
    if (elementoBoton) {
      elementoBoton.disabled = false;
      elementoBoton.textContent = elementoBoton.dataset.textoOriginal || "✨ Marcar como Leído";
    }
  }
}

async function aceptarReto(retoId) {
  try {
    const userRef = doc(db, "aventureros", usuarioSesionId);
    await updateDoc(userRef, { retosAceptados: arrayUnion(retoId) });
    await cargarYRenderizarRetos();
  } catch (error) {
    console.error("Error al aceptar la misión:", error);
  }
}

async function terminarReto(retoId, puntos, elementoBoton = null) {
  if (ejecucionEnProceso) return;
  ejecucionEnProceso = true;

  if (elementoBoton) {
    elementoBoton.disabled = true;
    elementoBoton.dataset.textoOriginal = elementoBoton.textContent;
    elementoBoton.textContent = "⌛ Reclamando recompensas...";
  }

  try {
    const idDocumentoReto = retoId;
    const retoRef = doc(db, "retos", idDocumentoReto);
    const retoSnap = await getDoc(retoRef);

    let datosReto = {
      id: idDocumentoReto,
      titulo: "Misión del Gremio",
      autor: "Desconocido",
      portadaUrl: DEFAULT_COVER_URL,
      paginas: Number(puntos) || 0,
      genero: "Fantasía"
    };

    if (retoSnap.exists()) {
      const data = retoSnap.data();
      datosReto = {
        id: idDocumentoReto,
        titulo: data.titulo || data.libro || "Misión del Gremio",
        autor: data.autor || "Desconocido",
        portadaUrl: data.portadaUrl || data.portada || DEFAULT_COVER_URL,
        paginas: Number(data.paginas) || Number(puntos) || 0,
        genero: data.genero || "Fantasía",
        generos: data.generos || null
      };
    }

    const libroIdGenerado = generarIdUnicoLibro(datosReto.titulo, idDocumentoReto);
    const paginas = datosReto.paginas;
    const genero = datosReto.genero;

    const encuentro = await generarEnfrentamientoFinal(datosReto.titulo, datosReto.autor, genero);
    await mostrarModalEncuentro(encuentro);

    const userRef = doc(db, "aventureros", usuarioSesionId);
    const userSnap = await getDoc(userRef);
    const nivelActual = userSnap.exists() ? Number(userSnap.data()?.nivel) || 1 : 1;

    const resultadoMotor = await aplicarRecompensasFinalizacionLibro({
      userId: usuarioSesionId,
      libroId: libroIdGenerado,
      titulo: datosReto.titulo,
      autor: datosReto.autor,
      paginas,
      genero,
      generos: datosReto.generos,
      esReto: true,
      encuentro,
      onMochilaLlenaObjeto: preguntarReemplazoMochilaReto,
      onCupoLlenoSeguidor: ({ candidato, acompanantesActivos, limite }) =>
        preguntarReemplazoSeguidorReto({
          candidato,
          acompanantesActivos,
          limite: limite ?? obtenerLimiteAcompanantesPorNivel(nivelActual)
        })
    });

    const datosLibroParaAtlas = {
      id: libroIdGenerado,
      titulo: datosReto.titulo,
      autor: datosReto.autor,
      genero,
      paginas,
      portadaUrl: datosReto.portadaUrl,
      fechaTerminado: new Date().toISOString()
    };

    await registrarLibroEnBibliotecaYAtlas(usuarioSesionId, datosLibroParaAtlas, {
      otorgarRecompensasObjeto: false,
      sumarContadoresLectura: false
    });

    await updateDoc(userRef, {
      retosCompletados: arrayUnion(idDocumentoReto)
    });

    const detallesExtra = construirTextoRecompensasMotor(resultadoMotor);

    alert(
      `🎉 ¡Misión Cumplida y Desafío Superado!\n\n✨ +${resultadoMotor.xpFinal} XP\n🏆 +${resultadoMotor.prestigioFinal} Prestigio\n🔖 +${resultadoMotor.marcapaginasFinal} Marcapáginas${detallesExtra}`
    );

    await asegurarHiloTaberna(usuarioSesionId, { ...datosReto, id: libroIdGenerado }, "retos");
    await cargarYRenderizarRetos();
  } catch (error) {
    console.error("Error al marcar la misión como completada:", error);
    alert("Ocurrió un error al completar la misión. Inténtalo de nuevo.");
  } finally {
    ejecucionEnProceso = false;
    if (elementoBoton) {
      elementoBoton.disabled = false;
      elementoBoton.textContent = elementoBoton.dataset.textoOriginal || "✨ Marcar Misión Completada";
    }
  }
}

export async function publicarRetoMensual(db, retoData, { marcarComoActual = true } = {}) {
  const retosCol = collection(db, "retos");

  if (marcarComoActual) {
    const snapActuales = await getDocs(retosCol);
    const batch = writeBatch(db);
    snapActuales.forEach((d) => {
      if (d.data()?.esActual) {
        batch.update(doc(db, "retos", d.id), { esActual: false });
      }
    });
    await batch.commit();
  }

  const nuevoDoc = await addDoc(retosCol, {
    ...retoData,
    esActual: Boolean(marcarComoActual),
    creadoEn: serverTimestamp()
  });

  let estadoEpisodio = null;
  if (marcarComoActual) {
    const tituloObra = String(retoData.libro || retoData.titulo || "").trim();
    estadoEpisodio = await avanzarEpisodioConReto(db, {
      tituloEpisodio: tituloObra,
      introduccion: retoData.introduccionEpisodio || ""
    });
  }

  return { id: nuevoDoc.id, estadoEpisodio };
}