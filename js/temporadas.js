import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import {
  evaluarEventoRakeSiCorresponde,
  extraerNumeroTemporada,
  generarCronicaRakeDesdeWorker
} from "./eventoRake.js";

const MESES_ES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

let claveEventoRakeEvaluadaEnSesion = null;

/**
 * Obtiene los datos de la temporada y episodio actual.
 * Si no hay tituloEpisodio en configuracion/temporadaActual, busca el reto actual
 * en la colección "retos" y usa su campo "libro" o "titulo".
 */
export async function obtenerEstadoTemporadaActual(db) {
  const hoy = new Date();
  const episodioFallback = hoy.getMonth() + 1;
  const mesFallback = MESES_ES[hoy.getMonth()];

  let configData = {};
  try {
    const snap = await getDoc(doc(db, "configuracion", "temporadaActual"));
    if (snap.exists()) {
      configData = snap.data();
    }
  } catch (err) {
    console.warn("No se pudo leer configuracion/temporadaActual, usando valores por defecto:", err);
  }

  const temporadaId = configData.temporadaId || "temporada_1";
  const nombreTemporada = configData.nombreTemporada || "Temporada 1";
  const episodioNumero = Number(configData.episodioNumero) || episodioFallback;
  const totalEpisodios = Number(configData.totalEpisodios) || 12;

  let tituloEpisodio = String(configData.tituloEpisodio || "").trim();

  if (!tituloEpisodio) {
    try {
      const snapRetos = await getDocs(collection(db, "retos"));
      const retos = [];
      snapRetos.forEach((docSnap) => {
        retos.push({
          id: String(docSnap.id).trim(),
          ...docSnap.data()
        });
      });

      if (retos.length > 0) {
        const retoActual =
          retos.find((r) => r.esActual === true) ||
          [...retos].sort((a, b) => b.id.localeCompare(a.id))[0];

        tituloEpisodio = String(retoActual?.libro || retoActual?.titulo || "").trim();
      }
    } catch (err) {
      console.warn("No se pudo leer la colección retos para el título del episodio:", err);
    }
  }

  if (!tituloEpisodio) {
    tituloEpisodio = mesFallback;
  }

  const introduccion =
    configData.introduccion ||
    `Nos encontramos en el episodio ${episodioNumero} de ${totalEpisodios} del año (${mesFallback}). El reto de este episodio es «${tituloEpisodio}». Únete a la lectura, suma experiencia de temporada y forja tu reputación en el gremio.`;

  return {
    temporadaId,
    nombreTemporada,
    episodioNumero,
    totalEpisodios,
    tituloEpisodio,
    introduccion
  };
}

async function dispararEventoRakeEpisodio6(userId, estado) {
  const numTemporada = extraerNumeroTemporada(estado);
  const numEpisodio = Number(estado?.episodioNumero);

  if (!userId || numEpisodio !== 6 || numTemporada < 1 || numTemporada > 3) {
    return;
  }

  const claveSesion = `${userId}_t${numTemporada}_ep${numEpisodio}`;
  if (claveEventoRakeEvaluadaEnSesion === claveSesion) {
    return;
  }
  claveEventoRakeEvaluadaEnSesion = claveSesion;

  try {
    await evaluarEventoRakeSiCorresponde({
      userId,
      temporada: numTemporada,
      episodio: numEpisodio,
      imagenUrl: "./assets/images/Gardens1.jpg",
      generarCronicaFn: (ctx) =>
        generarCronicaRakeDesdeWorker({
          ...ctx,
          tituloObra: estado?.tituloEpisodio || ""
        })
    });
  } catch (err) {
    console.warn("No se pudo evaluar el evento de Engendro de Luna en episodio 6:", err);
  }
}

/**
 * Muestra el modal de bienvenida solo si el usuario aún no ha visto
 * la introducción de la temporada activa, y evalúa el hito de Engendro de Luna
 * cuando se encuentra en el episodio 6 de las temporadas 1, 2 o 3.
 */
