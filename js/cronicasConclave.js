// js/cronicasConclave.js
import {
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  where,
  getDocs,
  limit
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const WORKER_CRONICAS_URL = "https://resumidor.darthamat.workers.dev";

export function calcularDiasTranscurridos(fechaInicio, fechaFin = new Date()) {
  if (!fechaInicio) return null;
  const inicio =
    typeof fechaInicio?.toDate === "function" ? fechaInicio.toDate() : new Date(fechaInicio);
  const fin =
    typeof fechaFin?.toDate === "function" ? fechaFin.toDate() : new Date(fechaFin);

  if (Number.isNaN(inicio.getTime()) || Number.isNaN(fin.getTime())) return null;
  const diffMs = Math.max(0, fin.getTime() - inicio.getTime());
  return Math.max(1, Math.round(diffMs / 86400000));
}

function normalizarSlug(texto = "x") {
  return String(texto)
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9_-]+/g, "_");
}

function normalizarRareza(rareza = "") {
  return String(rareza)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function esObjetoDignoDeCronica(objeto = {}) {
  const rarezaNorm = normalizarRareza(objeto?.rareza || objeto?.rarity || "");
  if (!rarezaNorm) return true;
  return rarezaNorm !== "comun";
}

function normalizarFiltroTemporada(temporadaId) {
  if (temporadaId === null || temporadaId === undefined) return null;
  const valor = String(temporadaId).trim();
  return valor === "" ? null : valor;
}

function escapeHtml(texto = "") {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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
    usarIA = true
  }
) {
  const tempNorm = normalizarFiltroTemporada(temporadaId);
  if (!tempNorm || !userId || !libroId) return null;

  const docId = `${normalizarSlug(tempNorm)}_${normalizarSlug(userId)}_libro_${normalizarSlug(libroId)}`;
  const ref = doc(db, "cronicasConclave", docId);
  const existente = await getDoc(ref);
  if (existente.exists()) return { id: docId, ...existente.data(), yaExistia: true };

  const tramoTiempo = diasTranscurridos
    ? ` tras ${diasTranscurridos} ${diasTranscurridos === 1 ? "jornada" : "jornadas"} de travesía`
    : "";
  const fallback = `En los anales del Gremio queda sellada la gesta de ${nombreAventurero}, quien conquistó «${tituloLibro}»${autorLibro ? ` (${autorLibro})` : ""}${tramoTiempo}.`;

  let cronicaTexto = fallback;
  if (usarIA) {
    const prompt = [
      "Actúa como el Archimaestro cronista del Gremio de Exploradores.",
      "Redacta UNA nota breve de hito (1 a 2 frases, máximo 45 palabras) en español, con tono épico y solemne, sin spoilers.",
      `Aventurero: ${nombreAventurero}`,
      `Libro: "${tituloLibro}"${autorLibro ? ` de ${autorLibro}` : ""}`,
      `Páginas: ${Number(paginas) || 0}`,
      diasTranscurridos ? `Tiempo empleado: ${diasTranscurridos} días` : "Tiempo empleado: no registrado"
    ].join("\n");

    const textoIA = await consultarWorkerCronica(prompt, { tipo: "hito_lectura", tituloLibro });
    if (textoIA) cronicaTexto = textoIA;
  }

  const registro = {
    temporadaId: tempNorm,
    tipo: "lectura",
    userId,
    nombreAventurero,
    libroId,
    tituloLibro,
    autorLibro,
    paginas: Number(paginas) || 0,
    diasTranscurridos: diasTranscurridos ?? null,
    cronicaTexto,
    fecha: new Date().toISOString()
  };

  await setDoc(ref, registro);
  return { id: docId, ...registro, yaExistia: false };
}

