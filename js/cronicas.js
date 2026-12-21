// js/cronicas.js
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";
import {
  renderizarCronicasConclave,
  asegurarCronicasInicialesTemporada1
} from "./cronicasConclave.js";

const auth = getAuth(app);
const db = getFirestore(app);

const TEMPORADA_ID_PRUEBAS = "temporada_0";
const NOMBRE_TEMPORADA_PRUEBAS = "Temporada 0 · Pruebas";
const TEMPORADA_ID_LANZAMIENTO = "temporada_1";

function asegurarOpcionSelector(select, value, label) {
  if (!select || !value) return;
  const existe = [...select.options].some((o) => o.value === value);
  if (!existe) {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = label || value;
    select.appendChild(opt);
  }
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  const selectorTemporada = document.getElementById("selector-temporada-cronicas");
  const selectorTipo = document.getElementById("selector-tipo-hito");

  let temporadaActual = TEMPORADA_ID_PRUEBAS;
  let nombreTemporada = NOMBRE_TEMPORADA_PRUEBAS;

  try {
    const configSnap = await getDoc(doc(db, "configuracion", "temporadaActual"));
    if (configSnap.exists()) {
      const data = configSnap.data() || {};
      const idLeido = String(data.temporadaId ?? "").trim();
      const numLeido = Number(data.temporada);

      if (idLeido) {
        temporadaActual = idLeido;
      } else if (Number.isFinite(numLeido) && numLeido >= 0) {
        temporadaActual = `temporada_${numLeido}`;
      }

      nombreTemporada =
        String(data.nombreTemporada ?? "").trim() ||
        (temporadaActual === TEMPORADA_ID_PRUEBAS ? NOMBRE_TEMPORADA_PRUEBAS : temporadaActual);
    }
  } catch (err) {
    console.warn("No se pudo leer temporadaActual, usando Temporada 0:", err);
  }

  if (selectorTemporada) {
    asegurarOpcionSelector(selectorTemporada, TEMPORADA_ID_PRUEBAS, NOMBRE_TEMPORADA_PRUEBAS);
    asegurarOpcionSelector(selectorTemporada, temporadaActual, nombreTemporada);
    selectorTemporada.value = temporadaActual;
  }

  // Solo se siembran los despachos iniciales cuando la temporada activa es exactamente temporada_1
  if (temporadaActual === TEMPORADA_ID_LANZAMIENTO) {
    try {
      await asegurarCronicasInicialesTemporada1(db, temporadaActual);
    } catch (err) {
      console.warn("No se pudieron asegurar las crónicas iniciales de Temporada 1:", err);
    }
  }

  const refrescar = () =>
    renderizarCronicasConclave(db, "contenedor-cronicas-conclave", {
      temporadaId: selectorTemporada?.value || temporadaActual,
      tipoHito: selectorTipo?.value || null
    });

  await refrescar();

  selectorTemporada?.addEventListener("change", refrescar);
  selectorTipo?.addEventListener("change", refrescar);
});