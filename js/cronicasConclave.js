// js/cronicasConclave.js
import {
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  where,
  getDocs,
  orderBy,
  limit
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const WORKER_CRONICAS_URL = "https://resumidor.darthamat.workers.dev";

/**
 * Calcula los días transcurridos entre dos fechas (mínimo 1 día).
 */
export function calcularDiasTranscurridos(fechaInicio, fechaFin = new Date()) {
  if (!fechaInicio) return null;
  const inicio =
    typeof fechaInicio?.toDate === "function"
      ? fechaInicio.toDate()
      : new Date(fechaInicio);
  const fin =
    typeof fechaFin?.toDate === "function" ? fechaFin.toDate() : new Date(fechaFin);

  if (Number.isNaN(inicio.getTime()) || Number.isNaN(fin.getTime())) return null;
  const diffMs = Math.max(0, fin.getTime() - inicio.getTime());
  return Math.max(1, Math.round(diffMs / 86400000));
}

function construirIdCronicaLectura(temporadaId, userId, libroId) {
  const limpiar = (s) =>
    String(s || "x")
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9_-]+/g, "_");
  return `${limpiar(temporadaId)}_${limpiar(userId)}_${limpiar(libroId)}`;
}

function textoFallbackLectura({
  nombreAventurero,
  tituloLibro,
  autorLibro,
  diasTranscurridos,
  nombreObjeto,
  nombreSeguidor,
  eventoExtra
}) {
  const tramoTiempo = diasTranscurridos
    ? ` tras ${diasTranscurridos} ${diasTranscurridos === 1 ? "jornada" : "jornadas"} de travesía`
    : "";
  const partes = [
    `${nombreAventurero} regresó del portal de «${tituloLibro}»${autorLibro ? ` (${autorLibro})` : ""}${tramoTiempo}, dejando su sello en los anales del Cónclave.`
  ];
  if (nombreObjeto) {
    partes.push(`En su botín brillaba un hallazgo singular: ${nombreObjeto}.`);
  }
  if (nombreSeguidor) {
    partes.push(`No volvió en solitario: ${nombreSeguidor} juró acompañar sus próximos pasos.`);
  }
  if (eventoExtra) {
    partes.push(eventoExtra);
  }
  return partes.join(" ");
}

function textoFallbackCierre({
  nombreTemporada,
  campeonNombre,
  estadisticas = {},
  titulosDestacados = []
}) {
  const libros = Number(estadisticas.totalLibros) || 0;
  const paginas = Number(estadisticas.totalPaginas) || 0;
  const objetos = Number(estadisticas.totalObjetos) || 0;
  const seguidores = Number(estadisticas.totalSeguidores) || 0;

  const cierreCampeon = campeonNombre
    ? `Al apagarse el último candil de ${nombreTemporada}, el nombre de ${campeonNombre} quedó grabado con laureles eternos como Campeón del Cónclave.`
    : `Concluyó ${nombreTemporada} sin un único vencedor que reclamara el laurel mayor.`;

  const resumenObras =
    titulosDestacados.length > 0
      ? ` Entre los portales conquistados resonaron ${titulosDestacados.slice(0, 6).join(", ")}.`
      : "";

  return `${cierreCampeon} En este ciclo los aventureros completaron ${libros} lecturas y recorrieron ${paginas} páginas, rescatando ${objetos} artefactos mágicos y forjando lazos con ${seguidores} acompañantes.${resumenObras}`;
}

async function consultarWorkerCronica(prompt, payloadExtra = {}) {
  try {
    const resp = await fetch(WORKER_CRONICAS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, ...payloadExtra })
    });
    if (!resp.ok) return "";
    const data = await resp.json();
    return String(
      data?.resumen || data?.respuesta || data?.text || data?.response || data?.resultado || ""
    ).trim();
  } catch (_) {
    return "";
  }
}

/**
 * Registra una crónica individual de lectura/recompensa (idempotente).
 */