export async function registrarCronicaHallazgo(
  db,
  {
    temporadaId,
    userId,
    nombreAventurero = "Aventurero",
    tipo = "objeto", // "objeto" | "seguidor"
    clave,
    tituloLibro = "",
    nombreHallazgo = "",
    rareza = "",
    esRelevo = false,
    usarIA = true
  }
) {
  const tempNorm = normalizarFiltroTemporada(temporadaId);
  if (!tempNorm || !userId || !nombreHallazgo) return null;

  const claveFinal = normalizarSlug(clave || nombreHallazgo);
  const docId = `${normalizarSlug(tempNorm)}_${normalizarSlug(userId)}_${tipo}_${claveFinal}`;
  const ref = doc(db, "cronicasConclave", docId);
  const existente = await getDoc(ref);
  if (existente.exists()) return { id: docId, ...existente.data(), yaExistia: true };

  const fallback =
    tipo === "objeto"
      ? `Bajo la mirada del Cónclave, ${nombreAventurero} arrancó de la bruma el artefacto ${rareza || "arcano"} «${nombreHallazgo}»${tituloLibro ? ` al culminar «${tituloLibro}»` : ""}.`
      : `El destino selló un nuevo juramento: ${nombreAventurero} ${esRelevo ? "dio el relevo a" : "sumó a su estandarte a"} ${nombreHallazgo}${tituloLibro ? ` tras «${tituloLibro}»` : ""}.`;

  let cronicaTexto = fallback;
  if (usarIA) {
    const prompt = [
      "Actúa como el Archimaestro cronista del Gremio de Exploradores.",
      "Redacta UNA nota breve de hito (1 a 2 frases, máximo 45 palabras) en español, con tono épico y de leyenda.",
      `Tipo: ${tipo === "objeto" ? "Objeto mágico obtenido" : "Seguidor unido"}`,
      `Aventurero: ${nombreAventurero}`,
      `Hallazgo: ${nombreHallazgo}`,
      rareza ? `Rareza: ${rareza}` : "",
      esRelevo ? "Contexto: relevo en el grupo de acompañantes." : "",
      tituloLibro ? `Obra asociada: "${tituloLibro}"` : ""
    ]
      .filter(Boolean)
      .join("\n");

    const textoIA = await consultarWorkerCronica(prompt, { tipo: `hito_${tipo}`, nombreHallazgo });
    if (textoIA && !textoContradiceRareza(textoIA, rarezaCanon)) {
  cronicaTexto = textoIA;
}
  }

  const registro = {
    temporadaId: tempNorm,
    tipo,
    userId,
    nombreAventurero,
    tituloLibro: tituloLibro || null,
    nombreHallazgo,
    rareza: rareza || null,
    cronicaTexto,
    fecha: new Date().toISOString()
  };

  await setDoc(ref, registro);
  return { id: docId, ...registro, yaExistia: false };
}

export async function registrarHitosRecompensa(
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
    usarIA = true
  }
) {
  const hitosCreados = [];

  const hitoLectura = await registrarCronicaLectura(db, {
    temporadaId,
    userId,
    nombreAventurero,
    libroId,
    tituloLibro,
    autorLibro,
    paginas,
    diasTranscurridos,
    usarIA
  });
  if (hitoLectura) hitosCreados.push(hitoLectura);

  if (
    infoObjeto?.estado === "anadido" &&
    infoObjeto.objeto &&
    esObjetoDignoDeCronica(infoObjeto.objeto)
  ) {
    const nombreObj = infoObjeto.objeto.nombre || infoObjeto.objeto.titulo || "Artefacto Mágico";
    const hitoObj = await registrarCronicaHallazgo(db, {
      temporadaId,
      userId,
      nombreAventurero,
      tipo: "objeto",
      clave: `${libroId}_${infoObjeto.objeto.id || nombreObj}`,
      tituloLibro,
      nombreHallazgo: nombreObj,
      rareza: infoObjeto.objeto.rareza || infoObjeto.objeto.rarity || "",
      usarIA
    });
    if (hitoObj) hitosCreados.push(hitoObj);
  }

  if (
    (infoSeguidor?.estado === "anadido" || infoSeguidor?.estado === "reemplazado") &&
    infoSeguidor.seguidor
  ) {
    const nombreSeg = infoSeguidor.seguidor.nombre || infoSeguidor.seguidor.titulo || "Compañero";
    const hitoSeg = await registrarCronicaHallazgo(db, {
      temporadaId,
      userId,
      nombreAventurero,
      tipo: "seguidor",
      clave: `${libroId}_${infoSeguidor.seguidor.id || nombreSeg}`,
      tituloLibro,
      nombreHallazgo: nombreSeg,
      esRelevo: infoSeguidor.estado === "reemplazado",
      usarIA
    });
    if (hitoSeg) hitosCreados.push(hitoSeg);
  }

  return hitosCreados;
}

