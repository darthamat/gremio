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
import { BANCO_SEGUIDORES, calcularBonosObjetosEnLectura } from "./objetosData.js";

const db = getFirestore(app);

const COLORES_GENERO_LOMO = {
  "ficción": "#c0392b",
  "ficcion": "#c0392b",
  "fantasía": "#27ae60",
  "fantasia": "#27ae60",
  "ciencia ficción": "#2980b9",
  "ciencia ficcion": "#2980b9",
  "historia": "#d35400",
  "histórica": "#d35400",
  "historica": "#d35400",
  "misterio": "#8e44ad",
  "novela negra": "#8e44ad",
  "terror": "#000000",
  "default": "#8b263e"
};

const DEFAULT_COVER_URL = "https://placehold.co/150x220/1e1e2f/f39c12?text=Sin+Portada";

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

function calcularRecompensasConObjetos({
  userData = {},
  genero = "",
  paginas = 0,
  esReto = false,
  prestigioBase = 0,
  xpBase = 0,
  marcapaginasBase = 0
}) {
  const mochila =
    Array.isArray(userData?.mochila) && userData.mochila.length > 0
      ? userData.mochila
      : Array.isArray(userData?.objetosMagicos)
      ? userData.objetosMagicos
      : [];

  const bonos = calcularBonosObjetosEnLectura(mochila, {
    genero,
    paginas,
    esReto
  });

  const prestigioFinal =
    Math.max(0, Math.round(prestigioBase * bonos.multiplicadorPrestigio)) + bonos.prestigioBonus;
  const xpFinal =
    Math.max(0, Math.round(xpBase * bonos.multiplicadorXp)) + bonos.xpBonus;
  const marcapaginasFinal =
    Math.max(0, Math.round(marcapaginasBase)) + bonos.marcapaginasBonus;

  return {
    prestigio: prestigioFinal,
    xp: xpFinal,
    marcapaginas: marcapaginasFinal,
    objetosAplicados: bonos.objetosAplicados
  };
}

async function actualizarAtlasGenero(userId, genero, tituloLibro, sumarLibro = true) {
  if (!genero) return;
  const generoId = normalizarClave(genero) || "fantasia";
  const atlasRef = doc(db, `aventureros/${userId}/atlas`, generoId);

  const payload = {
    genero,
    ultimoLibro: tituloLibro,
    ultimoLibroTitulo: tituloLibro,
    ultimaActualizacion: serverTimestamp()
  };

  if (sumarLibro) {
    payload.librosLeidos = increment(1);
  }

  await setDoc(atlasRef, payload, { merge: true });
}

async function persistirLibroEnBibliotecaYPerfil(
  userId,
  datosLibro,
  { esReto = false, retoId = null, esMisionSecundaria = false, sumarContadores = true }
) {
  const titulo = datosLibro.titulo || datosLibro.libro || "Libro sin título";
  const libroId = datosLibro.id || generarIdLibro({ ...datosLibro, titulo });
  const genero = datosLibro.genero || "Fantasía";
  const generoNorm = normalizarClave(genero);
  const paginas = Number(datosLibro.paginas) || 0;
  const portada = datosLibro.portadaUrl || datosLibro.portada || DEFAULT_COVER_URL;
  const colorLomo =
    datosLibro.colorLomo || COLORES_GENERO_LOMO[generoNorm] || COLORES_GENERO_LOMO.default;
  const autor = datosLibro.autor || "Desconocido";

  const miLibroRef = doc(db, "aventureros", userId, "misLibros", libroId);
  const miLibroSnap = await getDoc(miLibroRef);
  const yaTeniaLibro = miLibroSnap.exists();
  const aplicarIncremento = Boolean(sumarContadores) && !yaTeniaLibro;

  const libroRef = doc(db, "biblioteca", libroId);
  const libroSnap = await getDoc(libroRef);
  const yaEraLectorGlobal =
    libroSnap.exists() &&
    Array.isArray(libroSnap.data()?.lectores) &&
    libroSnap.data().lectores.includes(userId);

  const datosGlobal = {
    id: libroId,
    titulo,
    autor,
    portadaUrl: portada,
    paginas,
    genero,
    colorLomo,
    isbn: datosLibro.isbn || null,
    lectores: arrayUnion(userId)
  };

  if (!yaEraLectorGlobal && aplicarIncremento) {
    datosGlobal.totalLectores = increment(1);
  }

  if (retoId) {
    datosGlobal.retosAsociados = arrayUnion(retoId);
  }

  await setDoc(libroRef, datosGlobal, { merge: true });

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

  if (aplicarIncremento) {
    updatesUser.paginasLeidas = increment(paginas);
    updatesUser.librosCompletados = increment(1);
  }

  await updateDoc(userRef, updatesUser);
  await actualizarAtlasGenero(userId, genero, titulo, aplicarIncremento);

  return { libroId, colorLomo };
}

