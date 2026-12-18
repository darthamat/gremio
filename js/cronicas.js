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

  const selector = document.getElementById("selector-temporada-cronicas");
  let temporadaActual = "";

  try {
    const configSnap = await getDoc(doc(db, "configuracion", "temporadaActual"));
    if (configSnap.exists()) {
      temporadaActual = configSnap.data().temporadaId || "";
      if (selector && temporadaActual) {
        const existeOpcion = [...selector.options].some((o) => o.value === temporadaActual);
        if (!existeOpcion) {
          const opt = document.createElement("option");
          opt.value = temporadaActual;
          opt.textContent = configSnap.data().nombreTemporada || temporadaActual;
          selector.appendChild(opt);
        }
        selector.value = temporadaActual;
      }
    }
  } catch (err) {
    console.warn("No se pudo leer temporadaActual:", err);
  }

  await renderizarCronicasConclave(db, "contenedor-cronicas-conclave", {
    temporadaId: temporadaActual || null
  });

  selector?.addEventListener("change", (e) => {
    const valor = e.target.value || null;
    renderizarCronicasConclave(db, "contenedor-cronicas-conclave", {
      temporadaId: valor
    });
  });
});