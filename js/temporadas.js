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

  const temporadaId = configData.temporadaId || "temporada1";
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