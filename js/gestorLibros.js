// js/gestorLibros.js
import {
  getFirestore,
  doc,
  setDoc,
  updateDoc,
  arrayUnion,
  increment,
  collection,
  addDoc,
  getDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";
import { generarEnfrentamientoFinal } from "./maestroCalabozo.js";
import { mostrarModalEncuentro } from "./modalCombate.js";
import { BANCO_SEGUIDORES } from "./objetosData.js";

const db = getFirestore(app);

const COLORES_GENERO_LOMO = {
  "ficción": "#c0392b",
  "ficcion": "#c0392b",
  "fantasía": "#27ae60",
  "fantasia": "#27ae60",
  "ciencia ficción": "#2980b9",
  "ciencia ficcion": "#2980b9",
  "historia": "#d35400",
  "misterio": "#8e44ad",
  "terror": "#000000",
  "default": "#8b263e"
};

const DEFAULT_COVER_URL = "https://via.placeholder.com/150x220?text=Sin+Portada";

function obtenerNombreItem(item, fallback = "Elemento") {
  if (!item || typeof item !== "object") return fallback;
  return String(item.nombre || item.titulo || item.name || item.title || fallback).trim();
}

function normalizarClave(texto) {
  return String(texto || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function objetoYaExisteEnMochila(mochila = [], objeto) {
  if (!objeto) return true;
  const claveNueva = normalizarClave(obtenerNombreItem(objeto, ""));
  return mochila.some(
    (item) =>
      (objeto.id && item?.id && objeto.id === item.id) ||
      (claveNueva && normalizarClave(obtenerNombreItem(item, "")) === claveNueva)
  );
}

function buscarFichaBancoSeguidor(seg) {
  if (!Array.isArray(BANCO_SEGUIDORES) || !seg) return null;
  const claveSeg = normalizarClave(obtenerNombreItem(seg, ""));
  return (
    BANCO_SEGUIDORES.find(
      (b) =>
        (seg.id && b.id && seg.id === b.id) ||
        (claveSeg && normalizarClave(obtenerNombreItem(b, "")) === claveSeg)
    ) || null
  );
}

export function generarIdLibro(datosLibro = {}) {
  if (datosLibro.isbn) return String(datosLibro.isbn).trim();

  const titulo = datosLibro.titulo || datosLibro.libro || "libro-desconocido";
  return (
    normalizarClave(titulo)
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-") || "libro-desconocido"
  );
}

async function actualizarAtlasGenero(userId, genero, tituloLibro, sumarLibro = true) {
  if (!genero) return;
  const generoId = normalizarClave(genero) || "fantasia";
  const atlasRef = doc(db, `aventureros/${userId}/atlas`, generoId);

  const payload = {
    genero,
    ultimoLibro: tituloLibro,
    ultimaActualizacion: serverTimestamp()
  };

  if (sumarLibro) {
    payload.librosLeidos = increment(1);
  }

  await setDoc(atlasRef, payload, { merge: true });
}

async function persistirLibroEnBibliotecaYPerfil(userId, datosLibro, { esReto = false, retoId = null, esMisionSecundaria = false, sumarContadores = true }) {
  const libroId = datosLibro.id || generarIdLibro(datosLibro);
  const genero = datosLibro.genero || "Fantasía";
  const generoNorm = normalizarClave(genero);
  const paginas = Number(datosLibro.paginas) || 0;
  const portada = datosLibro.portadaUrl || datosLibro.portada || DEFAULT_COVER_URL;
  const colorLomo = datosLibro.colorLomo || COLORES_GENERO_LOMO[generoNorm] || COLORES_GENERO_LOMO.default;
  const titulo = datosLibro.titulo || datosLibro.libro || "Libro sin título";
  const autor = datosLibro.autor || "Desconocido";

  const libroRef = doc(db, "biblioteca", libroId);
  const libroSnap = await getDoc(libroRef);
  const yaEraLectorGlobal = libroSnap.exists() && Array.isArray(libroSnap.data()?.lectores) && libroSnap.data().lectores.includes(userId);

  const datosGlobal = {
    titulo,
    autor,
    portadaUrl: portada,
    paginas,
    genero,
    colorLomo,
    isbn: datosLibro.isbn || null,
    lectores: arrayUnion(userId)
  };

  if (!yaEraLectorGlobal && sumarContadores) {
    datosGlobal.totalLectores = increment(1);
  }

  if (retoId) {
    datosGlobal.retosAsociados = arrayUnion(retoId);
  }

  await setDoc(libroRef, datosGlobal, { merge: true });

  const miLibroRef = doc(db, "aventureros", userId, "misLibros", libroId);
  const datosMiLibro = {
    libroId,
    titulo,
    autor,
    portadaUrl: portada,
    paginas,
    genero,
    colorLomo,
    fechaFinLectura: datosLibro.fechaTerminado || serverTimestamp(),
    esReto: Boolean(esReto),
    retoId: retoId || null
  };
  if (esMisionSecundaria) {
    datosMiLibro.esMisionSecundaria = true;
  }
  await setDoc(miLibroRef, datosMiLibro, { merge: true });

  const userRef = doc(db, "aventureros", userId);
  const updatesUser = {
    estanteria: arrayUnion({
      id: libroId,
      titulo,
      autor,
      paginas,
      colorLomo
    })
  };

  if (sumarContadores) {
    updatesUser.paginasLeidas = increment(paginas);
    updatesUser.librosCompletados = increment(1);
  }

  await updateDoc(userRef, updatesUser);
  await actualizarAtlasGenero(userId, genero, titulo, sumarContadores);

  return { libroId, colorLomo };
}

/**
 * 1. REGISTRO DE LECTURA LIBRE
 */
export async function registrarLecturaLibre(usuarioUid, datosLibro = {}) {
  try {
    const paginas = Number(datosLibro.paginas) || 0;
    const libroId = datosLibro.id || generarIdLibro(datosLibro);
    const miLibroRef = doc(db, "aventureros", usuarioUid, "misLibros", libroId);
    const yaRegistrado = (await getDoc(miLibroRef)).exists();

    const bonusPrestigio = paginas > 0 ? Math.floor(Math.random() * paginas) + 1 : 0;
    const prestigioGanado = paginas + bonusPrestigio;
    const marcapaginasGanados = paginas > 0 ? Math.floor(Math.random() * paginas) + 1 : 1;

    const userRef = doc(db, "aventureros", usuarioUid);
    await updateDoc(userRef, {
      prestigio: increment(prestigioGanado),
      marcapaginas: increment(marcapaginasGanados)
    });

    await persistirLibroEnBibliotecaYPerfil(
      usuarioUid,
      { ...datosLibro, id: libroId },
      { esReto: false, retoId: null, sumarContadores: !yaRegistrado }
    );

    return {
      exito: true,
      libroId,
      prestigio: prestigioGanado,
      marcapaginas: marcapaginasGanados,
      xp: 0,
      yaRegistrado
    };
  } catch (error) {
    console.error("Error al registrar lectura libre:", error);
    return { exito: false, error };
  }
}

/**
 * 2. COMPLETAR RETO DEL GREMIO
 */
export async function completarRetoGremio(usuarioUid, datosReto = {}) {
  try {
    const paginas = Number(datosReto.paginas) || 0;
    const genero = datosReto.genero || "Fantasía";
    const titulo = datosReto.titulo || datosReto.libro || "Misión del Gremio";
    const autor = datosReto.autor || "Desconocido";
    const retoId = datosReto.id || null;
    const libroId = datosReto.libroId || generarIdLibro(datosReto);

    const miLibroRef = doc(db, "aventureros", usuarioUid, "misLibros", libroId);
    const yaRegistrado = (await getDoc(miLibroRef)).exists();

    const encuentro = await generarEnfrentamientoFinal(titulo, autor, genero);
    const resultadoCombate = await mostrarModalEncuentro(encuentro);

    const factorVictoria = resultadoCombate?.victorioso === false ? 0.5 : 1;
    const prestigioGanado = Math.max(10, Math.round((paginas * 0.5 + 100) * factorVictoria));
    const marcapaginasGanados = Math.max(1, Math.round((Math.floor(paginas / 25) + 1) * factorVictoria));

    const userRef = doc(db, "aventureros", usuarioUid);
    const userSnap = await getDoc(userRef);

    const actualizacionesUsuario = {
      prestigio: increment(prestigioGanado),
      marcapaginas: increment(marcapaginasGanados)
    };

    if (userSnap.exists()) {
      const userData = userSnap.data();
      const mochilaActual = [...(userData.mochila || userData.objetosMagicos || [])];
      const seguidoresActuales = [...(userData.seguidores || [])];

      if (encuentro?.recompensaObjeto && !objetoYaExisteEnMochila(mochilaActual, encuentro.recompensaObjeto)) {
        mochilaActual.push({
          ...encuentro.recompensaObjeto,
          nombre: obtenerNombreItem(encuentro.recompensaObjeto, "Artefacto Mágico")
        });
        actualizacionesUsuario.mochila = mochilaActual;
      }

      if (encuentro?.seguidorDesbloqueado) {
        const fichaSeg = buscarFichaBancoSeguidor(encuentro.seguidorDesbloqueado) || encuentro.seguidorDesbloqueado;
        const nombreSeg = obtenerNombreItem(fichaSeg, "Compañero");
        const yaExiste = seguidoresActuales.some(
          (s) => normalizarClave(obtenerNombreItem(s, "")) === normalizarClave(nombreSeg)
        );
        if (!yaExiste) {
          const frasesSeg = Array.isArray(fichaSeg.frasesFinalLectura) ? fichaSeg.frasesFinalLectura : undefined;
          seguidoresActuales.push({
            id: fichaSeg.id || encuentro.seguidorDesbloqueado.id || null,
            nombre: nombreSeg,
            frase: frasesSeg?.[0] || fichaSeg.frase || encuentro.seguidorDesbloqueado.frase || "",
            frasesFinalLectura: frasesSeg,
            efectos: fichaSeg.efectos || null,
            origen: titulo
          });
          actualizacionesUsuario.seguidores = seguidoresActuales;
        }
      }
    }

    await updateDoc(userRef, actualizacionesUsuario);

    await persistirLibroEnBibliotecaYPerfil(
      usuarioUid,
      { ...datosReto, id: libroId, titulo, autor, paginas, genero },
      { esReto: true, retoId, sumarContadores: !yaRegistrado }
    );

    return { exito: true, libroId, encuentro, prestigioGanado, marcapaginasGanados, yaRegistrado };
  } catch (error) {
    console.error("Error al registrar reto con enfrentamiento en gestorLibros:", error);
    return { exito: false, error };
  }
}

/**
 * 3. REGISTRO DE MISIÓN SECUNDARIA
 */
export async function crearMisionSecundaria(userId, datosMision = {}) {
  try {
    const paginas = Number(datosMision.paginas) || 0;
    const esCompletadaDirecta = datosMision.estado === "TERMINADA";
    const autor = datosMision.autor || "Desconocido";
    const titulo = datosMision.titulo || datosMision.libro || "Misión Secundaria";
    const genero = datosMision.genero || "Fantasía";
    const portada = datosMision.portadaUrl || datosMision.portada || DEFAULT_COVER_URL;

    const userSnap = await getDoc(doc(db, "aventureros", userId));
    const nombreCreador = userSnap.exists() ? userSnap.data().nombre || "Un Aventurero" : "Un Aventurero";

    const nuevaMisionRef = await addDoc(collection(db, "misionesSecundarias"), {
      titulo,
      libro: titulo,
      autor,
      paginas,
      genero,
      portadaUrl: portada,
      creadorNombre: nombreCreador,
      creadorId: userId,
      activa: true,
      mensajeProponente: datosMision.proclama || `¡Aventureros! Os convoco a explorar el reino de ${titulo}.`,
      usuariosAceptaron: [userId],
      usuariosCompletaron: esCompletadaDirecta ? [userId] : [],
      fechaCreacion: serverTimestamp()
    });

    if (esCompletadaDirecta) {
      await registrarLibroEnBibliotecaYAtlas(userId, {
        id: generarIdLibro({ titulo, autor, isbn: datosMision.isbn }),
        titulo,
        autor,
        paginas,
        genero,
        portadaUrl: portada
      });
    }

    return { exito: true, id: nuevaMisionRef.id };
  } catch (error) {
    console.error("Error al crear la misión secundaria:", error);
    return { exito: false, error };
  }
}

/**
 * 4. UNIRSE A UNA MISIÓN SECUNDARIA
 */
export async function unirseAMisionSecundaria(userId, misionId) {
  try {
    const misionRef = doc(db, "misionesSecundarias", misionId);
    const misionSnap = await getDoc(misionRef);

    if (!misionSnap.exists()) return { exito: false, mensaje: "La misión no existe." };

    const datosMision = misionSnap.data();
    const aceptaron = datosMision.usuariosAceptaron || [];

    if (aceptaron.includes(userId)) {
      return { exito: false, mensaje: "Ya estás unido a esta expedición." };
    }

    await updateDoc(misionRef, {
      usuariosAceptaron: arrayUnion(userId)
    });

    const bonoClan = 100;
    const userRef = doc(db, "aventureros", userId);
    await updateDoc(userRef, {
      prestigio: increment(bonoClan)
    });

    return { exito: true, bonoClan };
  } catch (error) {
    console.error("Error al unirse a la misión secundaria:", error);
    return { exito: false, error };
  }
}

/**
 * 5. MISIONES SECUNDARIAS -> BIBLIOTECA Y ATLAS
 */
export async function registrarLibroEnBibliotecaYAtlas(userId, datosLibro = {}) {
  try {
    const libroId = datosLibro.id || generarIdLibro(datosLibro);
    const miLibroRef = doc(db, "aventureros", userId, "misLibros", libroId);
    const yaRegistrado = (await getDoc(miLibroRef)).exists();

    await persistirLibroEnBibliotecaYPerfil(userId, { ...datosLibro, id: libroId }, {
      esReto: false,
      retoId: null,
      esMisionSecundaria: true,
      sumarContadores: !yaRegistrado
    });

    return { exito: true, libroId, yaRegistrado };
  } catch (error) {
    console.error("Error registrando libro en biblioteca/atlas:", error);
    return { exito: false, error };
  }
}