export async function comprobarBienvenidaTemporada(db, userId, userData = {}) {
  const estado = await obtenerEstadoTemporadaActual(db);

  if (userData.temporadaBienvenidaVista === estado.temporadaId) {
    await dispararEventoRakeEpisodio6(userId, estado);
    return estado;
  }

  const modal = document.getElementById("modal-bienvenida-temporada");
  const subtituloEl = document.getElementById("bienvenida-subtitulo-ciclo");
  const tituloEl = document.getElementById("bienvenida-titulo-temporada");
  const episodioEl = document.getElementById("bienvenida-episodio-actual");
  const introEl = document.getElementById("bienvenida-introduccion");
  const btnAceptar = document.getElementById("btn-aceptar-bienvenida-temporada");

  if (!modal || !btnAceptar) {
    await dispararEventoRakeEpisodio6(userId, estado);
    return estado;
  }

  if (subtituloEl) {
    subtituloEl.textContent = `Altura del año: ${MESES_ES[estado.episodioNumero - 1] || ""} · Episodio ${estado.episodioNumero}/${estado.totalEpisodios}`;
  }
  if (tituloEl) {
    tituloEl.textContent = estado.nombreTemporada;
  }
  if (episodioEl) {
    episodioEl.textContent = `Episodio ${estado.episodioNumero} de ${estado.totalEpisodios}: ${estado.tituloEpisodio}`;
  }
  if (introEl) {
    introEl.textContent = estado.introduccion;
  }

  modal.classList.remove("oculto");

  btnAceptar.addEventListener(
    "click",
    async () => {
      try {
        const userRef = doc(db, "aventureros", userId);
        await setDoc(
          userRef,
          { temporadaBienvenidaVista: estado.temporadaId },
          { merge: true }
        );
      } catch (err) {
        console.error("No se pudo guardar temporadaBienvenidaVista:", err);
      } finally {
        modal.classList.add("oculto");
        await dispararEventoRakeEpisodio6(userId, estado);
      }
    },
    { once: true }
  );

  return estado;
}

