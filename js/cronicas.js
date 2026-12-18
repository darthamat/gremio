// js/cronicas.js
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";
import { renderizarCronicasConclave } from "./cronicasConclave.js";

const auth = getAuth(app);
const db = getFirestore(app);

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  const selectorTemporada = document.getElementById("selector-temporada-cronicas");
  const selectorTipo = document.getElementById("selector-tipo-hito");
  let temporadaActual = "";

  try {
    const configSnap = await getDoc(doc(db, "configuracion", "temporadaActual"));
    if (configSnap.exists()) {
      temporadaActual = configSnap.data().temporadaId || "";
      if (selectorTemporada && temporadaActual) {
        const existeOpcion = [...selectorTemporada.options].some((o) => o.value === temporadaActual);
        if (!existeOpcion) {
          const opt = document.createElement("option");
          opt.value = temporadaActual;
          opt.textContent = configSnap.data().nombreTemporada || temporadaActual;
          selectorTemporada.appendChild(opt);
        }
        selectorTemporada.value = temporadaActual;
      }
    }
  } catch (err) {
    console.warn("No se pudo leer temporadaActual:", err);
  }

  const refrescar = () =>
    renderizarCronicasConclave(db, "contenedor-cronicas-conclave", {
      temporadaId: selectorTemporada?.value || null,
      tipoHito: selectorTipo?.value || null
    });

  await refrescar();

  selectorTemporada?.addEventListener("change", refrescar);
  selectorTipo?.addEventListener("change", refrescar);
});