export async function registrarCronicaLectura(
  db,
  {
    temporadaId,
    userId,
    nombreAventurero = "Aventurero",
    libroId,
    tituloLibro = "Obra del Gremio",
    autorLibro = "",
    paginas = 0,
    diasTranscurridos = null,
    infoObjeto = null,
    infoSeguidor = null,
    eventoExtra = "",
    usarIA = true
  }
) {
  if (!temporadaId || !userId || !libroId) return null;

  const docId = construirIdCronicaLectura(temporadaId, userId, libroId);
  const ref = doc(db, "cronicasConclave", docId);
  const existente = await getDoc(ref);
  if (existente.exists()) return { id: docId, ...existente.data(), yaExistia: true };

  const nombreObjeto =
    infoObjeto?.estado === "anadido"
      ? infoObjeto.objeto?.nombre || infoObjeto.objeto?.titulo || ""
      : "";
  const nombreSeguidor =
    infoSeguidor?.estado === "anadido" || infoSeguidor?.estado === "reemplazado"
      ? infoSeguidor.seguidor?.nombre || infoSeguidor.seguidor?.titulo || ""
      : "";

  const fallback = textoFallbackLectura({
    nombreAventurero,
    tituloLibro,
    autorLibro,
    diasTranscurridos,
    nombreObjeto,
    nombreSeguidor,
    eventoExtra
  });

  let cronicaTexto = fallback;
  if (usarIA) {
    const prompt = [
      "Actúa como el Archimaestro cronista del Gremio de Exploradores.",
      "Redacta UNA sola entrada breve (2 a 3 frases, máximo 60 palabras) en español, tono épico medieval pero conciso.",
      "NO inventes datos ni spoilers del libro.",
      `Aventurero: ${nombreAventurero}`,
      `Libro explorado: "${tituloLibro}"${autorLibro ? ` de ${autorLibro}` : ""}`,
      diasTranscurridos ? `Tiempo empleado: ${diasTranscurridos} días` : "Tiempo empleado: no especificado",
      nombreObjeto ? `Objeto mágico obtenido: ${nombreObjeto}` : "Objeto mágico: ninguno",
      nombreSeguidor ? `Nuevo seguidor: ${nombreSeguidor}` : "Nuevo seguidor: ninguno",
      eventoExtra ? `Evento adicional: ${eventoExtra}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    const textoIA = await consultarWorkerCronica(prompt, { tipo: "cronica_lectura", tituloLibro });
    if (textoIA) cronicaTexto = textoIA;
  }

  const registro = {
    temporadaId,
    tipo: "lectura",
    userId,
    nombreAventurero,
    libroId,
    tituloLibro,
    autorLibro,
    paginas: Number(paginas) || 0,
    diasTranscurridos: diasTranscurridos ?? null,
    objetoObtenido: nombreObjeto || null,
    seguidorObtenido: nombreSeguidor || null,
    eventoExtra: eventoExtra || null,
    cronicaTexto,
    fecha: new Date().toISOString()
  };

  await setDoc(ref, registro);
  return { id: docId, ...registro, yaExistia: false };
}

/**
 * Registra un evento del mundo en Crónicas del Cónclave (por ejemplo Engendro de Luna).
 */
export async function registrarCronicaEvento(
  db,
  { temporadaId, eventoId, titulo, cronicaTexto, userId = null, nombreAventurero = null }
) {
  if (!temporadaId || !eventoId || !cronicaTexto) return null;
  const docId = `evento_${temporadaId}_${eventoId}`;
  const ref = doc(db, "cronicasConclave", docId);
  const existente = await getDoc(ref);
  if (existente.exists()) return { id: docId, ...existente.data(), yaExistia: true };

  const registro = {
    temporadaId,
    tipo: "evento",
    userId,
    nombreAventurero,
    tituloEvento: titulo || "Suceso en el Gremio",
    cronicaTexto,
    fecha: new Date().toISOString()
  };

  await setDoc(ref, registro);
  return { id: docId, ...registro, yaExistia: false };
}

/**
 * Genera y guarda la crónica épica de cierre de temporada en temporadasCerradas/{temporadaId}.
 */
export async function generarYGuardarCronicaCierre(
  db,
  { temporadaId, nombreTemporada, campeonNombre = "", ganadoresIds = [] }
) {
  const q = query(
    collection(db, "cronicasConclave"),
    where("temporadaId", "==", temporadaId)
  );
  const snap = await getDocs(q);

  let totalLibros = 0;
  let totalPaginas = 0;
  let totalObjetos = 0;
  let totalSeguidores = 0;
  const titulosSet = new Set();
  const hitosResumen = [];

  snap.forEach((d) => {
    const c = d.data();
    if (c.tipo === "lectura") {
      totalLibros++;
      totalPaginas += Number(c.paginas) || 0;
      if (c.objetoObtenido) totalObjetos++;
      if (c.seguidorObtenido) totalSeguidores++;
      if (c.tituloLibro) titulosSet.add(c.tituloLibro);
      hitosResumen.push(
        `${c.nombreAventurero} completó "${c.tituloLibro}"${
          c.diasTranscurridos ? ` (${c.diasTranscurridos}d)` : ""
        }${c.objetoObtenido ? ` [${c.objetoObtenido}]` : ""}${
          c.seguidorObtenido ? ` [+${c.seguidorObtenido}]` : ""
        }`
      );
    } else if (c.tipo === "evento" && c.tituloEvento) {
      hitosResumen.push(`Evento: ${c.tituloEvento}`);
    }
  });

  const estadisticasTemporada = {
    totalLibros,
    totalPaginas,
    totalObjetos,
    totalSeguidores
  };
  const titulosDestacados = Array.from(titulosSet);

  const fallback = textoFallbackCierre({
    nombreTemporada,
    campeonNombre,
    estadisticas: estadisticasTemporada,
    titulosDestacados
  });

  const prompt = [
    "Actúa como el Archimaestro del Gremio de Exploradores cerrando el libro anual.",
    "Escribe una crónica épica y coherente de cierre de temporada (2 párrafos cortos, máximo 160 palabras) en español.",
    "Usa únicamente los datos reales proporcionados; no inventes libros ni ganadores.",
    `Temporada: ${nombreTemporada}`,
    `Campeón: ${campeonNombre || "Sin vencedor único"}`,
    `Totales: ${totalLibros} libros, ${totalPaginas} páginas, ${totalObjetos} objetos mágicos, ${totalSeguidores} seguidores.`,
    `Hitos destacados:\n${hitosResumen.slice(0, 20).join("\n") || "Sin hitos registrados."}`
  ].join("\n");

  const cronicaGeneral =
    (await consultarWorkerCronica(prompt, { tipo: "cronica_cierre", temporadaId })) || fallback;

  const cierreData = {
    temporadaId,
    nombreTemporada,
    campeonNombre: campeonNombre || null,
    ganadoresIds,
    estadisticasTemporada,
    cronicaGeneral,
    fechaCronica: new Date().toISOString()
  };

  await setDoc(doc(db, "temporadasCerradas", temporadaId), cierreData, { merge: true });
  return cierreData;
}

/**
 * Renderiza la sección "Crónicas del Cónclave" dentro de gremio.html.
 */
export async function renderizarCronicasConclave(
  db,
  contenedorId = "contenedor-cronicas-conclave",
  { temporadaId = null, maxEntradas = 40 } = {}
) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  contenedor.innerHTML = `<p style="color:#a393b5; font-style:italic;">Desenrollando los pergaminos del Archimaestro...</p>`;

  try {
    let cierreHtml = "";
    if (temporadaId) {
      const cierreSnap = await getDoc(doc(db, "temporadasCerradas", temporadaId));
      if (cierreSnap.exists() && cierreSnap.data()?.cronicaGeneral) {
        const c = cierreSnap.data();
        cierreHtml = `
          <div class="cronica-cierre-card" style="background:rgba(40,28,18,0.92); border:1px solid #d69e2e; border-left:4px solid #f6e05e; border-radius:8px; padding:16px; margin-bottom:18px;">
            <small style="color:#d69e2e; text-transform:uppercase; letter-spacing:0.06em;">📜 Resumen de Cierre · ${c.nombreTemporada || temporadaId}</small>
            ${c.campeonNombre ? `<h3 style="margin:6px 0; color:#f6e05e; font-family:'Cinzel',serif;">👑 Campeón: ${c.campeonNombre}</h3>` : ""}
            <p style="margin:8px 0 0 0; color:#edf2f7; line-height:1.55;">${c.cronicaGeneral}</p>
          </div>
        `;
      }
    }

    const q = temporadaId
      ? query(
          collection(db, "cronicasConclave"),
          where("temporadaId", "==", temporadaId),
          orderBy("fecha", "desc"),
          limit(maxEntradas)
        )
      : query(
          collection(db, "cronicasConclave"),
          orderBy("fecha", "desc"),
          limit(maxEntradas)
        );

    const snap = await getDocs(q);
    if (snap.empty) {
      contenedor.innerHTML = `${cierreHtml}<p style="color:#a393b5; font-style:italic;">Aún no hay crónicas registradas para este ciclo.</p>`;
      return;
    }

    const itemsHtml = [];
    snap.forEach((docSnap) => {
      const c = docSnap.data();
      const fechaStr = c.fecha ? new Date(c.fecha).toLocaleDateString("es-ES") : "";
      const icono = c.tipo === "evento" ? "⚡" : "📖";
      const subtitulo =
        c.tipo === "evento"
          ? c.tituloEvento || "Evento del Gremio"
          : `${c.nombreAventurero || "Aventurero"} · «${c.tituloLibro || "Obra"}»${
              c.diasTranscurridos ? ` · ${c.diasTranscurridos} d.` : ""
            }`;

      const badges = [
        c.objetoObtenido ? `<span style="color:#f6e05e;">🎁 ${c.objetoObtenido}</span>` : "",
        c.seguidorObtenido ? `<span style="color:#63b3ed;">🤝 ${c.seguidorObtenido}</span>` : ""
      ]
        .filter(Boolean)
        .join(" · ");

      itemsHtml.push(`
        <article class="cronica-item" style="background:rgba(24,18,16,0.85); border:1px solid rgba(214,158,46,0.35); border-radius:6px; padding:12px 14px; margin-bottom:10px;">
          <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:6px; font-size:0.85rem; color:#d69e2e;">
            <strong>${icono} ${subtitulo}</strong>
            <span style="color:#a393b5;">${fechaStr}</span>
          </div>
          <p style="margin:0; color:#edf2f7; font-size:0.92rem; line-height:1.45;">${c.cronicaTexto || ""}</p>
          ${badges ? `<div style="margin-top:6px; font-size:0.8rem;">${badges}</div>` : ""}
        </article>
      `);
    });

    contenedor.innerHTML = `${cierreHtml}${itemsHtml.join("")}`;
  } catch (err) {
    console.error("Error al cargar Crónicas del Cónclave:", err);
    contenedor.innerHTML = `<p style="color:#ff6b6b;">No se pudieron consultar los pergaminos del Cónclave.</p>`;
  }
}