export async function cerrarTemporadaYProclamarCampeon(
  db,
  {
    temporadaSalienteId,
    nombreTemporadaSaliente = "Temporada Anterior",
    nuevaTemporadaId,
    nombreNuevaTemporada,
    reliquiaCampeon = null,
    modoConsolidacionPrestigio = "ya_acumulado_en_vivo",
    forzarReejecucion = false
  }
) {
  if (!temporadaSalienteId) {
    throw new Error("Falta temporadaSalienteId para cerrar la temporada.");
  }

  const cierreRef = doc(db, "temporadasCerradas", temporadaSalienteId);
  const cierreSnap = await getDoc(cierreRef);

  if (cierreSnap.exists() && !forzarReejecucion) {
    return {
      yaCerrada: true,
      cierre: cierreSnap.data()
    };
  }

  const snapAventureros = await getDocs(collection(db, "aventureros"));
  const candidatos = [];

  snapAventureros.forEach((docSnap) => {
    const data = docSnap.data() || {};
    const nombre = String(data.nombre || "").toLowerCase();
    const rol = String(data.rol || data.tipoUsuario || "").toLowerCase();
    if (nombre === "admin" || rol === "admin") return;

    candidatos.push({
      id: docSnap.id,
      ref: docSnap.ref,
      data,
      prestigioTemporada: Number(data.prestigioTemporada) || 0,
      prestigio: Number(data.prestigio) || 0,
      librosCompletados: Number(data.librosCompletados) || 0,
      paginasLeidas: Number(data.paginasLeidas) || 0
    });
  });

  candidatos.sort((a, b) => {
    if (b.prestigioTemporada !== a.prestigioTemporada) {
      return b.prestigioTemporada - a.prestigioTemporada;
    }
    if (b.librosCompletados !== a.librosCompletados) {
      return b.librosCompletados - a.librosCompletados;
    }
    if (b.paginasLeidas !== a.paginasLeidas) {
      return b.paginasLeidas - a.paginasLeidas;
    }
    return b.prestigio - a.prestigio;
  });

  const lider = candidatos[0] || null;
  const hayGanadorValido = Boolean(lider && lider.prestigioTemporada > 0);
  const ganadores = hayGanadorValido
    ? candidatos.filter((c) => c.prestigioTemporada === lider.prestigioTemporada)
    : [];
  const idsGanadores = new Set(ganadores.map((g) => g.id));

  const reliquiaFinal = reliquiaCampeon || {
    id: `reliquia_campeon_${temporadaSalienteId}`,
    nombre: `Laurel del Cónclave (${nombreTemporadaSaliente})`,
    icono: "🏆",
    rareza: "Legendario",
    slot: "pequeno",
    tamano: "Pequeño",
    temporadaId: temporadaSalienteId,
    unica: true,
    descripcion: `Otorgado al campeón con mayor prestigio de ${nombreTemporadaSaliente}.`,
    equipado: false
  };

  const fechaCierre = new Date().toISOString();

  for (const cand of candidatos) {
    const updates = {
      prestigioTemporada: 0
    };

    if (modoConsolidacionPrestigio === "sumar_al_cierre" && cand.prestigioTemporada > 0) {
      updates.prestigio = cand.prestigio + cand.prestigioTemporada;
    }

    if (idsGanadores.has(cand.id)) {
      const titulosPrevios = Array.isArray(cand.data.titulosTemporada)
        ? cand.data.titulosTemporada
        : [];
      const yaTieneTitulo = titulosPrevios.some((t) => t.temporadaId === temporadaSalienteId);

      if (!yaTieneTitulo) {
        updates.titulosTemporada = [
          ...titulosPrevios,
          {
            temporadaId: temporadaSalienteId,
            nombre: `Campeón de ${nombreTemporadaSaliente}`,
            emblema: "🏆",
            fecha: fechaCierre
          }
        ];
      }

      const mochilaActual = Array.isArray(cand.data.mochila)
        ? [...cand.data.mochila]
        : Array.isArray(cand.data.objetosMagicos)
        ? [...cand.data.objetosMagicos]
        : [];

      const yaTieneReliquia = mochilaActual.some(
        (obj) => obj?.id === reliquiaFinal.id || obj?.nombre === reliquiaFinal.nombre
      );

      if (!yaTieneReliquia) {
        mochilaActual.push(reliquiaFinal);
        updates.mochila = mochilaActual;
        updates.objetosMagicos = mochilaActual;
      }
    }

    await setDoc(cand.ref, updates, { merge: true });
  }

  const resumenCierre = {
    temporadaId: temporadaSalienteId,
    nombreTemporada: nombreTemporadaSaliente,
    fechaCierre,
    modoConsolidacionPrestigio,
    ganadorId: hayGanadorValido ? lider.id : null,
    ganadoresIds: Array.from(idsGanadores),
    prestigioTemporadaGanador: hayGanadorValido ? lider.prestigioTemporada : 0,
    reliquia: reliquiaFinal
  };

  try {
    const { generarYGuardarCronicaCierre } = await import("./cronicasConclave.js");
    if (typeof generarYGuardarCronicaCierre === "function") {
      await generarYGuardarCronicaCierre(db, {
        temporadaId: temporadaSalienteId,
        nombreTemporada: nombreTemporadaSaliente,
        campeonNombre: hayGanadorValido ? (lider.data.nombre || "Campeón") : "",
        ganadoresIds: Array.from(idsGanadores)
      });
    }
  } catch (err) {
    console.warn("No se pudo generar la crónica de cierre:", err);
  }

  await setDoc(cierreRef, resumenCierre, { merge: true });

  if (nuevaTemporadaId) {
    await setDoc(
      doc(db, "configuracion", "temporadaActual"),
      {
        temporadaId: nuevaTemporadaId,
        nombreTemporada: nombreNuevaTemporada || nuevaTemporadaId,
        episodioNumero: 1,
        fechaInicio: fechaCierre
      },
      { merge: true }
    );
  }

  return {
    yaCerrada: false,
    ganadorId: resumenCierre.ganadorId,
    ganadoresIds: resumenCierre.ganadoresIds,
    reliquia: reliquiaFinal,
    cierre: resumenCierre
  };
}

export async function avanzarEpisodioConReto(
  db,
  {
    tituloEpisodio,
    introduccion = "",
    totalEpisodios = 12,
    forzarEpisodioNumero = null
  }
) {
  const cfgRef = doc(db, "configuracion", "temporadaActual");
  const snap = await getDoc(cfgRef);
  const data = snap.exists() ? snap.data() : {};

  const temporadaId = String(data.temporadaId || "temporada_1").trim();
  const actualEp = Number(data.episodioNumero) || 0;
  const maxEp = Number(data.totalEpisodios) || Number(totalEpisodios) || 12;

  const siguienteEp =
    Number.isInteger(forzarEpisodioNumero) && forzarEpisodioNumero > 0
      ? forzarEpisodioNumero
      : actualEp > 0
      ? Math.min(maxEp, actualEp + 1)
      : 1;

  const payload = {
    temporadaId,
    episodioNumero: siguienteEp,
    totalEpisodios: maxEp,
    tituloEpisodio: String(tituloEpisodio || "").trim(),
    actualizadoEn: new Date().toISOString()
  };

  if (introduccion) {
    payload.introduccion = String(introduccion).trim();
  }

  await setDoc(cfgRef, payload, { merge: true });
  return payload;
}