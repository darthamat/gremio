import { doc, getDoc, updateDoc, increment } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { db } from "./firebase-config.js";
import {
  BANCO_SEGUIDORES,
  calcularBonosObjetosEnLectura,
  evaluarSeguidorObtenido,
  obtenerLimiteAcompanantesPorNivel
} from "./objetosData.js";
import { procesarRecompensaPorGeneros } from "./sistemaGamificacion.js";
import {
  registrarHitosRecompensa,
  calcularDiasTranscurridos
} from "./cronicasConclave.js";
import { evaluarIngresoEnMochila } from "./inventarioMochila.js";

export function normalizarClaveItem(item = {}) {
  if (!item) return "";
  if (typeof item === "string") {
    return item.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  const raw = item.id || item.nombre || item.titulo || "";
  return String(raw).trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function deduplicarMochila(mochila = []) {
  const lista = Array.isArray(mochila) ? mochila : [];
  const mapa = new Map();

  for (const raw of lista) {
    if (!raw || typeof raw !== "object") continue;
    const clave = normalizarClaveItem(raw);
    if (!clave) continue;

    if (!mapa.has(clave)) {
      mapa.set(clave, {
        ...raw,
        nombre: raw.nombre || raw.titulo || "Objeto Mágico",
        equipado: Boolean(raw.equipado)
      });
    } else {
      const existente = mapa.get(clave);
      if (raw.equipado && !existente.equipado) {
        mapa.set(clave, { ...existente, equipado: true });
      }
    }
  }

  return Array.from(mapa.values());
}

export function deduplicarSeguidores(seguidores = []) {
  const lista = Array.isArray(seguidores) ? seguidores : [];
  const mapa = new Map();

  for (const raw of lista) {
    if (!raw || typeof raw !== "object") continue;
    const fichaBanco = BANCO_SEGUIDORES.find(
      (b) => (raw.id && b.id === raw.id) || normalizarClaveItem(b) === normalizarClaveItem(raw)
    );
    const fusion = fichaBanco ? { ...fichaBanco, ...raw, efectos: raw.efectos || fichaBanco.efectos } : raw;
    const clave = normalizarClaveItem(fusion);
    if (!clave || mapa.has(clave)) continue;
    mapa.set(clave, fusion);
  }

  return Array.from(mapa.values());
}

export async function aplicarRecompensasFinalizacionLibro({
  userId,
  libroId,
  titulo = "Obra del Gremio",
  autor = "Desconocido",
  paginas = 0,
  genero = "Fantasía",
  generos = null,
  esReto = false,
  encuentro = null,
  onCupoLlenoSeguidor = null,
  onMochilaLlenaObjeto = null,
  fechaInicioLectura = null
}) {
  const userRef = doc(db, "aventureros", userId);
  const snap = await getDoc(userRef);
  if (!snap.exists()) {
    throw new Error("No se encontró el perfil del aventurero.");
  }

  const data = snap.data();
  const paginasNum = Math.max(0, Number(paginas) || 0);
  const prestigioActual = Number(data.prestigio) || 0;
  const prestigioTemporadaActual = Number(data.prestigioTemporada) || 0;
  const nivelActual = Number(data.nivel) || 1;
  const prestigioParaSeguidor = prestigioActual + prestigioTemporadaActual;

  const completadosPrevios = Array.isArray(data.librosRecompensadosIds)
    ? data.librosRecompensadosIds
    : [];
  const yaRecompensadoEsteLibro = Boolean(libroId && completadosPrevios.includes(libroId));

  let mochila = deduplicarMochila(data.mochila || data.objetosMagicos || []);
  let seguidores = deduplicarSeguidores(data.seguidores || []);

  let infoObjeto = null;
  if (encuentro?.recompensaObjeto && !yaRecompensadoEsteLibro) {
    const objCandidato = {
      ...encuentro.recompensaObjeto,
      nombre: encuentro.recompensaObjeto.nombre || encuentro.recompensaObjeto.titulo || "Objeto Mágico",
      equipado: false
    };
    const claveObj = normalizarClaveItem(objCandidato);
    const yaExisteObj = mochila.some((m) => normalizarClaveItem(m) === claveObj);

    if (yaExisteObj) {
      infoObjeto = { estado: "duplicado", objeto: objCandidato };
    } else {
      const evaluacionMochila = evaluarIngresoEnMochila({ ...data, mochila }, objCandidato);

      if (evaluacionMochila.ok) {
        mochila = deduplicarMochila(evaluacionMochila.mochila);
        infoObjeto = {
          estado: "anadido",
          objeto: objCandidato,
          huecosOcupados: evaluacionMochila.huecosOcupados,
          capacidad: evaluacionMochila.capacidad
        };
    } else if (typeof onMochilaLlenaObjeto === "function") {
        const eleccion = await onMochilaLlenaObjeto({
          candidato: objCandidato,
          mochilaActual: mochila,
          huecosOcupados: evaluacionMochila.huecosActuales,
          capacidad: evaluacionMochila.capacidad
        });

        const indiceADescartar = Number(eleccion?.indiceADescartar);
        const objetoADescartar =
          Number.isInteger(indiceADescartar) &&
          indiceADescartar >= 0 &&
          indiceADescartar < mochila.length
            ? mochila[indiceADescartar]
            : null;

        if (eleccion?.aceptarNuevo && objetoADescartar) {
          const mochilaSinObjeto = mochila.filter((_, i) => i !== indiceADescartar);
          const reevaluacion = evaluarIngresoEnMochila(
            { ...data, mochila: mochilaSinObjeto },
            objCandidato
          );

          if (reevaluacion.ok) {
            mochila = deduplicarMochila(reevaluacion.mochila);
            infoObjeto = {
              estado: "reemplazado",
              objeto: objCandidato,
              objetoDescartado: objetoADescartar,
              huecosOcupados: reevaluacion.huecosOcupados,
              capacidad: reevaluacion.capacidad
            };
          } else {
            infoObjeto = {
              estado: "mochila_llena",
              objeto: objCandidato,
              huecosOcupados: reevaluacion.huecosActuales,
              capacidad: reevaluacion.capacidad
            };
          }
        } else {
          infoObjeto = {
            estado: "descartado_cupo",
            objeto: objCandidato,
            huecosOcupados: evaluacionMochila.huecosActuales,
            capacidad: evaluacionMochila.capacidad
          };
        }
      } else {
        infoObjeto = {
          estado: "mochila_llena",
          objeto: objCandidato,
          huecosOcupados: evaluacionMochila.huecosActuales,
          capacidad: evaluacionMochila.capacidad
        };
      }
    }
  }

  let infoSeguidor = null;
  if (encuentro?.seguidorDesbloqueado && !yaRecompensadoEsteLibro) {
    const fichaBanco = BANCO_SEGUIDORES.find(
      (b) =>
        (encuentro.seguidorDesbloqueado.id && b.id === encuentro.seguidorDesbloqueado.id) ||
        normalizarClaveItem(b) === normalizarClaveItem(encuentro.seguidorDesbloqueado)
    );
    const candidato = fichaBanco
      ? {
          ...fichaBanco,
          ...encuentro.seguidorDesbloqueado,
          efectos: encuentro.seguidorDesbloqueado.efectos || fichaBanco.efectos
        }
      : encuentro.seguidorDesbloqueado;

    const evalRes = evaluarSeguidorObtenido({
      seguidorObtenido: candidato,
      acompanantesActivos: seguidores,
      prestigioUsuario: prestigioParaSeguidor,
      nivelUsuario: nivelActual
    });

    if (evalRes.estado === "anadido") {
      seguidores = deduplicarSeguidores(evalRes.acompanantesActivos);
      infoSeguidor = { estado: "anadido", seguidor: candidato };
    } else if (evalRes.estado === "cupo_lleno_elegir") {
      if (typeof onCupoLlenoSeguidor === "function") {
        const eleccion = await onCupoLlenoSeguidor({
          candidato,
          acompanantesActivos: seguidores,
          limite: evalRes.limite ?? obtenerLimiteAcompanantesPorNivel(nivelActual)
        });
        if (eleccion?.aceptarNuevo && eleccion?.idAcompananteADespedir) {
          const claveDespedir = normalizarClaveItem({ id: eleccion.idAcompananteADespedir });
          seguidores = deduplicarSeguidores([
            ...seguidores.filter(
              (s) =>
                s.id !== eleccion.idAcompananteADespedir &&
                normalizarClaveItem(s) !== claveDespedir
            ),
            candidato
          ]);
          infoSeguidor = { estado: "reemplazado", seguidor: candidato };
        } else {
          infoSeguidor = { estado: "descartado_cupo", seguidor: candidato };
        }
      } else {
        infoSeguidor = { estado: "descartado_cupo", seguidor: candidato };
      }
    } else {
      infoSeguidor = { estado: evalRes.estado, seguidor: candidato };
    }
  }

  const bonos = calcularBonosObjetosEnLectura(mochila, {
    genero,
    paginas: paginasNum,
    esReto
  });

 const paginasEfectivas = Math.min(paginasNum, 600);

 const factorAzar = 0.7 + Math.random() * 0.6; // [0.70, 1.30)
 
 const baseXp =
  !esReto || paginasEfectivas <= 0
    ? 0
    : Math.round(paginasEfectivas * factorAzar);

  const basePrestigio =
    paginasEfectivas > 0
      ? paginasEfectivas + Math.floor(Math.random() * (Math.floor(paginasEfectivas * 0.5) + 1))
      : 25;
  const baseMarcapaginas =
    paginasEfectivas > 0
      ? Math.max(1, Math.floor(Math.random() * Math.ceil(paginasEfectivas * 0.5)) + 1)
      : 5;

const xpFinal =
    yaRecompensadoEsteLibro || !esReto
      ? 0
      : Math.max(0, Math.round(baseXp * bonos.multiplicadorXp) + bonos.xpBonus);

  const prestigioFinal = yaRecompensadoEsteLibro
    ? 0
    : Math.max(0, Math.round(basePrestigio * bonos.multiplicadorPrestigio) + bonos.prestigioBonus);

  const marcapaginasFinal = yaRecompensadoEsteLibro
    ? 0
    : Math.max(0, baseMarcapaginas + bonos.marcapaginasBonus);

  const listaGeneros = Array.isArray(generos) && generos.length > 0 ? generos : [genero];
  const huellas = yaRecompensadoEsteLibro
    ? null
    : await procesarRecompensaPorGeneros(userId, listaGeneros, paginasNum);

  const updates = {
    mochila,
    objetosMagicos: mochila,
    seguidores
  };

  if (!yaRecompensadoEsteLibro) {
    updates.xp = increment(xpFinal);
    updates.prestigioTemporada = increment(prestigioFinal);
    updates.marcapaginas = increment(marcapaginasFinal);
    updates.paginasLeidas = increment(paginasNum);
    updates.librosCompletados = increment(1);
    if (libroId) {
      updates.librosRecompensadosIds = [...new Set([...completadosPrevios, libroId])];
    }
  }

  await updateDoc(userRef, updates);

  let hitosCreados = [];
  if (!yaRecompensadoEsteLibro && libroId) {
    try {
      let temporadaId = data.temporadaActiva || "";
      if (!temporadaId) {
        const cfgSnap = await getDoc(doc(db, "configuracion", "temporadaActual"));
        const cfgData = cfgSnap.exists() ? cfgSnap.data() : null;
        temporadaId =
          cfgData?.temporadaId ||
          (Number.isFinite(Number(cfgData?.temporada))
            ? `temporada_${Number(cfgData.temporada)}`
            : "temporada_0");
      }

      hitosCreados = await registrarHitosRecompensa(db, {
        temporadaId,
        userId,
        nombreAventurero: data.nombre || data.nombreReal || "Aventurero",
        libroId,
        tituloLibro: titulo,
        autorLibro: autor,
        paginas: paginasNum,
        diasTranscurridos: calcularDiasTranscurridos(fechaInicioLectura),
        infoObjeto,
        infoSeguidor
      });
    } catch (err) {
      console.warn("Aviso al registrar hitos en Crónicas del Cónclave:", err);
    }
  }

  return {
    yaRecompensadoEsteLibro,
    xpFinal,
    prestigioFinal,
    marcapaginasFinal,
    bonos,
    infoObjeto,
    infoSeguidor,
    huellas,
    hitosCreados
  };
}