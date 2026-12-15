// js/controlNivel.js
import { calcularEstadoAventurero, calcularStatsTotales } from "./sistemaGamificacion.js";

/**
 * Calcula la XP acumulada requerida para alcanzar un nivel dado.
 * Fórmula: 300 * (N - 1)^1.5 para un crecimiento gradual.
 */
export function calcularXPNecesaria(nivel) {
  if (nivel <= 1) return 0;
  return Math.floor(300 * Math.pow(nivel - 1, 1.5));
}

/**
 * Comprueba si el aventurero sube de nivel con la nueva XP acumulada y muestra el modal.
 */
export function comprobarYMostrarSubidaNivel(usuarioData = {}, xpGanada = 0) {
  const xpActual = (Number(usuarioData.xp) || 0) + (Number(xpGanada) || 0);
  let nivelActual = Number(usuarioData.nivel) || 1;
  let subioDeNivel = false;

  while (xpActual >= calcularXPNecesaria(nivelActual + 1)) {
    nivelActual++;
    subioDeNivel = true;
  }

  if (subioDeNivel) {
    const estadisticas = usuarioData.estadisticas || {};
    const atributosBase = usuarioData.atributos || estadisticas.atributos || {};

    const rasgosMap = usuarioData.rasgos || estadisticas.rasgos || {};
    const cicatricesMap = usuarioData.cicatrices || estadisticas.cicatrices || {};
    const mochila = usuarioData.mochila || usuarioData.objetosMagicos || [];
    const seguidores = usuarioData.seguidores || [];

    const listaRasgos = Array.isArray(rasgosMap)
      ? rasgosMap
      : Object.entries(rasgosMap).map(([id, data]) => ({ id, ...data }));
    const listaCicatrices = Array.isArray(cicatricesMap)
      ? cicatricesMap
      : Object.entries(cicatricesMap).map(([id, data]) => ({ id, ...data }));
    const equipoExtra = [
      ...(Array.isArray(mochila) ? mochila : []),
      ...(Array.isArray(seguidores) ? seguidores : [])
    ];

    const statsTotales = calcularStatsTotales(atributosBase, listaRasgos, listaCicatrices, equipoExtra);
    const estado = calcularEstadoAventurero(statsTotales, listaRasgos, listaCicatrices);

    const elNuevoNivel = document.getElementById("modal-nuevo-nivel");
    const elIcono = document.getElementById("modal-icono-estado");
    const elTitulo = document.getElementById("modal-titulo-estado");
    const elDesc = document.getElementById("modal-desc-estado");

    if (elNuevoNivel) elNuevoNivel.textContent = `NIVEL ${nivelActual}`;
    if (elIcono) elIcono.textContent = estado.icono;
    if (elTitulo) elTitulo.textContent = estado.titulo;
    if (elDesc) elDesc.textContent = `"${estado.descripcion}"`;

    const modal = document.getElementById("modal-subida-nivel");
    if (modal) modal.classList.remove("oculto");
  }

  return nivelActual;
}

// Event Listener global para cerrar el modal
document.getElementById("btn-cerrar-nivel")?.addEventListener("click", () => {
  const modal = document.getElementById("modal-subida-nivel");
  if (modal) modal.classList.add("oculto");
});

export function obtenerProgresoNivel(xpTotal) {
  const total = Math.max(0, Number(xpTotal) || 0);
  let nivel = 1;

  while (total >= calcularXPNecesaria(nivel + 1)) {
    nivel++;
  }

  const xpNivelActual = calcularXPNecesaria(nivel);
  const xpSiguienteNivel = calcularXPNecesaria(nivel + 1);

  const xpEnEsteNivel = total - xpNivelActual;
  const xpNecesariaEnEsteNivel = Math.max(1, xpSiguienteNivel - xpNivelActual);
  const porcentaje = Math.min(Math.floor((xpEnEsteNivel / xpNecesariaEnEsteNivel) * 100), 100);

  return {
    nivel,
    xpActual: total,
    xpEnEsteNivel,
    xpNecesariaEnEsteNivel,
    porcentaje
  };
}

/**
 * Actualiza los elementos DOM de la barra de nivel usando la fórmula global del sistema.
 */
export function actualizarBarraNivelUI(xpTotal) {
  const progreso = obtenerProgresoNivel(xpTotal);

  const elNivel = document.getElementById("char-level") || document.getElementById("nivel-usuario");
  if (elNivel) elNivel.textContent = progreso.nivel;

  const elXP = document.getElementById("char-xp");
  if (elXP) elXP.textContent = `${progreso.xpActual} XP`;

  const barraProgreso =
    document.getElementById("char-xp-bar") ||
    document.getElementById("barra-xp") ||
    document.querySelector(".xp-bar-fill") ||
    document.querySelector(".progress-bar");

  if (barraProgreso) {
    barraProgreso.style.width = `${progreso.porcentaje}%`;
  }

  const textoProgreso = document.getElementById("char-xp-next") || document.getElementById("xp-progreso-texto");
  if (textoProgreso) {
    textoProgreso.textContent = `${progreso.xpEnEsteNivel} / ${progreso.xpNecesariaEnEsteNivel} XP`;
  }

  return progreso;
}