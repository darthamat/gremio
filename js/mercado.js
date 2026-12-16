import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";
import { COLECCION_PERFILES } from "./mercadoService.js";
import { renderizarMercado } from "./mercadoUI.js";

const contenedor = document.getElementById("mercadoContenedor");

async function cargarDatosUsuario(user) {
  if (!user) {
    await renderizarMercado({
      container: contenedor,
      usuario: null
    });
    return;
  }

  const perfilRef = doc(db, COLECCION_PERFILES, user.uid);
  const snap = await getDoc(perfilRef);
  const perfilData = snap.exists() ? snap.data() : {};

  const usuarioActual = {
    uid: user.uid,
    nombre: perfilData.nombre || user.displayName || "Aventurero",
    mochila: Array.isArray(perfilData.mochila) ? perfilData.mochila : [],
    marcapaginas:
      typeof perfilData.marcapaginas === "number"
        ? perfilData.marcapaginas
        : typeof perfilData.monedas === "number"
        ? perfilData.monedas
        : 0
  };

  await renderizarMercado({
    container: contenedor,
    usuario: usuarioActual,
    onActualizacionPerfil: async () => {
      const refrescoSnap = await getDoc(perfilRef);
      if (refrescoSnap.exists()) {
        const d = refrescoSnap.data();
        usuarioActual.nombre = d.nombre || usuarioActual.nombre;
        usuarioActual.mochila = Array.isArray(d.mochila) ? d.mochila : [];
        const saldoRefrescado =
          typeof d.marcapaginas === "number"
            ? d.marcapaginas
            : typeof d.monedas === "number"
            ? d.monedas
            : usuarioActual.marcapaginas;
        usuarioActual.marcapaginas = saldoRefrescado;
        usuarioActual.monedas = saldoRefrescado;
      }
    }
  });
}

if (contenedor) {
  onAuthStateChanged(auth, async (user) => {
    try {
      await cargarDatosUsuario(user);
    } catch (err) {
      console.error("[mercado.js] Error al cargar:", err?.code, err?.message, err);
      contenedor.innerHTML = `<p style="opacity:0.85;">No se pudo cargar el mercado: ${err?.message || "Error inesperado"}.</p>`;
    }
  });
}