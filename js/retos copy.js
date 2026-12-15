// js/retos.js
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  arrayUnion,
  increment,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";
import { completarRetoGremio, registrarLibroEnBibliotecaYAtlas } from "./gestorLibros.js";
import { procesarRecompensaLectura } from "./sistemaGamificacion.js";
import { generarEnfrentamientoFinal } from "./maestroCalabozo.js";
import { mostrarModalEncuentro } from "./modalCombate.js";
import { asegurarHiloTaberna } from "./taberna.js";

const auth = getAuth(app);
const db = getFirestore(app);

const PORTADA_DEFAULT = "https://via.placeholder.com/150x220?text=Sin+Portada";

let usuarioSesionId = null;
let ejecucionEnProceso = false;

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

  if (fechaCreacion) {
    const fecha = new Date(fechaCreacion);
    if (!Number.isNaN(fecha.getTime())) {
      return `${meses[fecha.getMonth()]} ${fecha.getFullYear()}`;
    }
  }

  return "Reto del Gremio";
}

function generarIdUnicoLibro(tituloBase, sufijoContexto) {
  const textoLimpio = (tituloBase || "obra_gremio")
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_");

  const sufijo = sufijoContexto && sufijoContexto !== "actual" ? sufijoContexto : "gremio";
  return `${textoLimpio}_${sufijo}`;
}

function obtenerResumenGemini(tituloLibro) {
  if (!tituloLibro) return "Resumen no disponible en los pergaminos de la biblioteca.";
  const tituloNormalizado = tituloLibro.toLowerCase().trim();

  const resumenes = {
    "una novela de ajedrez": "Novela de ficción histórica escrita por Stefan Zweig. Ambientada en la Viena de principios del siglo XX, narra la historia de un joven prodigio del ajedrez.",
    "don quijote": "Obra cumbre de la literatura española. Sigue las aventuras de Alonso Quijano, un hidalgo que decide convertirse en caballero andante.",
    "el hobbit": "Novela fantástica de J.R.R. Tolkien sobre Bilbo Bolsón y un viaje extraordinario para recuperar un tesoro.",
    "1984": "Distopía política de George Orwell sobre una sociedad dominada por el Gran Hermano."
  };

  for (const [clave, resumen] of Object.entries(resumenes)) {
    if (tituloNormalizado.includes(clave)) return resumen;
  }

  return `Una notable obra titulada "${tituloLibro}" seleccionada por el Gremio para ser leída y analizada.`;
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

// ------------------------------------------------------------------
// 1. CARGA DE RETOS PRINCIPALES DEL GREMIO
// ------------------------------------------------------------------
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
    if (elProponente) elProponente.textContent = proponenteNombre;

    const esAceptadoActual = retosAceptados.includes(retoActual.id);
    const esCompletadoActual = retosCompletados.includes(retoActual.id);

    const resumenFinal = retoActual.resumenObra || obtenerResumenGemini(retoActual.libro || retoActual.titulo);
    const autor = retoActual.autor || "Desconocido";
    const genero = retoActual.genero || "No especificado";
    const paginas = Number(retoActual.paginas) || 0;
    const fechaPublicacion = retoActual.fechaPublicacion || "Desconocida";
    const portadaImagen = retoActual.portadaUrl || retoActual.portada || PORTADA_DEFAULT;

    const mensajeProponente =
      retoActual.mensajeProponente ||
      retoActual.mensaje ||
      retoActual.proclama ||
      `Por orden del Archimago Aurelius Vane, yo, la gran Lectora Lady Elena Astralis, en nombre de ${proponenteNombre}, convoco a todos los miembros a explorar esta obra.`;

    const objetivoAdmin =
      retoActual.objetivoAdmin ||
      "Completar la lectura íntegra del tomo antes de que termine el ciclo mensual y compartir vuestras reflexiones en la Taberna de la Tinta.";

    if (contenedorActual) {
      contenedorActual.innerHTML = `
        <div class="proclama-tematica-box">
          <div class="proclama-header">📜 Propuesto por ${proponenteNombre}</div>
          <p class="proclama-texto">«${mensajeProponente}»</p>
        </div>

        <div class="card-reto-actual">
          <div class="portada-frame">
            <img src="${portadaImagen}"
                 alt="${retoActual.titulo || "Reto"}"
                 onerror="this.onerror=null; this.src='${PORTADA_DEFAULT}';">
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
              <div class="ficha-item"><span>📄 Páginas:</span> <strong>${paginas || "N/A"} pág.</strong></div>
              <div class="ficha-item"><span>📅 Publicación:</span> <strong>${fechaPublicacion}</strong></div>
            </div>

            <div class="bloque-objetivo-admin">
              <strong>🛡️ Mandato del Archimago:</strong>
              <p>${objetivoAdmin}</p>
            </div>

            <div class="meta-info">
              <span>📖 Tomo Asignado: <strong>${retoActual.libro || retoActual.titulo}</strong></span>
              <span>🏆 Recompensa Estimada: <strong>~${Math.round(paginas * 1.5)} XP / Prestigio</strong></span>
            </div>

            <div class="acciones-reto">
              ${
                esCompletadoActual
                  ? `
                <div class="bloque-completado">
                  <div class="sello-completado">📜 MISIÓN CUMPLIDA</div>
                  <a href="taberna.html?seccion=retos&retoId=${encodeURIComponent(retoActual.id)}" class="btn-magico btn-taberna">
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
          btnTerminar.onclick = (e) => terminarReto(retoActual.id, paginas, e.currentTarget);
        }
      }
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
              <img src="${reto.portadaUrl || reto.portada || PORTADA_DEFAULT}"
                   alt="${reto.titulo || "Reto"}"
                   onerror="this.onerror=null; this.src='${PORTADA_DEFAULT}';">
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
                  <a href="taberna.html?seccion=retos&retoId=${encodeURIComponent(reto.id)}" class="btn-magico btn-taberna mini">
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

