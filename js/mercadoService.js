// Operaciones transaccionales en Firestore para el Mercado de Jugadores y Tendero Virtual.
// Nota: Ajusta la ruta de importación de `db` si tu archivo de Firebase está en otra ruta.

import {
  collection,
  doc,
  getDocs,
  query,
  where,
  runTransaction,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { db } from "./firebase-config.js";
import { calcularPrecioMercado, calcularPrecioTendero } from "./mercadoData.js";
import { evaluarIngresoEnMochila } from "./inventarioMochila.js";

export const COLECCION_MERCADO = "mercado_objetos";
export const COLECCION_PERFILES = "aventureros";

function extraerSaldoMarcapaginas(perfilData = {}) {
  if (typeof perfilData.marcapaginas === "number") return perfilData.marcapaginas;
  if (typeof perfilData.monedas === "number") return perfilData.monedas;
  return 0;
}

function campoSaldoExistente(perfilData = {}) {
  if (typeof perfilData.marcapaginas === "number") return "marcapaginas";
  if (typeof perfilData.monedas === "number") return "monedas";
  return "marcapaginas";
}

function clonarObjetoLimpio(item) {
  return {
    id: item.id,
    nombre: item.nombre || item.titulo || "Objeto mágico",
    titulo: item.titulo || item.nombre || "Objeto mágico",
    descripcion: item.descripcion || "",
    efecto: item.efecto || "",
    icono: item.icono || "✨",
    rareza: item.rareza || "Común",
    tipo: item.tipo || "pasivo",
    slot: item.slot || "pequeno",
    tamano: item.tamano || "Pequeño",
    manos: item.manos || null,
    equipado: false,
    efectos: item.efectos && typeof item.efectos === "object" ? { ...item.efectos } : {}
  };
}

/**
 * Lista todos los objetos disponibles actualmente en el escaparate del mercado.
 */
export async function listarObjetosMercado() {
  const q = query(
    collection(db, COLECCION_MERCADO),
    where("estado", "==", "disponible")
  );
  const snap = await getDocs(q);
  const items = [];
  snap.forEach((docSnap) => {
    items.push({
      listadoId: docSnap.id,
      ...docSnap.data()
    });
  });
  items.sort((a, b) => {
    const tA = a.creadoEn?.toMillis ? a.creadoEn.toMillis() : 0;
    const tB = b.creadoEn?.toMillis ? b.creadoEn.toMillis() : 0;
    return tB - tA;
  });
  return items;
}

/**
 * Vende un objeto de la mochila directamente al tendero virtual por Marcapáginas.
 */
export async function venderObjetoAlTendero({ uid, indiceMochila }) {
  if (!uid) throw new Error("Debes iniciar sesión para vender objetos.");

  const perfilRef = doc(db, COLECCION_PERFILES, uid);

  return await runTransaction(db, async (transaction) => {
    const perfilSnap = await transaction.get(perfilRef);
    if (!perfilSnap.exists()) throw new Error("No se encontró el perfil del aventurero.");

    const data = perfilSnap.data();
    const mochila = Array.isArray(data.mochila) ? [...data.mochila] : [];
    const objeto = mochila[indiceMochila];

    if (!objeto) throw new Error("El objeto seleccionado no existe en tu mochila.");
    if (objeto.equipado) throw new Error("Debes desequipar el objeto antes de venderlo.");

    const ganancia = calcularPrecioTendero(objeto);
    mochila.splice(indiceMochila, 1);

    const saldoActual = extraerSaldoMarcapaginas(data);
    const campoSaldo = campoSaldoExistente(data);

    transaction.update(perfilRef, {
      mochila,
      [campoSaldo]: saldoActual + ganancia
    });

    return {
      objetoVendidos: objeto,
      ganancia,
      nuevoSaldo: saldoActual + ganancia
    };
  });
}

/**
 * Publica un objeto no equipado de la mochila en el escaparate del mercado.
 */
export async function publicarObjetoEnMercado({ uid, vendedorNombre, indiceMochila, precioPersonalizado = null }) {
  if (!uid) throw new Error("Debes iniciar sesión para publicar en el mercado.");

  const perfilRef = doc(db, COLECCION_PERFILES, uid);
  const nuevoListadoRef = doc(collection(db, COLECCION_MERCADO));

  return await runTransaction(db, async (transaction) => {
    const perfilSnap = await transaction.get(perfilRef);
    if (!perfilSnap.exists()) throw new Error("No se encontró el perfil del aventurero.");

    const data = perfilSnap.data();
    const mochila = Array.isArray(data.mochila) ? [...data.mochila] : [];
    const objeto = mochila[indiceMochila];

    if (!objeto) throw new Error("El objeto seleccionado no existe en tu mochila.");
    if (objeto.equipado) throw new Error("Debes desequipar el objeto antes de ponerlo en venta.");

    const precioSugerido = calcularPrecioMercado(objeto);
    const precioFinal =
      typeof precioPersonalizado === "number" && !Number.isNaN(precioPersonalizado) && precioPersonalizado >= 1
        ? Math.round(precioPersonalizado)
        : precioSugerido;

    const objetoLimpio = clonarObjetoLimpio(objeto);
    mochila.splice(indiceMochila, 1);

    transaction.update(perfilRef, { mochila });
    transaction.set(nuevoListadoRef, {
      vendedorId: uid,
      vendedorNombre: vendedorNombre || data.nombre || "Aventurero",
      precio: precioFinal,
      estado: "disponible",
      creadoEn: serverTimestamp(),
      objeto: objetoLimpio
    });

    return {
      listadoId: nuevoListadoRef.id,
      precio: precioFinal,
      objeto: objetoLimpio
    };
  });
}

/**
 * Retira una publicación propia aún disponible y devuelve el objeto a la mochila.
 */
export async function retirarObjetoDeMercado({ uid, listadoId }) {
  if (!uid || !listadoId) throw new Error("Datos insuficientes para retirar el objeto.");

  const perfilRef = doc(db, COLECCION_PERFILES, uid);
  const listadoRef = doc(db, COLECCION_MERCADO, listadoId);

  return await runTransaction(db, async (transaction) => {
    const [perfilSnap, listadoSnap] = await Promise.all([
      transaction.get(perfilRef),
      transaction.get(listadoRef)
    ]);

    if (!perfilSnap.exists()) throw new Error("No se encontró tu perfil.");
    if (!listadoSnap.exists()) throw new Error("La publicación ya no existe.");

    const listadoData = listadoSnap.data();
    if (listadoData.vendedorId !== uid) {
      throw new Error("Solo el vendedor puede retirar este objeto.");
    }
    if (listadoData.estado !== "disponible") {
      throw new Error("Este objeto ya fue comprado o retirado.");
    }

    const perfilData = perfilSnap.data();
    const objetoDevuelto = clonarObjetoLimpio(listadoData.objeto);
    const evaluacion = evaluarIngresoEnMochila(perfilData, objetoDevuelto);

    if (!evaluacion.ok) {
      throw new Error(
        `Tu mochila está llena (${evaluacion.huecosActuales}/${evaluacion.capacidad} huecos). Libera espacio antes de retirar el objeto.`
      );
    }

    transaction.update(perfilRef, { mochila: evaluacion.mochila });
    transaction.delete(listadoRef);

    return { objetoDevuelto: listadoData.objeto };
  });
}

/**
 * Compra un objeto disponible del mercado:
 * - Cobra Marcapáginas al comprador
 * - Añade el objeto a la mochila del comprador con equipado: false
 * - Paga los Marcapáginas al vendedor
 * - Elimina/cierra la publicación para que nadie más pueda comprarla
 */
export async function comprarObjetoEnMercado({ compradorUid, listadoId }) {
  if (!compradorUid || !listadoId) {
    throw new Error("Debes iniciar sesión para comprar objetos.");
  }

  const compradorRef = doc(db, COLECCION_PERFILES, compradorUid);
  const listadoRef = doc(db, COLECCION_MERCADO, listadoId);

  return await runTransaction(db, async (transaction) => {
    const [compradorSnap, listadoSnap] = await Promise.all([
      transaction.get(compradorRef),
      transaction.get(listadoRef)
    ]);

    if (!compradorSnap.exists()) throw new Error("No se encontró tu perfil de comprador.");
    if (!listadoSnap.exists()) throw new Error("El objeto ya no está disponible en el mercado.");

    const listadoData = listadoSnap.data();
    if (listadoData.estado !== "disponible") {
      throw new Error("Otro aventurero ya ha comprado este objeto.");
    }
    if (listadoData.vendedorId === compradorUid) {
      throw new Error("No puedes comprar tu propio objeto; usa la opción de retirarlo.");
    }

    const precio = Number(listadoData.precio) || 0;
    const compradorData = compradorSnap.data();
    const saldoComprador = extraerSaldoMarcapaginas(compradorData);
    const campoSaldoComprador = campoSaldoExistente(compradorData);

    if (saldoComprador < precio) {
      throw new Error("No tienes suficientes Marcapáginas para comprar este objeto.");
    }

    const vendedorRef = doc(db, COLECCION_PERFILES, listadoData.vendedorId);
    const vendedorSnap = await transaction.get(vendedorRef);

    const evaluacion = evaluarIngresoEnMochila(compradorData, listadoData.objeto);
    if (!evaluacion.ok) {
      throw new Error(
        `Tu mochila está llena (${evaluacion.huecosActuales}/${evaluacion.capacidad} huecos). Vende o guarda algo antes de comprar.`
      );
    }

    transaction.update(compradorRef, {
      mochila: evaluacion.mochila,
      [campoSaldoComprador]: saldoComprador - precio
    });

    if (vendedorSnap.exists()) {
      const vendedorData = vendedorSnap.data();
      const saldoVendedor = extraerSaldoMarcapaginas(vendedorData);
      const campoSaldoVendedor = campoSaldoExistente(vendedorData);
      transaction.update(vendedorRef, {
        [campoSaldoVendedor]: saldoVendedor + precio
      });
    }

    transaction.delete(listadoRef);

    return {
      objetoComprado: listadoData.objeto,
      precioPagado: precio,
      nuevoSaldo: saldoComprador - precio
    };
  });
}