export async function registrarCronicaEvento(
  db,
  { temporadaId, eventoId, titulo, cronicaTexto, userId = null, nombreAventurero = null }
) {
  const tempNorm = normalizarFiltroTemporada(temporadaId);
  if (!tempNorm || !eventoId || !cronicaTexto) return null;
  const docId = `evento_${normalizarSlug(tempNorm)}_${normalizarSlug(eventoId)}`;
  const ref = doc(db, "cronicasConclave", docId);
  const existente = await getDoc(ref);
  if (existente.exists()) return { id: docId, ...existente.data(), yaExistia: true };

  const registro = {
    temporadaId: tempNorm,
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

export async function asegurarCronicasInicialesTemporada1(db, temporadaId = "temporada_1") {
  const tempNorm = normalizarFiltroTemporada(temporadaId) || "temporada_1";

  const intro = await registrarCronicaEvento(db, {
    temporadaId: tempNorm,
    eventoId: "intro_temporada_1",
    titulo: "Apertura de la Temporada 1 · Llamada del Gremio",
    cronicaTexto:
      "Se abren las puertas de la Temporada 1: nuevos aventureros y exploradores han cruzado el umbral del Gremio. Sus travesías, hallazgos y caídas comienzan hoy y quedarán grabados para siempre en las Crónicas del Cónclave."
  });

  const noticiaAutores = await registrarCronicaEvento(db, {
    temporadaId: tempNorm,
    eventoId: "noticia_autores_atrapados_t1",
    titulo: "Despacho Urgente · Escritores atrapados en sus propias obras",
    cronicaTexto:
      "Noticias alarmantes sacuden los archivos: varios escritores han sido hallados atrapados dentro de los mundos que ellos mismos forjaron. El Cónclave pide voluntarios y lectores audaces para acudir en su rescate."
  });

  return [intro, noticiaAutores].filter(Boolean);
}

function renderArticuloCronica(c, { esDespacho = false } = {}) {
  const fechaStr = c.fecha ? new Date(c.fecha).toLocaleDateString("es-ES") : "";
  const configIcono = {
    lectura: "📖",
    objeto: "🎁",
    seguidor: "🤝",
    evento: "📣"
  };
  const icono = configIcono[c.tipo] || "📜";

  let subtitulo = c.tituloEvento || "Suceso del Gremio";
  if (c.tipo === "lectura") {
    subtitulo = `${c.nombreAventurero || "Aventurero"} · «${c.tituloLibro || "Obra"}»${
      c.diasTranscurridos ? ` · ${c.diasTranscurridos} d.` : ""
    }`;
  } else if (c.tipo === "objeto" || c.tipo === "seguidor") {
    subtitulo = `${c.nombreAventurero || "Aventurero"} · ${c.nombreHallazgo || "Hallazgo"}`;
  }

  const claseExtra = esDespacho ? "cronica-destacada cronica-fijada" : "";

  return `
    <article class="cronica-item cronica-tipo-${escapeHtml(c.tipo || "lectura")} ${claseExtra}">
      <div class="cronica-item-meta">
        <strong>${icono} ${escapeHtml(subtitulo)}</strong>
        <span>${escapeHtml(fechaStr)}</span>
      </div>
      <p>${escapeHtml(c.cronicaTexto || "")}</p>
    </article>
  `;
}

export async function renderizarCronicasConclave(
  db,
  contenedorId = "contenedor-cronicas-conclave",
  { temporadaId = null, tipoHito = null, maxEntradas = 60 } = {}
) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  contenedor.innerHTML = `<p style="color:#a393b5; font-style:italic;">Desenrollando los pergaminos del Archimaestro...</p>`;

  const tempFiltro = normalizarFiltroTemporada(temporadaId);
  const tipoFiltro = tipoHito ? String(tipoHito).trim() : null;

  try {
    const filtros = [];
    if (tempFiltro !== null) filtros.push(where("temporadaId", "==", tempFiltro));
    if (tipoFiltro) filtros.push(where("tipo", "==", tipoFiltro));

    const q =
      filtros.length > 0
        ? query(collection(db, "cronicasConclave"), ...filtros, limit(maxEntradas * 2))
        : query(collection(db, "cronicasConclave"), limit(maxEntradas * 2));

    const snap = await getDocs(q);
    const entradas = [];
    snap.forEach((docSnap) => entradas.push({ id: docSnap.id, ...docSnap.data() }));

    entradas.sort((a, b) => String(b.fecha || "").localeCompare(String(a.fecha || "")));

    // Despachos/eventos fijados arriba; el resto debajo respetando el cupo
    const despachos = entradas.filter((e) => e.tipo === "evento");
    const resto = entradas.filter((e) => e.tipo !== "evento").slice(0, maxEntradas);

    if (despachos.length === 0 && resto.length === 0) {
      contenedor.innerHTML = `<p style="color:#a393b5; font-style:italic;">Aún no hay hitos registrados para este filtro.</p>`;
      return;
    }

    const htmlDespachos =
      despachos.length > 0
        ? `
          <section class="cronicas-despachos-fijados" aria-label="Despachos y noticias del Cónclave">
            ${despachos.map((d) => renderArticuloCronica(d, { esDespacho: true })).join("")}
          </section>
        `
        : "";

    const htmlResto =
      resto.length > 0
        ? `
          <section class="cronicas-hitos-lista" aria-label="Hitos de aventureros">
            ${resto.map((c) => renderArticuloCronica(c, { esDespacho: false })).join("")}
          </section>
        `
        : "";

    contenedor.innerHTML = `${htmlDespachos}${htmlResto}`;
  } catch (err) {
    console.error("Error al cargar Crónicas del Cónclave:", err);
    contenedor.innerHTML = `<p style="color:#ff6b6b;">No se pudieron consultar los pergaminos del Cónclave.</p>`;
  }
}

function etiquetaRarezaCanonica(rareza = "") {
  const norm = normalizarRareza(rareza);
  if (norm === "legendaria" || norm === "legendario") return "Legendaria";
  if (norm === "epica" || norm === "epico") return "Épica";
  if (norm === "rara" || norm === "raro") return "Rara";
  if (norm === "comun" || norm === "comun") return "Común";
  return rareza ? String(rareza).trim() : "";
}

function textoContradiceRareza(texto = "", rarezaCanon = "") {
  const t = normalizarRareza(texto);
  const r = normalizarRareza(rarezaCanon);
  if (!t || !r) return false;
  if (r === "rara" && /\blegendari[oa]s?\b/.test(t)) return true;
  if (r === "comun" && /\b(rar[oa]s?|epic[oa]s?|legendari[oa]s?)\b/.test(t)) return true;
  return false;
}

export async function generarYGuardarCronicaCierre(
  db,
  {
    temporadaId,
    nombreTemporada,
    campeonNombre = "",
    ganadoresIds = [],
    usarIA = true
  }
) {
  const tempNorm = normalizarFiltroTemporada(temporadaId);
  if (!tempNorm) return null;

  const tieneCampeon = Boolean(campeonNombre && ganadoresIds.length > 0);
  const fallback = tieneCampeon
    ? `El Cónclave clausura ${nombreTemporada || tempNorm}. El estandarte de campeón recae en ${campeonNombre}, cuyo prestigio queda grabado en los anales.`
    : `El Cónclave clausura ${nombreTemporada || tempNorm} sin un campeón coronado; los contadores de temporada pasan a reserva.`;

  let cronicaTexto = fallback;
  if (usarIA) {
    const prompt = [
      "Actúa como el Archimaestro cronista del Gremio de Exploradores.",
      "Redacta UNA crónica breve de cierre de temporada (1 a 2 frases, máximo 50 palabras) en español, solemne y épica.",
      `Temporada: ${nombreTemporada || tempNorm}`,
      tieneCampeon ? `Campeón: ${campeonNombre}` : "Sin campeón proclamado"
    ].join("\n");

    const textoIA = await consultarWorkerCronica(prompt, {
      tipo: "cierre_temporada",
      temporadaId: tempNorm
    });
    if (textoIA) cronicaTexto = textoIA;
  }

  return registrarCronicaEvento(db, {
    temporadaId: tempNorm,
    eventoId: `cierre_${tempNorm}`,
    titulo: `Cierre de ciclo · ${nombreTemporada || tempNorm}`,
    cronicaTexto
  });
}