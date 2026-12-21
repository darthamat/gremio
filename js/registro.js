// js/registro.js
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

import { auth, db } from "./firebase-config.js";
import { generarNombreAleatorio, obtenerClaseAleatoria, obtenerArquetipoPorId } from "./arquetipos.js";

const TEMPORADA_FALLBACK = 0;

function parsearTemporadaNumero(raw) {
  if (typeof raw === "number" && Number.isFinite(raw) && raw >= 0) return raw;
  if (typeof raw === "string") {
    const limpio = raw.trim().toLowerCase();
    if (/^\d+$/.test(limpio)) return Number(limpio);
    const match = limpio.match(/temporada[_ -]?(\d+)/);
    if (match) return Number(match[1]);
  }
  return null;
}

async function obtenerTemporadaActivaConfig() {
  try {
    const snap = await getDoc(doc(db, "configuracion", "temporadaActual"));
    if (!snap.exists()) return TEMPORADA_FALLBACK;

    const data = snap.data() || {};
    const candidata =
      parsearTemporadaNumero(data.temporada) ??
      parsearTemporadaNumero(data.temporadaNumero) ??
      parsearTemporadaNumero(data.numeroTemporada) ??
      parsearTemporadaNumero(data.temporadaId);

    return candidata !== null ? candidata : TEMPORADA_FALLBACK;
  } catch (err) {
    console.warn("No se pudo leer configuracion/temporadaActual, usando 0:", err);
    return TEMPORADA_FALLBACK;
  }
}

function traducirErrorAuth(error) {
  switch (error?.code) {
    case "auth/email-already-in-use":
      return "Ese correo ya está registrado en el Gremio.";
    case "auth/invalid-email":
      return "El formato del correo electrónico no es válido.";
    case "auth/weak-password":
      return "La contraseña es demasiado corta (mínimo 6 caracteres).";
    case "auth/network-request-failed":
      return "Problema de conexión al contactar con el Gremio.";
    default:
      return error?.message || "No se pudo completar el registro.";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".character-form");
  const classCards = document.querySelectorAll('.class-card input[name="class-choice"]');
  const inputNombre = document.getElementById("reg-username");
  const inputRealname = document.getElementById("real-username");
  const inputEmail = document.getElementById("reg-email");
  const inputPassword = document.getElementById("reg-password");

  classCards.forEach((radio) => {
    radio.addEventListener("change", (e) => {
      const valorSeleccionado = e.target.value;

      if (valorSeleccionado === "aleatorio") {
        if (inputNombre && !inputNombre.value.trim()) {
          inputNombre.value = generarNombreAleatorio();
        }
        const claseAzar = obtenerClaseAleatoria();
        if (claseAzar?.id) {
          e.target.dataset.claseAsignadaId = claseAzar.id;
        }
      } else {
        delete e.target.dataset.claseAsignadaId;
        if (inputNombre) inputNombre.value = "";
      }
    });
  });

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const radioSeleccionado = document.querySelector('input[name="class-choice"]:checked');
    if (!radioSeleccionado) {
      alert(
        "⚠️ ¡Aguardad, Aventurero! Debes elegir una Clase Lectora o dejar tu suerte en manos del 'Destino Impredecible' 🎲 antes de firmar el Códice."
      );
      document.querySelector(".class-selector")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    let idSeleccionada = radioSeleccionado.value;
    if (idSeleccionada === "aleatorio") {
      idSeleccionada = radioSeleccionado.dataset.claseAsignadaId || obtenerClaseAleatoria().id;
      const claseAzarData = obtenerArquetipoPorId(idSeleccionada);
      if (claseAzarData) {
        alert(`🎲 ¡Los dados del destino han hablado! Has sido asignado a la clase: "${claseAzarData.nombre}".`);
      }
    }

    const datosClase = obtenerArquetipoPorId(idSeleccionada);
    const nombreClaseFinal = datosClase ? datosClase.nombre : "Aventurero Novato";

    let username = inputNombre?.value.trim() || "";
    if (!username && idSeleccionada === "aleatorio") {
      username = generarNombreAleatorio();
      if (inputNombre) inputNombre.value = username;
    }

    const realname = inputRealname?.value.trim() || "";
    const email = inputEmail?.value.trim() || "";
    const password = inputPassword?.value || "";

    if (!username || !email || !password) {
      alert("⚠️ Completa nombre de aventurero, correo y contraseña.");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    let user = null;

    try {
      const temporadaRegistro = await obtenerTemporadaActivaConfig();
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      user = userCredential.user;

      await setDoc(doc(db, "aventureros", user.uid), {
        uid: user.uid,
        nombre: username,
        nombreReal: realname,
        email,
        clase: nombreClaseFinal,
        claseId: idSeleccionada,
        temporada: temporadaRegistro,
        nivel: 1,
        xp: 0,
        prestigio: 0,
        prestigioTemporada: 0,
        marcapaginas: 0,
        paginasLeidas: 0,
        librosCompletados: 0,
        fechaUnion: serverTimestamp(),
        tipoUsuario: "aventurero",
        imagen_avatar: "",
        mochila: [],
        seguidores: [],
        fuerza: 10,
        destreza: 10,
        inteligencia: 10,
        sabiduria: 10,
        constitucion: 10,
        carisma: 10,
        fatiga: 10,
        mente: 10,
        corazon: 10,
        suerte: 10
      });

      window.location.href = "carga.html";
    } catch (error) {
      console.error("Error al registrar aventurero:", error);
      const prefijo = user
        ? "Cuenta creada, pero falló guardar la ficha en Firestore: "
        : "Fallo en el registro: ";
      alert("⚠️ " + prefijo + traducirErrorAuth(error));
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
});