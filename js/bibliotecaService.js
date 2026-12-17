import {
  getFirestore,
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  writeBatch,
  arrayUnion,
  increment,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";

const db = getFirestore(app);
const DEFAULT_COVER_URL = "https://placehold.co/150x220/1e1e2f/f39c12?text=Sin+Portada";

/**
 * Genera un ID normalizado a partir del título del libro.
 */
export function generarLibroId(titulo = "") {
  return (
    String(titulo)
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "libro-sin-titulo"
  );
}

/**
 * Registra o vincula un libro en la biblioteca global.
 */
export async function registrarEnBibliotecaGlobal(usuarioUid, datosLibro = {}, esReto = false) {
  const titulo = datosLibro.titulo || datosLibro.libro || "Libro sin título";
  const libroId = datosLibro.id || generarLibroId(titulo);
  const libroRef = doc(db, "biblioteca", libroId);
  const snap = await getDoc(libroRef);

  if (!snap.exists()) {
    await setDoc(libroRef, {
      id: libroId,
      titulo,
      autor: datosLibro.autor || "Desconocido",
      portadaUrl: datosLibro.portadaUrl || datosLibro.portada || DEFAULT_COVER_URL,
      paginas: Number(datosLibro.paginas) || 0,
      genero: datosLibro.genero || (esReto ? "Fantasía" : "Ficción"),
      esReto: Boolean(esReto),
      retoId: datosLibro.idMes || datosLibro.retoId || null,
      lectores: usuarioUid ? [usuarioUid] : [],
      totalLectores: usuarioUid ? 1 : 0,
      fechaRegistro: new Date().toISOString()
    });
  } else if (usuarioUid) {
    const dataLibro = snap.data() || {};
    const yaEsLector = Array.isArray(dataLibro.lectores) && dataLibro.lectores.includes(usuarioUid);

    if (!yaEsLector) {
      await updateDoc(libroRef, {
        lectores: arrayUnion(usuarioUid),
        totalLectores: increment(1)
      });
    }
  }

  return libroId;
}

/**
 * Obtiene todos los libros registrados en la biblioteca global.
 */
export async function obtenerBibliotecaGlobal() {
  try {
    const colRef = collection(db, "biblioteca");
    const snapshot = await getDocs(colRef);
    const catalogo = [];
    snapshot.forEach((docSnap) => {
      catalogo.push({ id: docSnap.id, ...docSnap.data() });
    });
    return catalogo;
  } catch (error) {
    console.error("Error al obtener la biblioteca global:", error);
    return [];
  }
}

/**
 * Marca un reto como completado para un aventurero usando la subcolección misLibros
 * y los campos unificados del perfil (librosCompletados, paginasLeidas, prestigio, marcapaginas).
 */
export async function completarRetoGremio(uid, datosReto = {}) {
  const titulo = datosReto.titulo || datosReto.libro || "Misión del Gremio";
  const libroId = datosReto.id || datosReto.libroId || generarLibroId(titulo);
  const paginas = Math.max(0, Number(datosReto.paginas) || 0);
  const genero = datosReto.genero || "Fantasía";
  const portadaUrl = datosReto.portadaUrl || datosReto.portada || DEFAULT_COVER_URL;
  const retoId = datosReto.idMes || datosReto.retoId || null;

  const userRef = doc(db, "aventureros", uid);
  const libroUserRef = doc(db, "aventureros", uid, "misLibros", libroId);
  const libroGlobalRef = doc(db, "biblioteca", libroId);

  const [libroUserSnap, libroGlobalSnap] = await Promise.all([
    getDoc(libroUserRef),
    getDoc(libroGlobalRef)
  ]);

  const yaEstabaEnMisLibros = libroUserSnap.exists();
  const yaEraLectorGlobal =
    libroGlobalSnap.exists() &&
    Array.isArray(libroGlobalSnap.data()?.lectores) &&
    libroGlobalSnap.data().lectores.includes(uid);

  const batch = writeBatch(db);

  batch.set(
    libroUserRef,
    {
      libroId,
      titulo,
      autor: datosReto.autor || "Desconocido",
      portadaUrl,
      paginas,
      genero,
      estadoLectura: "COMPLETADO",
      tipoOrigen: "RETO_GREMIO",
      esReto: true,
      retoId,
      fechaFinLectura: serverTimestamp()
    },
    { merge: true }
  );

  const prestigioGanado = Number(datosReto.puntosPrestigio ?? datosReto.puntos ?? datosReto.prestigio) || 0;
  const marcapaginasGanados = Number(datosReto.marcapaginas) || 0;
  const xpGanada = Number(datosReto.xp) || 0;

  const updateUsuario = {
    prestigio: increment(prestigioGanado),
    marcapaginas: increment(marcapaginasGanados),
    estanteria: arrayUnion({
      id: libroId,
      titulo,
      autor: datosReto.autor || "Desconocido",
      paginas
    })
  };

  if (xpGanada > 0) {
    updateUsuario.xp = increment(xpGanada);
  }

  if (!yaEstabaEnMisLibros) {
    updateUsuario.librosCompletados = increment(1);
    updateUsuario.paginasLeidas = increment(paginas);
  }

  if (Array.isArray(datosReto.rasgosOtorga) && datosReto.rasgosOtorga.length > 0) {
    updateUsuario.rasgos = arrayUnion(...datosReto.rasgosOtorga);
  }
  if (Array.isArray(datosReto.cicatricesOtorga) && datosReto.cicatricesOtorga.length > 0) {
    updateUsuario.cicatrices = arrayUnion(...datosReto.cicatricesOtorga);
  }

  batch.set(userRef, updateUsuario, { merge: true });

  const datosGlobales = {
    id: libroId,
    titulo,
    autor: datosReto.autor || "Desconocido",
    portadaUrl,
    paginas,
    genero,
    esReto: true,
    lectores: arrayUnion(uid)
  };

  if (retoId) {
    datosGlobales.retosAsociados = arrayUnion(retoId);
  }

  if (!yaEraLectorGlobal) {
    datosGlobales.totalLectores = increment(1);
  }

  batch.set(libroGlobalRef, datosGlobales, { merge: true });

  await batch.commit();

  return {
    exito: true,
    libroId,
    yaRegistrado: yaEstabaEnMisLibros,
    prestigioGanado,
    marcapaginasGanados,
    xpGanada
  };
}