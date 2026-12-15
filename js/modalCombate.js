// js/modalCombate.js

function obtenerNombreItem(item, fallback = "") {
  if (!item || typeof item !== "object") return fallback;
  return String(item.nombre || item.titulo || item.name || fallback).trim();
}

export function mostrarModalEncuentro(encuentroData = {}) {
  return new Promise((resolve) => {
    const modalAnterior = document.getElementById("modal-enfrentamiento-boss");
    if (modalAnterior) modalAnterior.remove();

    const opciones = Array.isArray(encuentroData.opciones) ? encuentroData.opciones : [];
    const etiquetaTipo = encuentroData.tipo === "acertijo" ? "ENIGMA DEL UMBRAL" : "ENFRENTAMIENTO FINAL";

    const overlay = document.createElement("div");
    overlay.id = "modal-enfrentamiento-boss";
    overlay.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(10, 5, 2, 0.85); z-index: 10000;
      display: flex; align-items: center; justify-content: center;
      animation: fadeIn 0.3s ease;
    `;

    overlay.innerHTML = `
      <div style="
        background: #1e1510; border: 4px solid #d4af37; border-radius: 8px;
        max-width: 600px; width: 90%; padding: 25px; color: #f3e5ab;
        box-shadow: 0 0 30px rgba(212, 175, 55, 0.4); font-family: 'Cinzel', serif;
        position: relative; text-align: center;
      ">
        <small style="display:block; letter-spacing:0.08em; color:#d69e2e; font-size:0.75rem; margin-bottom:4px;">
          ${etiquetaTipo}
        </small>
        <h2 style="color: #ffcc00; margin-top: 0; border-bottom: 2px solid #8b5a2b; padding-bottom: 10px;">
          ${encuentroData.tituloEncuentro || "Desafío del Calabozo"}
        </h2>

        <p style="font-style: italic; font-size: 1.05rem; line-height: 1.6; margin: 20px 0; color: #e6ccb2;">
          «${encuentroData.narracion || ""}»
        </p>

        <div id="contenedor-opciones-boss" style="display: flex; flex-direction: column; gap: 10px; margin-top: 20px;">
          ${opciones
            .map(
              (op, index) => `
            <button type="button" class="btn-opcion-boss" data-index="${index}" style="
              background: #3b2219; color: #f3e5ab; border: 2px solid #8b5a2b;
              padding: 12px 15px; border-radius: 6px; cursor: pointer; font-weight: bold;
              text-align: left; transition: all 0.2s;
            ">
              🗡️ ${op.texto}
            </button>
          `
            )
            .join("")}
        </div>

        <div id="resultado-boss-texto" style="margin-top: 20px; font-weight: bold; display: none; line-height: 1.5;"></div>
        <div id="botin-boss-preview" style="margin-top: 12px; font-size: 0.9rem; color: #f6e05e; display: none;"></div>
      </div>
    `;

    document.body.appendChild(overlay);

    const botones = overlay.querySelectorAll(".btn-opcion-boss");
    const resultadoDiv = document.getElementById("resultado-boss-texto");
    const botinDiv = document.getElementById("botin-boss-preview");

    botones.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const idx = Number(e.currentTarget.getAttribute("data-index"));
        const opcionElegida = opciones[idx] || {
          esCorrecta: false,
          resultado: "El calabozo guarda silencio tras tu elección."
        };

        botones.forEach((b) => {
          b.disabled = true;
          b.style.pointerEvents = "none";
          b.style.opacity = "0.75";
        });

        e.currentTarget.style.opacity = "1";
        e.currentTarget.style.background = opcionElegida.esCorrecta ? "#2e7d32" : "#c62828";

        resultadoDiv.style.display = "block";
        resultadoDiv.textContent = opcionElegida.resultado;
        resultadoDiv.style.color = opcionElegida.esCorrecta ? "#5cdb95" : "#ff6b6b";

        const pistasBotin = [];
        const nombreObj = obtenerNombreItem(encuentroData.recompensaObjeto);
        const nombreSeg = obtenerNombreItem(encuentroData.seguidorDesbloqueado);
        if (nombreObj) pistasBotin.push(`🎁 Objeto hallado: ${nombreObj}`);
        if (nombreSeg) pistasBotin.push(`👥 Compañero avistado: ${nombreSeg}`);

        if (pistasBotin.length > 0 && botinDiv) {
          botinDiv.style.display = "block";
          botinDiv.innerHTML = pistasBotin.join(" · ");
        }

        setTimeout(() => {
          overlay.remove();
          resolve({
            victorioso: Boolean(opcionElegida.esCorrecta),
            recompensa: encuentroData.recompensaObjeto || null,
            seguidor: encuentroData.seguidorDesbloqueado || null
          });
        }, 3500);
      });
    });
  });
}