/**
 * 1. REGISTRO DE LECTURA LIBRE
 */
export async function registrarLecturaLibre(usuarioUid, datosLibro = {}) {
  try {
    const paginas = Number(datosLibro.paginas) || 0;
    const genero = datosLibro.genero || "Fantasía";
    const libroId = datosLibro.id || generarIdLibro(datosLibro);
    const miLibroRef = doc(db, "aventureros", usuarioUid, "misLibros", libroId);
    const yaRegistrado = (await getDoc(miLibroRef)).exists();

    const userRef = doc(db, "aventureros", usuarioUid);
    const userSnap = await getDoc(userRef);
    const userData = userSnap.exists() ? userSnap.data() : {};

    const bonusPrestigio = paginas > 0 ? Math.floor(Math.random() * paginas) + 1 : 0;
    const prestigioBase = paginas + bonusPrestigio;
    const marcapaginasBase = paginas > 0 ? Math.floor(Math.random() * paginas) + 1 : 1;

    const recompensas = calcularRecompensasConObjetos({
      userData,
      genero,
      paginas,
      esReto: false,
      prestigioBase,
      xpBase: 0,
      marcapaginasBase
    });

  const updatesUsuario = {
  prestigioTemporada: increment(recompensas.prestigio),
  marcapaginas: increment(recompensas.marcapaginas)
};
    if (recompensas.xp > 0) {
      updatesUsuario.xp = increment(recompensas.xp);
    }

    await updateDoc(userRef, updatesUsuario);

    await persistirLibroEnBibliotecaYPerfil(
      usuarioUid,
      { ...datosLibro, id: libroId, genero, paginas },
      { esReto: false, retoId: null, sumarContadores: !yaRegistrado }
    );

    return {
      exito: true,
      libroId,
      prestigio: recompensas.prestigio,
      marcapaginas: recompensas.marcapaginas,
      xp: recompensas.xp,
      objetosAplicados: recompensas.objetosAplicados,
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
    const prestigioBase = Math.max(10, Math.round((paginas * 0.5 + 100) * factorVictoria));
    const marcapaginasBase = Math.max(1, Math.round((Math.floor(paginas / 25) + 1) * factorVictoria));

    const userRef = doc(db, "aventureros", usuarioUid);
    const userSnap = await getDoc(userRef);
    const userData = userSnap.exists() ? userSnap.data() : {};

    const recompensas = calcularRecompensasConObjetos({
      userData,
      genero,
      paginas,
      esReto: true,
      prestigioBase,
      xpBase: 0,
      marcapaginasBase
    });

 const actualizacionesUsuario = {
  prestigioTemporada: increment(recompensas.prestigio),
  marcapaginas: increment(recompensas.marcapaginas)
};
    if (recompensas.xp > 0) {
      actualizacionesUsuario.xp = increment(recompensas.xp);
    }

    if (userSnap.exists()) {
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
        const fichaSeg =
          buscarFichaBancoSeguidor(encuentro.seguidorDesbloqueado) || encuentro.seguidorDesbloqueado;
        const nombreSeg = obtenerNombreItem(fichaSeg, "Compañero");
        const yaExiste = seguidoresActuales.some(
          (s) => normalizarClave(obtenerNombreItem(s, "")) === normalizarClave(nombreSeg)
        );
        if (!yaExiste) {
          const frasesSeg = Array.isArray(fichaSeg.frasesFinalLectura)
            ? fichaSeg.frasesFinalLectura
            : undefined;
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

    return {
      exito: true,
      libroId,
      encuentro,
      prestigioGanado: recompensas.prestigio,
      marcapaginasGanados: recompensas.marcapaginas,
      xpGanada: recompensas.xp,
      objetosAplicados: recompensas.objetosAplicados,
      yaRegistrado
    };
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
    const nombreCreador = userSnap.exists()
      ? userSnap.data().nombre || "Un Aventurero"
      : "Un Aventurero";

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
      mensajeProponente:
        datosMision.proclama || `¡Aventureros! Os convoco a explorar el reino de ${titulo}.`,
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

    const userRef = doc(db, "aventureros", userId);
    const userSnap = await getDoc(userRef);
    const userData = userSnap.exists() ? userSnap.data() : {};

    const recompensas = calcularRecompensasConObjetos({
      userData,
      genero: datosMision.genero || "",
      paginas: Number(datosMision.paginas) || 0,
      esReto: false,
      prestigioBase: 100,
      xpBase: 0,
      marcapaginasBase: 0
    });

await updateDoc(userRef, {
  prestigioTemporada: increment(recompensas.prestigio)
});

    return {
      exito: true,
      bonoClan: recompensas.prestigio,
      objetosAplicados: recompensas.objetosAplicados
    };
  } catch (error) {
    console.error("Error al unirse a la misión secundaria:", error);
    return { exito: false, error };
  }
}

/**
 * 5. MISIONES SECUNDARIAS -> BIBLIOTECA Y ATLAS
 * Cuando la recompensa y contadores ya fueron aplicados por el motor unificado,
 * pasa { otorgarRecompensasObjeto: false, sumarContadoresLectura: false }.
 */
export async function registrarLibroEnBibliotecaYAtlas(
  userId,
  datosLibro = {},
  opciones = {}
) {
  try {
    const {
      otorgarRecompensasObjeto = true,
      sumarContadoresLectura = true
    } = opciones;

    const libroId = datosLibro.id || generarIdLibro(datosLibro);
    const miLibroRef = doc(db, "aventureros", userId, "misLibros", libroId);
    const yaRegistrado = (await getDoc(miLibroRef)).exists();

    const paginas = Number(datosLibro.paginas) || 0;
    const genero = datosLibro.genero || "Fantasía";

    const userRef = doc(db, "aventureros", userId);
    const userSnap = await getDoc(userRef);
    const userData = userSnap.exists() ? userSnap.data() : {};

    const recompensas = calcularRecompensasConObjetos({
      userData,
      genero,
      paginas,
      esReto: false,
      prestigioBase: 0,
      xpBase: 0,
      marcapaginasBase: 0
    });

if (
      otorgarRecompensasObjeto &&
      !yaRegistrado &&
      (recompensas.prestigio > 0 || recompensas.xp > 0 || recompensas.marcapaginas > 0)
    ) {
      const updatesExtra = {};
      if (recompensas.prestigio > 0) {
        updatesExtra.prestigioTemporada = increment(recompensas.prestigio);
      }
      if (recompensas.xp > 0) updatesExtra.xp = increment(recompensas.xp);
      if (recompensas.marcapaginas > 0) updatesExtra.marcapaginas = increment(recompensas.marcapaginas);
      await updateDoc(userRef, updatesExtra);
    }

    const debeSumarContadores = Boolean(sumarContadoresLectura) && !yaRegistrado;

    await persistirLibroEnBibliotecaYPerfil(
      userId,
      { ...datosLibro, id: libroId, genero, paginas },
      {
        esReto: false,
        retoId: null,
        esMisionSecundaria: true,
        sumarContadores: debeSumarContadores
      }
    );

    return {
      exito: true,
      libroId,
      yaRegistrado,
      objetosAplicados: recompensas.objetosAplicados
    };
  } catch (error) {
    console.error("Error registrando libro en biblioteca/atlas:", error);
    return { exito: false, error };
  }
}