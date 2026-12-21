// js/taberna.js
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  arrayUnion
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { app } from "./firebase-config.js";
import {
  generarIntervencionesSeguidoresEnComentario,
  renderizarIntervencionesSeguidoresHtml
} from "./vocesSeguidoresTaberna.js";

const auth = getAuth(app);
const db = getFirestore(app);

let currentUser = null;
let userDataActual = {};
let seccionActiva = "retos"; // 'retos' o 'misiones'

function escapeHTML(texto = "") {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function crearSlugSeguro(valor = "") {
  return String(valor)
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "_");
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }
  currentUser = user;

  try {
    const userSnap = await getDoc(doc(db, "aventureros", user.uid));
    if (userSnap.exists()) {
      userDataActual = userSnap.data();
    }
  } catch (err) {
    console.warn("Aviso al cargar datos del aventurero en la taberna:", err);
  }

  inicializarTabs();

  const urlParams = new URLSearchParams(window.location.search);
  const seccionUrl = urlParams.get("seccion");
  if (seccionUrl === "retos" || seccionUrl === "misiones") {
    seccionActiva = seccionUrl;
    document.querySelectorAll(".btn-tab-foro").forEach((b) => {
      b.classList.toggle("activo", b.getAttribute("data-seccion") === seccionActiva);
    });
  }

  await cargarHilosTaberna(seccionActiva);
});

function inicializarTabs() {
  const botones = document.querySelectorAll(".btn-tab-foro");
  botones.forEach((btn) => {
    if (btn.dataset.tabForoBound === "true") return;
    btn.dataset.tabForoBound = "true";

    btn.addEventListener("click", () => {
      botones.forEach((b) => b.classList.remove("activo"));
      btn.classList.add("activo");
      seccionActiva = btn.getAttribute("data-seccion") || "retos";
      cargarHilosTaberna(seccionActiva);
    });
  });
}

export async function asegurarHiloTaberna(userId, datosLibro = {}, tipoSeccion = "retos") {
  try {
    const baseSlug = crearSlugSeguro(datosLibro.id || datosLibro.titulo || "obra");
    const hiloId = `hilo_${baseSlug || "obra"}`;
    const hiloRef = doc(db, "taberna_hilos", hiloId);
    const snap = await getDoc(hiloRef);

    if (!snap.exists()) {
      await setDoc(hiloRef, {
        tipo: tipoSeccion,
        tituloLibro: datosLibro.titulo || "Obra sin título",
        autor: datosLibro.autor || "Desconocido",
        portadaUrl: datosLibro.portadaUrl || "",
        creadorHiloId: userId,
        comentarios: []
      });
    }
  } catch (err) {
    console.error("Error al asegurar el hilo en la taberna:", err);
  }
}

