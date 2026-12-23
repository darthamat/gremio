// Interfaz modular para el Mercado de Jugadores y Tendero Virtual sin engordar perfil.js.

import { calcularPrecioMercado, calcularPrecioTendero } from "./mercadoData.js";
import { calcularHuecosOcupados, obtenerCapacidadMochila } from "./inventarioMochila.js";
import {
  listarObjetosMercado,
  publicarObjetoEnMercado,
  retirarObjetoDeMercado,
  comprarObjetoEnMercado,
  venderObjetoAlTendero
} from "./mercadoService.js";

function escaparHtml(texto) {
  return String(texto ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function normalizarRarezaFiltro(rareza) {
  return String(rareza || "Común")
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/**
 * Renderiza el módulo completo del mercado dentro de un contenedor DOM.
 * @param {Object} params
 * @param {HTMLElement} params.container - Contenedor donde se pintará la UI
 * @param {Object} params.usuario - { uid, nombre, mochila, marcapaginas }
 * @param {Function} [params.onActualizacionPerfil] - Callback tras comprar/vender/publicar/retirar
 */
export async function renderizarMercado({ container, usuario, onActualizacionPerfil }) {
  if (!container) return;

  let pestanaActiva = "escaparate"; // "escaparate" | "vender"
  let filtroRareza = "todas";
  let mensajeEstado = null; // { tipo: "ok" | "error", texto: string }

  async function refrescarPerfilConFallback(fallbackMutacion) {
    if (typeof onActualizacionPerfil === "function") {
      await onActualizacionPerfil();
    } else if (typeof fallbackMutacion === "function") {
      fallbackMutacion();
    }
  }

  async function pintar() {
    const uid = usuario?.uid || null;
    const mochila = Array.isArray(usuario?.mochila) ? usuario.mochila : [];
    const saldo = Number(usuario?.marcapaginas ?? usuario?.monedas ?? 0);
    const huecosOcupados = calcularHuecosOcupados(mochila);
    const capacidadMochila = obtenerCapacidadMochila(usuario || {});

    let listados = [];
    let errorCarga = null;
    try {
      listados = await listarObjetosMercado();
    } catch (err) {
      console.error("Error al listar mercado:", err.code, err.message, err);
      errorCarga = err?.message || "No se pudo cargar el escaparate.";
    }

    const filtroNorm = normalizarRarezaFiltro(filtroRareza);
    const listadosFiltrados = listados.filter((item) => {
      if (filtroRareza === "todas") return true;
      return normalizarRarezaFiltro(item.objeto?.rareza) === filtroNorm;
    });

    const objetosVendibles = mochila
      .map((obj, index) => ({ obj, index }))
      .filter(({ obj }) => obj && !obj.equipado);

    container.innerHTML = `
      <section class="mercado-panel" style="display:flex;flex-direction:column;gap:16px;">
        <header style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(0,0,0,0.2);">
          <div>
            <h3 style="margin:0;font-size:1.15rem;">⚖️ Mercado del Gremio & Tendero Virtual</h3>
            <p style="margin:4px 0 0;font-size:0.9rem;opacity:0.85;">Compra equipo de otros aventureros o vende tus sobras por Marcapáginas.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <div style="font-weight:600;padding:6px 12px;border-radius:8px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.15);">
              🎒 Mochila: <span id="mercadoMochilaValor">${huecosOcupados}/${capacidadMochila}</span>
            </div>
            <div style="font-weight:bold;padding:6px 12px;border-radius:8px;background:rgba(255,215,0,0.12);border:1px solid rgba(255,215,0,0.35);">
              🔖 Marcapáginas: <span id="mercadoSaldoValor">${saldo}</span>
            </div>
          </div>
        </header>

        ${
          mensajeEstado
            ? `<div style="padding:10px 14px;border-radius:8px;font-size:0.9rem;border:1px solid ${
                mensajeEstado.tipo === "ok" ? "rgba(74,222,128,0.5)" : "rgba(248,113,113,0.5)"
              };background:${
                mensajeEstado.tipo === "ok" ? "rgba(74,222,128,0.12)" : "rgba(248,113,113,0.12)"
              };">${escaparHtml(mensajeEstado.texto)}</div>`
            : ""
        }

        <nav style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" data-tab="escaparate" style="padding:8px 14px;border-radius:8px;cursor:pointer;font-weight:600;opacity:${
            pestanaActiva === "escaparate" ? "1" : "0.7"
          };">🛒 Escaparate (${listados.length})</button>
          <button type="button" data-tab="vender" style="padding:8px 14px;border-radius:8px;cursor:pointer;font-weight:600;opacity:${
            pestanaActiva === "vender" ? "1" : "0.7"
          };">🎒 Vender / Tendero (${objetosVendibles.length})</button>
        </nav>

        ${
          pestanaActiva === "escaparate"
            ? renderEscaparate(listadosFiltrados, uid, errorCarga)
            : renderVender(objetosVendibles, uid)
        }
      </section>
    `;

    container.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        pestanaActiva = btn.getAttribute("data-tab");
        mensajeEstado = null;
        pintar();
      });
    });

    const selectRareza = container.querySelector("#mercadoFiltroRareza");
    if (selectRareza) {
      selectRareza.addEventListener("change", (e) => {
        filtroRareza = e.target.value;
        pintar();
      });
    }

    container.querySelectorAll("[data-comprar-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const listadoId = btn.getAttribute("data-comprar-id");
        btn.disabled = true;
        try {
          const res = await comprarObjetoEnMercado({ compradorUid: uid, listadoId });
          mensajeEstado = {
            tipo: "ok",
            texto: `Has comprado "${res.objetoComprado.nombre}" por ${res.precioPagado} Marcapáginas. Ya está en tu mochila.`
          };
          await refrescarPerfilConFallback(() => {
            usuario.marcapaginas = res.nuevoSaldo;
            usuario.monedas = res.nuevoSaldo;
            usuario.mochila = [...(usuario.mochila || []), res.objetoComprado];
          });
        } catch (err) {
          mensajeEstado = { tipo: "error", texto: err?.message || "No se pudo completar la compra." };
        }
        pintar();
      });
    });

    container.querySelectorAll("[data-retirar-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const listadoId = btn.getAttribute("data-retirar-id");
        btn.disabled = true;
        try {
          const res = await retirarObjetoDeMercado({ uid, listadoId });
          mensajeEstado = {
            tipo: "ok",
            texto: `"${res.objetoDevuelto.nombre}" ha vuelto a tu mochila.`
          };
          await refrescarPerfilConFallback(() => {
            usuario.mochila = [...(usuario.mochila || []), res.objetoDevuelto];
          });
        } catch (err) {
          mensajeEstado = { tipo: "error", texto: err?.message || "No se pudo retirar el objeto." };
        }
        pintar();
      });
    });

    container.querySelectorAll("[data-publicar-idx]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.getAttribute("data-publicar-idx"));
        const inputPrecio = container.querySelector(`[data-precio-idx="${idx}"]`);
        const precioCustom = inputPrecio ? Number(inputPrecio.value) : null;
        btn.disabled = true;
        try {
          const res = await publicarObjetoEnMercado({
            uid,
            vendedorNombre: usuario?.nombre,
            indiceMochila: idx,
            precioPersonalizado: precioCustom
          });
          mensajeEstado = {
            tipo: "ok",
            texto: `"${res.objeto.nombre}" publicado en el escaparate por ${res.precio} Marcapáginas.`
          };
          await refrescarPerfilConFallback(() => {
            usuario.mochila = (usuario.mochila || []).filter((_, i) => i !== idx);
          });
        } catch (err) {
          mensajeEstado = { tipo: "error", texto: err?.message || "No se pudo publicar el objeto." };
        }
        pintar();
      });
    });

    container.querySelectorAll("[data-tendero-idx]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.getAttribute("data-tendero-idx"));
        btn.disabled = true;
        try {
          const res = await venderObjetoAlTendero({ uid, indiceMochila: idx });
          mensajeEstado = {
            tipo: "ok",
            texto: `Vendiste "${res.objetoVendidos.nombre}" al tendero por ${res.ganancia} Marcapáginas.`
          };
          await refrescarPerfilConFallback(() => {
            usuario.mochila = (usuario.mochila || []).filter((_, i) => i !== idx);
            usuario.marcapaginas = res.nuevoSaldo;
            usuario.monedas = res.nuevoSaldo;
          });
        } catch (err) {
          mensajeEstado = { tipo: "error", texto: err?.message || "No se pudo vender al tendero." };
        }
        pintar();
      });
    });
  }

  function renderEscaparate(items, uid, errorCarga) {
    const selector = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <label style="font-size:0.9rem;">
          Rareza:
          <select id="mercadoFiltroRareza" style="margin-left:6px;padding:4px 8px;border-radius:6px;">
            <option value="todas" ${filtroRareza === "todas" ? "selected" : ""}>Todas</option>
            <option value="Común" ${filtroRareza === "Común" ? "selected" : ""}>Común</option>
            <option value="Poco común" ${filtroRareza === "Poco común" ? "selected" : ""}>Poco común</option>
            <option value="Rara" ${filtroRareza === "Rara" ? "selected" : ""}>Rara</option>
            <option value="Épica" ${filtroRareza === "Épica" ? "selected" : ""}>Épica</option>
            <option value="Legendaria" ${filtroRareza === "Legendaria" ? "selected" : ""}>Legendaria</option>
          </select>
        </label>
      </div>
    `;

    if (errorCarga) {
      return `${selector}<p style="opacity:0.85;">${escaparHtml(errorCarga)}</p>`;
    }

    if (!items.length) {
      return `${selector}<p style="opacity:0.8;">No hay objetos disponibles en el escaparate con este filtro.</p>`;
    }

    const cards = items
      .map((item) => {
        const obj = item.objeto || {};
        const esPropio = uid && item.vendedorId === uid;
        return `
          <article style="padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:start;gap:8px;">
                <strong>${escaparHtml(obj.icono || "✨")} ${escaparHtml(obj.nombre || "Objeto")}</strong>
                <span style="font-size:0.8rem;padding:2px 8px;border-radius:999px;border:1px solid rgba(255,255,255,0.2);">${escaparHtml(obj.rareza || "Común")}</span>
              </div>
              <div style="font-size:0.82rem;opacity:0.8;margin-top:4px;">Ranura: ${escaparHtml(obj.slot || "pequeno")} · Tamaño: ${escaparHtml(obj.tamano || "Pequeño")}</div>
              <p style="font-size:0.88rem;margin:8px 0 0;">${escaparHtml(obj.efecto || "")}</p>
              <div style="font-size:0.78rem;opacity:0.7;margin-top:6px;">Vendedor: ${escaparHtml(item.vendedorNombre || "Aventurero")}</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);">
              <strong>🔖 ${Number(item.precio) || 0}</strong>
              ${
                esPropio
                  ? `<button type="button" data-retirar-id="${escaparHtml(item.listadoId)}" style="padding:6px 10px;border-radius:6px;cursor:pointer;">Retirar de venta</button>`
                  : `<button type="button" data-comprar-id="${escaparHtml(item.listadoId)}" ${!uid ? "disabled" : ""} style="padding:6px 12px;border-radius:6px;cursor:pointer;font-weight:600;">Comprar</button>`
              }
            </div>
          </article>
        `;
      })
      .join("");

    return `${selector}<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;">${cards}</div>`;
  }

  function renderVender(objetosVendibles, uid) {
    if (!uid) {
      return `<p style="opacity:0.85;">Inicia sesión para publicar o vender objetos de tu mochila.</p>`;
    }

    if (!objetosVendibles.length) {
      return `<p style="opacity:0.85;">No tienes objetos no equipados disponibles para vender en tu mochila.</p>`;
    }

    const filas = objetosVendibles
      .map(({ obj, index }) => {
        const precioSugerido = calcularPrecioMercado(obj);
        const precioTendero = calcularPrecioTendero(obj);
        return `
          <article style="padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:start;gap:8px;">
                <strong>${escaparHtml(obj.icono || "✨")} ${escaparHtml(obj.nombre || "Objeto")}</strong>
                <span style="font-size:0.8rem;padding:2px 8px;border-radius:999px;border:1px solid rgba(255,255,255,0.2);">${escaparHtml(obj.rareza || "Común")}</span>
              </div>
              <p style="font-size:0.88rem;margin:8px 0 0;">${escaparHtml(obj.efecto || "")}</p>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);">
              <label style="font-size:0.82rem;display:flex;justify-content:space-between;align-items:center;">
                <span>Precio mercado (🔖):</span>
                <input type="number" min="1" step="1" value="${precioSugerido}" data-precio-idx="${index}" style="width:80px;padding:4px 6px;border-radius:6px;" />
              </label>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" data-publicar-idx="${index}" style="flex:1;padding:6px 10px;border-radius:6px;cursor:pointer;font-weight:600;">Publicar</button>
                <button type="button" data-tendero-idx="${index}" style="flex:1;padding:6px 10px;border-radius:6px;cursor:pointer;">Tendero (+${precioTendero} 🔖)</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    return `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;">${filas}</div>`;
  }

  await pintar();
}