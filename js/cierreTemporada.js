// js/cierreTemporada.js
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  writeBatch,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { registrarCronicaEvento } from "./cronicasConclave.js";

/**
 * Cierra la temporada saliente:
 * - Suma `prestigioTemporada` al `prestigio` acumulado de cada aventurero.
 * - Resetea `prestigioTemporada` a 0.
 * - NO toca `librosCompletados` ni `paginasLeidas`.
 * - Actualiza `temporada` al nuevo número y `configuracion/temporadaActual`.
 */
export async function cerrarYAvanzarTemporada(
  db,
  {
    temporadaSalienteNum,
    temporadaNuevaNum,
    nombreTemporadaNueva,
    sembrarEventoCierre = true
  }
) {
  const idSaliente = `temporada_${temporadaSalienteNum}`;
  const idNueva = `temporada_${temporadaNuevaNum}`;
  const cierreRef = doc(db, "cierresTemporada", `${idSaliente}_a_${idNueva}`);

  const cierreSnap = await getDoc(cierreRef);
  if (cierreSnap.exists()) {
    return { yaCerrada: true, idSaliente, idNueva };
  }

  const aventurerosSnap = await getDocs(collection(db, "aventureros"));
  const docs = aventurerosSnap.docs;

  // Firestore limita los batches a 500 operaciones
  const TAMANO_LOTE = 400;
  let totalProcesados = 0;

  for (let i = 0; i < docs.length; i += TAMANO_LOTE) {
    const batch = writeBatch(db);
    const chunk = docs.slice(i, i + TAMANO_LOTE);

    for (const d of chunk) {
      const data = d.data() || {};
      const prestigioActual = Number(data.prestigio) || 0;
      const prestigioTemp = Number(data.prestigioTemporada) || 0;

      // Guardamos un snapshot por temporada para trazabilidad
      const snapTempRef = doc(db, "aventureros", d.id, "temporadas", idSaliente);
      batch.set(
        snapTempRef,
        {
          temporada: temporadaSalienteNum,
          temporadaId: idSaliente,
          prestigioConsolidado: prestigioTemp,
          librosCompletadosSnapshot: Number(data.librosCompletados) || 0,
          paginasLeidasSnapshot: Number(data.paginasLeidas) || 0,
          cerradoEn: serverTimestamp()
        },
        { merge: true }
      );

      batch.update(d.ref, {
        prestigio: prestigioActual + prestigioTemp,
        prestigioTemporada: 0,
        temporada: temporadaNuevaNum
      });

      totalProcesados += 1;
    }

    await batch.commit();
  }

  await setDoc(
    doc(db, "configuracion", "temporadaActual"),
    {
      temporada: temporadaNuevaNum,
      temporadaId: idNueva,
      nombreTemporada: nombreTemporadaNueva || `Temporada ${temporadaNuevaNum}`
    },
    { merge: true }
  );

  await setDoc(cierreRef, {
    temporadaSalienteNum,
    temporadaNuevaNum,
    totalProcesados,
    cerradoEn: serverTimestamp()
  });

  if (sembrarEventoCierre) {
    await registrarCronicaEvento(db, {
      temporadaId: idNueva,
      eventoId: `cierre_${idSaliente}_inicio_${idNueva}`,
      titulo: `Cambio de ciclo · ${nombreTemporadaNueva || `Temporada ${temporadaNuevaNum}`}`,
      cronicaTexto: `El Cónclave ha sellado el prestigio de la ${idSaliente.replace("_", " ")} en los anales de cada aventurero y ha reiniciado los contadores de temporada a cero. Sus libros y páginas leídas permanecen intactos como legado personal.`
    });
  }

  return { yaCerrada: false, idSaliente, idNueva, totalProcesados };
}