async function cargarHilosTaberna(tipoSeccion) {
  const contenedor = document.getElementById("contenedor-hilos");
  if (!contenedor) return;

  contenedor.innerHTML = `<p style="text-align: center; font-style: italic; color: #f3e5ab;">Consultando los anales del foro en la Taberna...</p>`;

  try {
    const q = query(collection(db, "taberna_hilos"), where("tipo", "==", tipoSeccion));
    const querySnapshot = await getDocs(q);
    const hilos = [];

    querySnapshot.forEach((docSnap) => {
      hilos.push({ id: docSnap.id, ...docSnap.data() });
    });

    if (hilos.length === 0) {
      contenedor.innerHTML = `
        <div style="text-align: center; padding: 40px; background: rgba(243,229,171,0.1); border: 2px dashed #8b5a2b; border-radius: 6px; color: #f3e5ab;">
          <p>🍺 Aún no hay debates abiertos en esta sección.</p>
          <small>¡Completa una lectura o un reto mensual para inaugurar el primer hilo de debate!</small>
        </div>`;
      return;
    }

    contenedor.innerHTML = "";
    hilos.forEach((hilo) => {
      const tarjeta = document.createElement("div");
      tarjeta.className = "hilo-card";

      const comentarios = Array.isArray(hilo.comentarios) ? hilo.comentarios : [];
      let sumaNotas = 0;
      comentarios.forEach((c) => {
        sumaNotas += Number(c.puntuacion || 0);
      });
      const notaMedia = comentarios.length > 0 ? (sumaNotas / comentarios.length).toFixed(1) : "Sin calificar";

      const tituloSeguro = escapeHTML(hilo.tituloLibro || "Obra sin título");
      const autorSeguro = escapeHTML(hilo.autor || "Desconocido");
      const portadaSegura = hilo.portadaUrl ? escapeHTML(hilo.portadaUrl) : "";

      tarjeta.innerHTML = `
        <div style="display: flex; gap: 15px; align-items: flex-start;">
          ${portadaSegura ? `<img src="${portadaSegura}" style="width: 70px; height: 100px; object-fit: cover; border-radius: 4px; border: 1px solid #8b5a2b;" onerror="this.style.display='none'">` : ""}
          <div style="flex-grow: 1;">
            <h3 class="hilo-titulo">
              <span>📖 ${tituloSeguro} <small style="font-size:0.8rem; color:#5c4033;">(Autor: ${autorSeguro})</small></span>
              <span class="estrellas-badge">⭐ Media: ${notaMedia} / 10</span>
            </h3>
            <p style="font-size: 0.85rem; margin: 5px 0 15px 0; color: #5c4033; font-style: italic;">Hilo oficial de debate y reseñas de la comunidad.</p>
          </div>
        </div>

        <div class="lista-comentarios" style="margin-top: 15px;">
          <h4 style="margin: 0 0 10px 0; font-size: 0.95rem; color: #3b2219; border-bottom: 1px solid rgba(139,90,43,0.3); padding-bottom: 4px;">💬 Opiniones de los Aventureros (${comentarios.length}):</h4>
          ${comentarios.length === 0 ? '<p style="font-size:0.85rem; color:#5c4033; font-style:italic;">Nadie ha dejado su reseña todavía. ¡Sé el primero en puntuar y opinar!</p>' : ""}
          ${comentarios
            .map((c) => {
              const usuarioSeguro = escapeHTML(c.nombreUsuario || "Aventurero del Gremio");
              const opinionSegura = escapeHTML(c.opinion || "");
              const puntuacionSegura = Number(c.puntuacion || 0);
              const vocesHtml = renderizarIntervencionesSeguidoresHtml(c.intervencionesSeguidores);
              return `
            <div class="comentario-item">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                <strong style="color: #2a150c; font-size: 0.9rem;">🛡️ ${usuarioSeguro}</strong>
                <span class="estrellas-badge">⭐ Puntuación: ${puntuacionSegura} / 10</span>
              </div>
              <p style="margin: 4px 0 0 0; font-size: 0.9rem; color: #3b2219; white-space: pre-line;">${opinionSegura}</p>
              ${vocesHtml}
            </div>
          `;
            })
            .join("")}
        </div>

        <div class="form-comentario">
          <label style="font-weight: bold; font-size: 0.9rem; display: block; margin-bottom: 5px;">✍️ Deja tu puntuación y opinión sobre la obra:</label>
          <div style="display: flex; gap: 10px; margin-bottom: 10px; align-items: center;">
            <label style="font-size: 0.85rem; font-weight: bold;">Puntuación (1 a 10):</label>
            <select id="select-nota-${hilo.id}" style="padding: 5px 10px; border-radius: 4px; border: 1px solid #8b5a2b; background: #fff8e7; font-weight: bold;">
              <option value="10">⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐ 10 - Obra Maestra</option>
              <option value="9">⭐⭐⭐⭐⭐⭐⭐⭐⭐ 9 - Excelente</option>
              <option value="8">⭐⭐⭐⭐⭐⭐⭐⭐ 8 - Muy Notable</option>
              <option value="7">⭐⭐⭐⭐⭐⭐⭐ 7 - Notable</option>
              <option value="6" selected>⭐⭐⭐⭐⭐⭐ 6 - Bien</option>
              <option value="5">⭐⭐⭐⭐⭐ 5 - Pasable</option>
              <option value="4">⭐⭐⭐⭐ 4 - Mediocre</option>
              <option value="3">⭐⭐⭐ 3 - Flojo</option>
              <option value="2">⭐⭐ 2 - Malo</option>
              <option value="1">⭐ 1 - Infumable</option>
            </select>
          </div>
          <textarea id="text-opinion-${hilo.id}" rows="3" placeholder="¿Qué te ha parecido? ¿Qué destacarías de la trama, sus personajes o qué no te gustó?" style="width: 100%; padding: 10px; border: 1px solid #8b5a2b; background: #fff8e7; border-radius: 4px; font-family: inherit; box-sizing: border-box;"></textarea>
          <button type="button" class="btn-enviar-opinion" onclick="window.enviarOpinionHilo('${hilo.id}')">💬 Publicar Opinión en el Hilo</button>
        </div>
      `;

      contenedor.appendChild(tarjeta);
    });
  } catch (err) {
    console.error("Error al cargar la taberna:", err);
    contenedor.innerHTML = "<p style='color: #ff6b6b; text-align: center;'>Error al invocar los murmullos de la taberna.</p>";
  }
}

window.enviarOpinionHilo = async function (hiloId) {
  if (!currentUser) {
    alert("Debes iniciar sesión para publicar en la Taberna.");
    return;
  }

  const selectNota = document.getElementById(`select-nota-${hiloId}`);
  const textOpinion = document.getElementById(`text-opinion-${hiloId}`);

  if (!selectNota || !textOpinion) return;
  const puntuacion = Number(selectNota.value);
  const opinion = textOpinion.value.trim();

  if (!opinion) {
    alert("Por favor, escribe tu opinión antes de publicar.");
    return;
  }

  try {
    // Refresca seguidores por si el usuario acaba de desbloquear alguno en su perfil
    const userSnap = await getDoc(doc(db, "aventureros", currentUser.uid));
    if (userSnap.exists()) {
      userDataActual = userSnap.data();
    }

    const hiloRef = doc(db, "taberna_hilos", hiloId);
    const hiloSnap = await getDoc(hiloRef);
    const tituloLibro = hiloSnap.exists() ? hiloSnap.data()?.tituloLibro || "" : "";

    const intervencionesSeguidores = generarIntervencionesSeguidoresEnComentario(
      userDataActual.seguidores || [],
      { tituloLibro }
    );

    const nuevoComentario = {
      userId: currentUser.uid,
      nombreUsuario: userDataActual.nombre || "Aventurero del Gremio",
      puntuacion,
      opinion,
      intervencionesSeguidores,
      fecha: new Date().toISOString()
    };

    await updateDoc(hiloRef, {
      comentarios: arrayUnion(nuevoComentario)
    });

    alert("🍺 ¡Tu reseña, puntuación y las voces de tu séquito han quedado grabadas en el hilo!");
    textOpinion.value = "";
    await cargarHilosTaberna(seccionActiva);
  } catch (err) {
    console.error("Error al publicar opinión:", err);
    alert("No se pudo registrar tu opinión en el foro.");
  }
};