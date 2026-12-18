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
  if (!temporadaId || !userId || !libroId) return null;

  const docId = `${normalizarSlug(temporadaId)}_${normalizarSlug(userId)}_libro_${normalizarSlug(libroId)}`;
  const ref = doc(db, "cronicasConclave", docId);
  const existente = await getDoc(ref);
  if (existente.exists()) return { id: docId, ...existente.data(), yaExistia: true };

  const tramoTiempo = diasTranscurridos
    ? ` tras ${diasTranscurridos} ${diasTranscurridos === 1 ? "jornada" : "jornadas"} de travesía`
    : "";
  const fallback = `${nombreAventurero} completó la exploración de «${tituloLibro}»${autorLibro ? ` (${autorLibro})` : ""}${tramoTiempo}.`;

  let cronicaTexto = fallback;
  if (usarIA) {
    const prompt = [
      "Actúa como el Archimaestro cronista del Gremio de Exploradores.",
      "Redacta UNA nota breve de hito (1 a 2 frases, máximo 45 palabras) en español, sin spoilers.",
      `Aventurero: ${nombreAventurero}`,
      `Libro: "${tituloLibro}"${autorLibro ? ` de ${autorLibro}` : ""}`,
      `Páginas: ${Number(paginas) || 0}`,
      diasTranscurridos ? `Tiempo empleado: ${diasTranscurridos} días` : "Tiempo empleado: no registrado"
    ].join("\n");

    const textoIA = await consultarWorkerCronica(prompt, { tipo: "hito_lectura", tituloLibro });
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
  if (!temporadaId || !userId || !nombreHallazgo) return null;

  const claveFinal = normalizarSlug(clave || nombreHallazgo);
  const docId = `${normalizarSlug(temporadaId)}_${normalizarSlug(userId)}_${tipo}_${claveFinal}`;
  const ref = doc(db, "cronicasConclave", docId);
  const existente = await getDoc(ref);
  if (existente.exists()) return { id: docId, ...existente.data(), yaExistia: true };

  const fallback =
    tipo === "objeto"
      ? `${nombreAventurero} reclamó el artefacto «${nombreHallazgo}»${rareza ? ` (${rareza})` : ""}${tituloLibro ? ` en «${tituloLibro}»` : ""}.`
      : `${nombreAventurero} ${esRelevo ? "dio el relevo a" : "sumó a su séquito a"} ${nombreHallazgo}${tituloLibro ? ` tras «${tituloLibro}»` : ""}.`;

  let cronicaTexto = fallback;
  if (usarIA) {
    const prompt = [
      "Actúa como el Archimaestro cronista del Gremio de Exploradores.",
      "Redacta UNA nota breve de hito (1 a 2 frases, máximo 45 palabras) en español.",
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
    if (textoIA) cronicaTexto = textoIA;
  }

  const registro = {
    temporadaId,
    tipo,
    userId,
    nombreAventurero,
    tituloLibro: tituloLibro || null,
    nombreHallazgo,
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

  if (infoObjeto?.estado === "anadido" && infoObjeto.objeto) {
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
  if (!temporadaId || !eventoId || !cronicaTexto) return null;
  const docId = `evento_${normalizarSlug(temporadaId)}_${normalizarSlug(eventoId)}`;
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

export async function renderizarCronicasConclave(
  db,
  contenedorId = "contenedor-cronicas-conclave",
  { temporadaId = null, tipoHito = null, maxEntradas = 60 } = {}
) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  contenedor.innerHTML = `<p style="color:#a393b5; font-style:italic;">Desenrollando los pergaminos del Archimaestro...</p>`;

  try {
    const filtros = [];
    if (temporadaId) filtros.push(where("temporadaId", "==", temporadaId));
    if (tipoHito) filtros.push(where("tipo", "==", tipoHito));

    const q =
      filtros.length > 0
        ? query(collection(db, "cronicasConclave"), ...filtros, limit(maxEntradas * 2))
        : query(collection(db, "cronicasConclave"), limit(maxEntradas * 2));

    const snap = await getDocs(q);
    const entradas = [];
    snap.forEach((docSnap) => entradas.push({ id: docSnap.id, ...docSnap.data() }));

    entradas.sort((a, b) => String(b.fecha || "").localeCompare(String(a.fecha || "")));
    const visibles = entradas.slice(0, maxEntradas);

    if (visibles.length === 0) {
      contenedor.innerHTML = `<p style="color:#a393b5; font-style:italic;">Aún no hay hitos registrados para este filtro.</p>`;
      return;
    }

    const configIcono = {
      lectura: "📖",
      objeto: "🎁",
      seguidor: "🤝",
      evento: "⚡"
    };

    contenedor.innerHTML = visibles
      .map((c) => {
        const fechaStr = c.fecha ? new Date(c.fecha).toLocaleDateString("es-ES") : "";
        const icono = configIcono[c.tipo] || "📜";

        let subtitulo = c.tituloEvento || "Suceso del Gremio";
        if (c.tipo === "lectura") {
          subtitulo = `${c.nombreAventurero || "Aventurero"} · «${c.tituloLibro || "Obra"}»${
            c.diasTranscurridos ? ` · ${c.diasTranscurridos} d.` : ""
          }`;
        } else if (c.tipo === "objeto" || c.tipo === "seguidor") {
          subtitulo = `${c.nombreAventurero || "Aventurero"} · ${c.nombreHallazgo || "Hallazgo"}`;
        }

        return `
          <article class="cronica-item cronica-tipo-${c.tipo || "lectura"}">
            <div class="cronica-item-meta">
              <strong>${icono} ${subtitulo}</strong>
              <span>${fechaStr}</span>
            </div>
            <p>${c.cronicaTexto || ""}</p>
          </article>
        `;
      })
      .join("");
  } catch (err) {
    console.error("Error al cargar Crónicas del Cónclave:", err);
    contenedor.innerHTML = `<p style="color:#ff6b6b;">No se pudieron consultar los pergaminos del Cónclave.</p>`;
  }
}