// ------------------------------------------------------------------
// 2. MISIONES SECUNDARIAS GLOBALES
// ------------------------------------------------------------------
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

    snapshot.forEach((docSnap) => {
      const mision = docSnap.data();
      const idMision = docSnap.id;

      const usuariosAceptaron = mision.usuariosAceptaron || [];
      const usuariosCompletaron = mision.usuariosCompletaron || [];

      const aceptadaPorMi = usuariosAceptaron.includes(usuarioSesionId);
      const completadaPorMi = usuariosCompletaron.includes(usuarioSesionId);

      const card = document.createElement("div");
      card.className = "card-reto-pasado reto-secundario";
      card.innerHTML = `
        <div class="portada-miniatura">
          <img src="${mision.portadaUrl || PORTADA_DEFAULT}"
               alt="${mision.titulo || "Misión"}"
               onerror="this.onerror=null; this.src='${PORTADA_DEFAULT}';">
          ${completadaPorMi ? `<div class="sello-completado mini">COMPLETADO</div>` : ""}
        </div>
        <div class="info-reto-pasado">
          <span class="badge-tipo">Misión Secundaria</span>
          <h3>${mision.titulo || "Misión Secundaria"}</h3>
          <span class="proponente-pasado">Autor: <strong>${mision.autor || "Desconocido"}</strong></span>
          <span class="proponente-pasado">Género: <strong>${mision.genero || "Fantasía"}</strong></span>
          <span class="proponente-pasado">Páginas: <strong>${mision.paginas || 0} pág.</strong></span>
          <span class="proponente-pasado"><small>Creada por: ${mision.creadorNombre || mision.proponente || "Un Aventurero"}</small></span>

          <div class="acciones-reto-pasado" style="margin-top: 10px;">
            ${
              completadaPorMi
                ? `<span class="sello-completado mini">✨ Lectura Finalizada</span>`
                : !aceptadaPorMi
                  ? `
                <button class="btn-magico btn-aceptar-secundaria" data-id="${idMision}">
                  🗡️ Unirme a la Misión
                </button>
              `
                  : `
                <button class="btn-magico exito btn-completar-secundaria" data-id="${idMision}">
                  ✨ Marcar como Leído
                </button>
              `
            }
          </div>
        </div>
      `;

      contenedor.appendChild(card);
    });

    contenedor.querySelectorAll(".btn-aceptar-secundaria").forEach((btn) => {
      btn.onclick = (e) => aceptarMisionSecundaria(e.currentTarget.getAttribute("data-id"));
    });

    contenedor.querySelectorAll(".btn-completar-secundaria").forEach((btn) => {
      btn.onclick = (e) => completarMisionSecundaria(e.currentTarget.getAttribute("data-id"), e.currentTarget);
    });
  } catch (err) {
    console.error("Error al cargar misiones secundarias globales:", err);
  }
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
    const yaCompletada = (data.usuariosCompletaron || []).includes(usuarioSesionId);
    if (yaCompletada) return;

    const paginas = Number(data.paginas) || 0;
    const genero = data.genero || "Fantasía";
    const tituloLibro = data.titulo || data.libro || "Misión Secundaria";
    const autorLibro = data.autor || "Desconocido";

    const encuentro = await generarEnfrentamientoFinal(tituloLibro, autorLibro, genero);
    await mostrarModalEncuentro(encuentro);

    const userRef = doc(db, "aventureros", usuarioSesionId);
    const userSnap = await getDoc(userRef);
    const userData = userSnap.exists() ? userSnap.data() : {};

    const mochilaActual = [...(userData.mochila || userData.objetosMagicos || [])];
    const seguidoresActuales = [...(userData.seguidores || [])];

    let nombreObjetoGanado = null;
    if (encuentro.recompensaObjeto) {
      mochilaActual.push(encuentro.recompensaObjeto);
      nombreObjetoGanado = encuentro.recompensaObjeto.nombre || "Objeto Mágico";
    }

    let nombreSeguidorGanado = null;
    if (encuentro.seguidorDesbloqueado) {
      const yaExiste = seguidoresActuales.some((s) => s.nombre === encuentro.seguidorDesbloqueado.nombre);
      if (!yaExiste) {
        seguidoresActuales.push(encuentro.seguidorDesbloqueado);
        nombreSeguidorGanado = encuentro.seguidorDesbloqueado.nombre;
      }
    }

    const gananciaPrestigio = paginas + Math.floor(Math.random() * (paginas + 1));
    const gananciaMarcapaginas = Math.floor(Math.random() * (paginas || 1)) + 1;

    await updateDoc(userRef, {
      prestigio: increment(gananciaPrestigio),
      marcapaginas: increment(gananciaMarcapaginas),
      paginasLeidas: increment(paginas),
      librosCompletados: increment(1),
      mochila: mochilaActual,
      seguidores: seguidoresActuales
    });

    const resRecompensa = await procesarRecompensaLectura(usuarioSesionId, genero, paginas);

    const idUnicoLibro = data.libroId || generarIdUnicoLibro(tituloLibro, `sec_${misionId}`);
    const datosLibro = {
      id: idUnicoLibro,
      titulo: tituloLibro,
      autor: autorLibro,
      genero,
      paginas,
      portadaUrl: data.portadaUrl || PORTADA_DEFAULT,
      fechaTerminado: new Date().toISOString()
    };

    await registrarLibroEnBibliotecaYAtlas(usuarioSesionId, datosLibro);

    await updateDoc(misionRef, {
      usuariosAceptaron: arrayUnion(usuarioSesionId),
      usuariosCompletaron: arrayUnion(usuarioSesionId)
    });

    let msgHuellas = "";
    if (resRecompensa?.recompensas) {
      resRecompensa.recompensas.forEach((r) => {
        if (r.tipo === "rasgos") msgHuellas += `\n✨ Rasgo Impregnado: ${r.item.nombre}`;
        else msgHuellas += `\n👁️ Cicatriz Marcada: ${r.item.nombre}`;
      });
    }

    let msgBotin = "";
    if (nombreObjetoGanado) msgBotin += `\n🎁 Objeto en la Mochila: **${nombreObjetoGanado}**`;
    if (nombreSeguidorGanado) msgBotin += `\n🤝 Nuevo Aliado: **${nombreSeguidorGanado}**`;

    alert(
      `🎉 ¡Misión Secundaria Superada!\n\n🏆 +${gananciaPrestigio} Prestigio\n🔖 +${gananciaMarcapaginas} Marcapáginas${msgBotin}${msgHuellas}`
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

// ------------------------------------------------------------------
// 3. MÉTODOS DE SOPORTE DE RETOS DEL GREMIO
// ------------------------------------------------------------------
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
    const userRef = doc(db, "aventureros", usuarioSesionId);
    const userSnap = await getDoc(userRef);
    const usuarioData = userSnap.exists() ? userSnap.data() : {};
    const yaCompletado = (usuarioData.retosCompletados || []).map((id) => String(id).trim()).includes(String(retoId).trim());
    if (yaCompletado) return;

    const retoRef = doc(db, "retos", retoId);
    const retoSnap = await getDoc(retoRef);

    let datosReto = {
      id: retoId,
      titulo: "Misión del Gremio",
      autor: "Desconocido",
      portadaUrl: PORTADA_DEFAULT,
      paginas: Number(puntos) || 0,
      genero: "Fantasía"
    };

    if (retoSnap.exists()) {
      const data = retoSnap.data();
      datosReto = {
        id: retoId,
        titulo: data.titulo || data.libro || "Misión del Gremio",
        autor: data.autor || "Desconocido",
        portadaUrl: data.portadaUrl || data.portada || PORTADA_DEFAULT,
        paginas: Number(data.paginas) || Number(puntos) || 0,
        genero: data.genero || "Fantasía"
      };
    }

    const paginas = datosReto.paginas;
    const genero = datosReto.genero;
    const gananciaXP = paginas + Math.floor(Math.random() * (paginas + 1));

    // 1. Marcar reto como completado y sumar XP en el usuario
    await updateDoc(userRef, {
      retosCompletados: arrayUnion(retoId),
      xp: increment(gananciaXP)
    });

    // 2. Tirada estocástica de Rasgo / Cicatriz
    const resRecompensa = await procesarRecompensaLectura(usuarioSesionId, genero, paginas);

    // 3. Registrar en biblioteca/misLibros/estantería/atlas + enfrentamiento + prestigio/marcapáginas/contadores
    const resultadoGremio = await completarRetoGremio(usuarioSesionId, {
      ...datosReto,
      id: generarIdUnicoLibro(datosReto.titulo, retoId)
    });

    let msgHuellas = "";
    if (resRecompensa?.recompensas) {
      resRecompensa.recompensas.forEach((r) => {
        if (r.tipo === "rasgos") msgHuellas += `\n✨ Rasgo Obtenido: ${r.item.nombre}`;
        else msgHuellas += `\n👁️ Cicatriz Obtenida: ${r.item.nombre}`;
      });
    }

    const prestigioTxt = resultadoGremio?.prestigioGanado ? `\n🏆 +${resultadoGremio.prestigioGanado} Prestigio` : "";
    const marcapaginasTxt = resultadoGremio?.marcapaginasGanados ? `\n🔖 +${resultadoGremio.marcapaginasGanados} Marcapáginas` : "";

    alert(`🎉 ¡Misión Cumplida y Desafío Superado!\n\n✨ +${gananciaXP} XP${prestigioTxt}${marcapaginasTxt}${msgHuellas}`);

    await asegurarHiloTaberna(usuarioSesionId, { ...datosReto, id: retoId }, "retos");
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