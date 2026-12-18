import { db } from './firebase-config.js';
import { doc, getDoc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { renderizarCronicasConclave } from "./js/cronicasConclave.js";
renderizarCronicasConclave(db, "contenedor-cronicas-conclave");

async function cargarRetoActualGremio() {
  try {
    const docRef = doc(db, 'retos', 'actual');
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();

      // Inyectar datos en la interfaz del Gremio
      const imgCover = document.getElementById('book-cover');
      if (imgCover && data.portadaUrl) imgCover.src = data.portadaUrl;

      document.getElementById('book-title').textContent = data.titulo || 'Misión Sin Título';
      document.getElementById('book-author').textContent = data.autor || 'Sin cronista.';
      document.getElementById('book-genero').textContent = data.genero || 'Sin género.';
      document.getElementById('book-description').textContent = data.descripcion || 'Sin descripción.';
      
      const elPuntos = document.getElementById('book-puntos');
      if (elPuntos) elPuntos.textContent = `${data.puntosPrestigio || 0} Pts Prestigio`;
    } else {
      console.warn("⚠️ No hay ningún reto activo configurado en 'actual'.");
    }
  } catch (error) {
    console.error("❌ Error al obtener el reto del Gremio:", error);
  }
}

document.addEventListener('DOMContentLoaded', cargarRetoActualGremio);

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
    const claveObj = String(infoObjeto.objeto.id || nombreObj)
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "_");

    const hitoObj = await registrarCronicaHallazgo(db, {
      temporadaId,
      userId,
      nombreAventurero,
      tipo: "objeto",
      clave: `${libroId}_${claveObj}`,
      tituloLibro,
      nombreHallazgo: nombreObj,
      rareza: infoObjeto.objeto.rareza || "",
      usarIA
    });
    if (hitoObj) hitosCreados.push(hitoObj);
  }

  if (
    (infoSeguidor?.estado === "anadido" || infoSeguidor?.estado === "reemplazado") &&
    infoSeguidor.seguidor
  ) {
    const nombreSeg = infoSeguidor.seguidor.nombre || infoSeguidor.seguidor.titulo || "Compañero";
    const claveSeg = String(infoSeguidor.seguidor.id || nombreSeg)
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "_");

    const hitoSeg = await registrarCronicaHallazgo(db, {
      temporadaId,
      userId,
      nombreAventurero,
      tipo: "seguidor",
      clave: `${libroId}_${claveSeg}`,
      tituloLibro,
      nombreHallazgo: nombreSeg,
      esRelevo: infoSeguidor.estado === "reemplazado",
      usarIA
    });
    if (hitoSeg) hitosCreados.push(hitoSeg);
  }

  return hitosCreados;
}