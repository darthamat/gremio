import { BANCO_OBJETOS_MAGICOS, BANCO_SEGUIDORES } from "./objetosData.js";

const WORKER_CALABOZO_URL = "https://dungeonmaster.darthamat.workers.dev";

async function fetchWorkerConReintentos(url, opciones, maxReintentos = 2) {
  let ultimaResp = null;
  let ultimoError = null;

  for (let intento = 0; intento <= maxReintentos; intento++) {
    try {
      const resp = await fetch(url, opciones);
      ultimaResp = resp;

      if (resp.ok || (resp.status !== 503 && resp.status !== 429)) {
        return resp;
      }
    } catch (err) {
      ultimoError = err;
    }

    if (intento < maxReintentos) {
      const esperaMs = 800 * (intento + 1); // 800ms, 1600ms
      await new Promise((resolve) => setTimeout(resolve, esperaMs));
    }
  }

  if (ultimaResp) return ultimaResp;
  throw ultimoError || new Error("Error de red al contactar con el Worker.");
}

function barajarOpciones(opciones = []) {
  const copia = [...opciones];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function normalizarObjetoRecompensa(obj) {
  if (!obj) return null;
  const nombreNormalizado = String(obj.nombre || obj.titulo || obj.name || "Artefacto Mágico").trim();
  return {
    ...obj,
    nombre: nombreNormalizado
  };
}

function normalizarSeguidorRecompensa(seg, origen = "") {
  if (!seg) return null;
  const nombreNormalizado = String(seg.nombre || seg.titulo || seg.name || "Compañero").trim();
  return {
    ...seg,
    nombre: nombreNormalizado,
    origen
  };
}

function asegurarOpcionesValidas(opciones = [], tituloLibro = "", autorLibro = "", tipo = "combate") {
  if (!Array.isArray(opciones) || opciones.length === 0) {
    return generarEncuentroLocalVariado(tituloLibro, autorLibro, tipo).opciones;
  }

  const limpias = opciones.slice(0, 3).map((op, idx) => ({
    texto: String(op?.texto || `Opción ${idx + 1}`).trim(),
    esCorrecta: Boolean(op?.esCorrecta),
    resultado: String(op?.resultado || "El eco de tu decisión resuena en la sala.").trim()
  }));

  while (limpias.length < 3) {
    limpias.push({
      texto: "Avanzar con cautela evaluando el entorno.",
      esCorrecta: false,
      resultado: "Mides el terreno antes de dar el siguiente paso."
    });
  }

  const indicesCorrectos = limpias
    .map((op, idx) => (op.esCorrecta ? idx : -1))
    .filter((idx) => idx !== -1);

  if (indicesCorrectos.length === 0) {
    limpias[0].esCorrecta = true;
  } else if (indicesCorrectos.length > 1) {
    const primero = indicesCorrectos[0];
    limpias.forEach((op, idx) => {
      op.esCorrecta = idx === primero;
    });
  }

  return limpias;
}

export async function generarEnfrentamientoFinal(tituloLibro, autorLibro, generoLibro) {
  // 1. Decidir aleatoriamente si el encuentro es un "combate" contra un Final Boss o un "acertijo"
  const tipoEncuentroAleatorio = Math.random() < 0.5 ? "combate" : "acertijo";

  // 2. Generar la estructura del encuentro (por el Worker o por respaldo local)
  const encuentro = await obtenerEstructuraEncuentro(tituloLibro, autorLibro, generoLibro, tipoEncuentroAleatorio);
  const tipoFinal = encuentro?.tipo || tipoEncuentroAleatorio;
  const opcionesValidadas = asegurarOpcionesValidas(encuentro?.opciones, tituloLibro, autorLibro, tipoFinal);

  // 3. 🎲 TRAMO DE PROBABILIDADES DE BOTÍN (LOOT TABLE)
  const tiradaBotin = Math.random() * 100;
  let objetoCrudo = null;

  if (tiradaBotin < 5) {
    const legendarios = BANCO_OBJETOS_MAGICOS.filter((o) => o.rareza === "Legendaria");
    objetoCrudo = legendarios[Math.floor(Math.random() * legendarios.length)] || null;
  } else if (tiradaBotin < 20) {
    const raros = BANCO_OBJETOS_MAGICOS.filter((o) => o.rareza === "Rara");
    objetoCrudo = raros[Math.floor(Math.random() * raros.length)] || null;
  } else if (tiradaBotin < 50) {
    const comunes = BANCO_OBJETOS_MAGICOS.filter((o) => o.rareza === "Común");
    objetoCrudo = comunes[Math.floor(Math.random() * comunes.length)] || null;
  }

  // 4. 👥 TRAMO DE PROBABILIDAD DE SEGUIDORES (20% Independiente)
  const tiradaSeguidor = Math.random() * 100;
  let seguidorRecompensa = null;

  if (tiradaSeguidor < 20) {
    const seguidorAleatorio = BANCO_SEGUIDORES[Math.floor(Math.random() * BANCO_SEGUIDORES.length)];
    seguidorRecompensa = normalizarSeguidorRecompensa(seguidorAleatorio, tituloLibro);
  }

  return {
    ...encuentro,
    tipo: tipoFinal,
    opciones: barajarOpciones(opcionesValidadas),
    recompensaObjeto: normalizarObjetoRecompensa(objetoCrudo),
    seguidorDesbloqueado: seguidorRecompensa
  };
}

async function obtenerEstructuraEncuentro(tituloLibro, autorLibro, generoLibro, tipoDeseado) {
  const posicionSugerida = Math.floor(Math.random() * 3) + 1;

  const prompt = `
    Actúa como un maestro del calabozo oscuro de rol medieval.
    El aventurero está explorando el universo de "${tituloLibro}" de "${autorLibro}" (género: ${generoLibro}).
    Genera un desafío atmosférico y épico de tipo: "${tipoDeseado}" (si es "combate", un enfrentamiento o amenaza simbólica fiel a la ambientación y el tono de la obra; si es "acertijo", una prueba de ingenio o dilema temático).

    REGLA ESTRICTA ANTI-SPOILERS: NO reveles finales, giros argumentales, plot twists, traiciones, muertes de personajes ni el desenlace de la trama. No menciones el final de la historia ni des detalles argumentales que arruinen la lectura.

    REGLA DE VARIACIÓN DE OPCIONES: Deben existir exactamente 3 opciones y SOLO UNA debe tener "esCorrecta": true. Para este encuentro, coloca la opción correcta en la posición ${posicionSugerida} de las 3 (1 = primera, 2 = segunda, 3 = tercera). Haz que las 2 opciones incorrectas sean verosímiles y tengan consecuencias creíbles.

    Devuelve ÚNICAMENTE un objeto JSON válido (sin formato markdown) con esta estructura exacta:
    {
      "tipo": "${tipoDeseado}",
      "tituloEncuentro": "Título épico",
      "narracion": "Descripción de 2 o 3 frases muy atmosféricas donde el desafío se manifiesta ante el lector sin revelar trama ni finales.",
      "opciones": [
        {"texto": "Opción 1", "esCorrecta": false, "resultado": "Consecuencia de esta elección."},
        {"texto": "Opción 2", "esCorrecta": false, "resultado": "Consecuencia de esta elección."},
        {"texto": "Opción 3", "esCorrecta": false, "resultado": "Consecuencia de esta elección."}
      ]
    }
  `;

  const payload = JSON.stringify({ prompt, tituloLibro, autorLibro, generoLibro, tipoDeseado });
  const maxReintentos = 1;

  try {
    let response = null;

    for (let intento = 0; intento <= maxReintentos; intento++) {
      response = await fetch("https://dungeonmaster.darthamat.workers.dev", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload
      });

      if (response.ok || (response.status !== 503 && response.status !== 429)) {
        break;
      }

      if (intento < maxReintentos) {
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
    }

    if (!response || !response.ok) {
      throw new Error(`Error HTTP del Worker: ${response ? response.status : "sin respuesta"}`);
    }

    const data = await response.json();
    if (data?.tituloEncuentro && Array.isArray(data?.opciones)) {
      return data;
    }

    const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text || data?.texto || "";
    const inicio = texto.indexOf("{");
    const fin = texto.lastIndexOf("}");
    if (inicio === -1 || fin === -1) {
      throw new Error("Respuesta sin objeto JSON válido");
    }

    return JSON.parse(texto.slice(inicio, fin + 1));
  } catch (error) {
    console.warn("Aviso: Fallo al consultar el Worker. Usando generador local:", error);
    return generarEncuentroLocalVariado(tituloLibro, autorLibro, tipoDeseado);
  }
}

// 🛡️ BANCO LOCAL DE 10 COMBATES Y 10 ACERTIJOS SIN SPOILERS
function generarEncuentroLocalVariado(tituloLibro, autorLibro, tipo) {
  if (tipo === "combate") {
    const combates = [
      {
        tituloEncuentro: `⚔️ Duelo contra el Titán de "${tituloLibro}"`,
        narracion: `Al cerrar el capítulo, el suelo vibra y las páginas cobran forma como un guardián colosal inspirado en la atmósfera de ${autorLibro}, dispuesto a poner a prueba tu temple.`,
        opciones: [
          { texto: "Lanzarte a un choque de fuerza bruta.", esCorrecta: false, resultado: "El titán te arrolla con su peso descomunal. ¡Tu guardia cede!" },
          { texto: "Esquivar su embestida y golpear su punto ciego.", esCorrecta: true, resultado: "Deslizándote con agilidad, abres una brecha en su guardia y el coloso retrocede." },
          { texto: "Gritar un desafío mientras retrocedes.", esCorrecta: false, resultado: "Tu voz no frena su golpe; sales despedido contra los muros." }
        ]
      },
      {
        tituloEncuentro: `🩸 Emboscada de las Sombras en "${tituloLibro}"`,
        narracion: `La tinta se espesa en las paredes y sombras afiladas nacidas del tono sombrío de ${autorLibro} te rodean en la penumbra del calabozo.`,
        opciones: [
          { texto: "Apagar la luz y enfrentarte a ciegas.", esCorrecta: false, resultado: "Las sombras te rodean en la oscuridad y te desarman." },
          { texto: "Usar el brillo de tu marca de lector para disipar la oscuridad.", esCorrecta: true, resultado: "El resplandor dispersa a las sombras en chispas de tinta." },
          { texto: "Tratar de negociar con las sombras.", esCorrecta: false, resultado: "No responden a palabras; te dejan aturdido en el suelo." }
        ]
      },
      {
        tituloEncuentro: `⚡ Barrera Arcana de "${tituloLibro}"`,
        narracion: `Un muro de energía crepitante inspirado en el universo de ${autorLibro} bloquea el paso al siguiente tramo del calabozo.`,
        opciones: [
          { texto: "Atacar la barrera frontalmente con desesperación.", esCorrecta: false, resultado: "El rebote de la energía te sacude y te hace retroceder." },
          { texto: "Observar el ritmo del pulso arcano y cruzar en el instante de calma.", esCorrecta: true, resultado: "Sincronizas tu avance con el pulso y atraviesas el umbral sin daño." },
          { texto: "Intentar rodear la zona por un risco invisible.", esCorrecta: false, resultado: "Tropiezas en el borde inestable y pierdes el equilibrio." }
        ]
      },
      {
        tituloEncuentro: `🌪️ La Furia del Torbellino en "${tituloLibro}"`,
        narracion: `Un remolino de hojas y ceniza convocado por la tensión atmosférica de ${autorLibro} amenaza con desorientarte en medio de la sala.`,
        opciones: [
          { texto: "Intentar atrapar las hojas voladoras con las manos.", esCorrecta: false, resultado: "Los bordes afilados te arañan mientras el remolino te vence." },
          { texto: "Anclar tu mente en el tono y la atmósfera de la obra.", esCorrecta: true, resultado: "Tu serenidad ordena el impulso y el viento se aquieta." },
          { texto: "Cerrar los ojos y aguantar el temporal.", esCorrecta: false, resultado: "El torbellino te arrastra y te deja exhausto." }
        ]
      },
      {
        tituloEncuentro: `🛡️ Duelo de Aceros en "${tituloLibro}"`,
        narracion: `Un centinela acorazado que encarna el rigor del mundo de ${autorLibro} desenvaina su hoja y te exige demostrar pericia.`,
        opciones: [
          { texto: "Bloquear su golpe con fuerza bruta.", esCorrecta: false, resultado: "El impacto supera tu defensa y te hace tambalear." },
          { texto: "Desviar su estocada aprovechando su propia inercia y contraatacar.", esCorrecta: true, resultado: "Tu movimiento aprovecha su impulso y superas la prueba con precisión." },
          { texto: "Rogar clemencia invocando las reglas del Gremio.", esCorrecta: false, resultado: "El centinela no cede ante súplicas y te alcanza con su guardia." }
        ]
      },
      {
        tituloEncuentro: `🔥 Bestiario del Umbral en "${tituloLibro}"`,
        narracion: `Una criatura imponente nacida de los peligros habituales del mundo de ${autorLibro} te cierra el paso con un rugido grave.`,
        opciones: [
          { texto: "Intentar domar a la bestia con miradas severas.", esCorrecta: false, resultado: "La bestia ruge y te lanza un zarpazo que te aparta del camino." },
          { texto: "Mantener la distancia, leer sus fintas y aprovechar su apertura.", esCorrecta: true, resultado: "Esperas el momento justo y la bestia retrocede ante tu sangre fría." },
          { texto: "Arrojarle tu mochila como distracción.", esCorrecta: false, resultado: "Destroza tu equipo y te obliga a retroceder magullado." }
        ]
      },
      {
        tituloEncuentro: `👤 El Reflejo del Umbral en "${tituloLibro}"`,
        narracion: `Una silueta idéntica a ti, evocada por los dilemas del tono de ${autorLibro}, surge frente a ti imitando tu postura.`,
        opciones: [
          { texto: "Copiar exactamente sus movimientos de ataque.", esCorrecta: false, resultado: "El choque se repite en bucle hasta agotarte." },
          { texto: "Cambiar el ritmo de tu guardia de forma imprevisible.", esCorrecta: true, resultado: "Rompes el espejo y la figura se disuelve en bruma." },
          { texto: "Insultar a tu reflejo para mermar su moral.", esCorrecta: false, resultado: "Tu propio eco te devuelve el golpe con dureza." }
        ]
      },
      {
        tituloEncuentro: `💀 Guardián de las Catacumbas de "${tituloLibro}"`,
        narracion: `Desde las profundidades de piedra que evocan la ambientación de ${autorLibro} emerge un guardián anciano custodiando el paso.`,
        opciones: [
          { texto: "Golpear su armadura a ciegas.", esCorrecta: false, resultado: "Su coraza absorbe el golpe y su contraataque te desarma." },
          { texto: "Buscar una fisura en la piedra y golpear con precisión.", esCorrecta: true, resultado: "Tu golpe certero quiebra su defensa y el paso queda libre." },
          { texto: "Escapar corriendo sin mirar atrás.", esCorrecta: false, resultado: "Un proyectil te roza en la huida y pierdes ventaja." }
        ]
      },
      {
        tituloEncuentro: `👁️ La Mirada del Vigía en "${tituloLibro}"`,
        narracion: `Un vigía flotante que observa el calabozo bajo el aire denso de ${autorLibro} fija su atención sobre tus pasos.`,
        opciones: [
          { texto: "Mirar fijamente al vigía sin parpadear.", esCorrecta: false, resultado: "El esfuerzo visual te marea y pierdes concentración." },
          { texto: "Reflejar su haz con un fragmento de cristal pulido.", esCorrecta: true, resultado: "El reflejo desvía el haz y el vigía se aparta de tu ruta." },
          { texto: "Cerrar los ojos y caminar a tientas.", esCorrecta: false, resultado: "Tropiezas con los desniveles del suelo." }
        ]
      },
      {
        tituloEncuentro: `🗡️ Emboscada en el Pasaje de "${tituloLibro}"`,
        narracion: `Varios asaltantes surgidos de los callejones sombríos propios del tono de ${autorLibro} te cierran la salida.`,
        opciones: [
          { texto: "Ofrecerles todo tu oro de golpe.", esCorrecta: false, resultado: "Toman lo que ofreces y aun así intentan cerrarte el paso." },
          { texto: "Usar el terreno a tu favor para neutralizar al líder con astucia.", esCorrecta: true, resultado: "Con un movimiento táctico tomas la iniciativa y el camino se abre." },
          { texto: "Intentar abrirte paso a cabezazos.", esCorrecta: false, resultado: "Te superan en número y te dejan aturdido." }
        ]
      }
    ];
    return combates[Math.floor(Math.random() * combates.length)];
  } else {
    const acertijos = [
      {
        tituloEncuentro: `🔮 El Enigma del Oráculo en "${tituloLibro}"`,
        narracion: `Un custodio envuelto en runas te detiene ante un umbral y te propone una prueba de ingenio inspirada en la atmósfera de ${autorLibro}.`,
        opciones: [
          { texto: "Responder al azar sin detenerte a pensar.", esCorrecta: false, resultado: "El custodio niega con calma y una descarga arcana te fatiga." },
          { texto: "Observar la lógica interna del enigma y responder con mesura.", esCorrecta: true, resultado: "Tu respuesta atinada hace que las runas brillen y cedan el paso." },
          { texto: "Intentar sobornarlo con marcapáginas.", esCorrecta: false, resultado: "El custodio rechaza la ofrenda y mantiene cerrada la puerta." }
        ]
      },
      {
        tituloEncuentro: `📜 El Pergamino Sellado de "${tituloLibro}"`,
        narracion: `Un pergamino con tinta dorada y aire cercano al estilo de ${autorLibro} flota ante un cofre cerrado por tres sellos.`,
        opciones: [
          { texto: "Romper el sello a la fuerza.", esCorrecta: false, resultado: "El sello resiste y te devuelve un chispazo doloroso." },
          { texto: "Leer con atención los símbolos y elegir la clave coherente.", esCorrecta: true, resultado: "Los sellos ceden en orden y el cofre se abre suavemente." },
          { texto: "Inventar una contraseña sin relación con las pistas.", esCorrecta: false, resultado: "Los símbolos parpadean en rojo y reinician el mecanismo." }
        ]
      },
      {
        tituloEncuentro: `⏳ El Reloj de Arena del Umbral en "${tituloLibro}"`,
        narracion: `La arena suspende su caída en una sala que evoca la tensión de ${autorLibro}, y una voz te pide medir bien el momento.`,
        opciones: [
          { texto: "Apresurarte a actuar antes de que termine la frase.", esCorrecta: false, resultado: "La prisa te hace errar el paso y pierdes impulso." },
          { texto: "Esperar el equilibrio del instante y actuar con calma.", esCorrecta: true, resultado: "La arena vuelve a correr y el paso queda despejado." },
          { texto: "Golpear el reloj de arena.", esCorrecta: false, resultado: "El cristal vibra con fuerza y te aturde." }
        ]
      },
      {
        tituloEncuentro: `🗝️ Las Tres Llaves del Umbral en "${tituloLibro}"`,
        narracion: `Tres llaves reposan sobre un pedestal de piedra bajo la atmósfera de ${autorLibro}; solo una encaja sin activar el mecanismo defensivo.`,
        opciones: [
          { texto: "Tomar la llave más llamativa de inmediato.", esCorrecta: false, resultado: "Un resorte se activa y te obliga a retroceder." },
          { texto: "Examinar las muescas y elegir la que guarda proporción con la cerradura.", esCorrecta: true, resultado: "La llave gira con suavidad y la puerta se abre." },
          { texto: "Probar las tres llaves a toda prisa.", esCorrecta: false, resultado: "El cerrojo se bloquea momentáneamente por el intento brusco." }
        ]
      },
      {
        tituloEncuentro: `⚖️ La Balanza del Umbral en "${tituloLibro}"`,
        narracion: `Una balanza de bronce evalúa tu criterio frente a un dilema simbólico acorde con el tono de ${autorLibro}.`,
        opciones: [
          { texto: "Cargar el plato con peso innecesario.", esCorrecta: false, resultado: "La balanza se inclina en exceso y te rechaza." },
          { texto: "Buscar el equilibrio entre prudencia y decisión.", esCorrecta: true, resultado: "Los platos quedan a nivel y se revela el camino." },
          { texto: "Forzar la balanza con las manos.", esCorrecta: false, resultado: "El mecanismo rebota y te hace perder pie." }
        ]
      },
      {
        tituloEncuentro: `🌌 La Constelación del Salón en "${tituloLibro}"`,
        narracion: `Luces suspendidas en la bóveda dibujan un mapa celeste que evoca el aire de ${autorLibro} y exige seguir un rastro coherente.`,
        opciones: [
          { texto: "Unir puntos al azar sin patrón.", esCorrecta: false, resultado: "Las luces se apagan y te dejan a oscuras un instante." },
          { texto: "Seguir la secuencia continua de las estrellas más firmes.", esCorrecta: true, resultado: "El trazo se ilumina por completo y señala la salida." },
          { texto: "Ignorar la bóveda y avanzar sin rumbo.", esCorrecta: false, resultado: "Das un rodeo innecesario entre las columnas." }
        ]
      },
      {
        tituloEncuentro: `🎭 Las Tres Máscaras del Salón en "${tituloLibro}"`,
        narracion: `Tres máscaras talladas en madera y piedra custodian el pasillo bajo la sombra de ${autorLibro}, cada una con un gesto distinto.`,
        opciones: [
          { texto: "Elegir la máscara de expresión más exagerada.", esCorrecta: false, resultado: "La máscara emite un eco grave que te desorienta." },
          { texto: "Elegir la máscara serena que guarda coherencia con la prueba.", esCorrecta: true, resultado: "El gesto sereno abre el paso sin contratiempos." },
          { texto: "Arrancar la máscara del muro.", esCorrecta: false, resultado: "La piedra cede bruscamente y te hace trastabillar." }
        ]
      },
      {
        tituloEncuentro: `📚 El Pasillo de los Tomos en "${tituloLibro}"`,
        narracion: `Estanterías infinitas se alzan a ambos lados en una galería que recuerda el mundo de ${autorLibro}, con una sola senda despejada.`,
        opciones: [
          { texto: "Avanzar girando siempre al azar en cada cruce.", esCorrecta: false, resultado: "Pierdes tiempo volviendo sobre tus propios pasos." },
          { texto: "Seguir las señales constantes del pasillo principal.", esCorrecta: true, resultado: "Avanzas con claridad hasta el final de la galería." },
          { texto: "Sacar libros de los estantes para escalar.", esCorrecta: false, resultado: "Varios tomos caen y te obligan a apartarte." }
        ]
      },
      {
        tituloEncuentro: `🕯️ Las Tres Llamas del Umbral en "${tituloLibro}"`,
        narracion: `Tres candiles arden en silencio ante una reja de hierro bajo el tono de ${autorLibro}; solo uno mantiene una llama estable.`,
        opciones: [
          { texto: "Apagar los tres candiles de un soplido.", esCorrecta: false, resultado: "La sala queda en penumbra y pierdes la referencia." },
          { texto: "Resguardar la llama estable y avanzar con cuidado.", esCorrecta: true, resultado: "La luz firme ilumina la cerradura y el paso se abre." },
          { texto: "Tocar la llama con la mano descubierta.", esCorrecta: false, resultado: "El calor te obliga a retirar la mano de golpe." }
        ]
      },
      {
        tituloEncuentro: `🌊 El Estanque de los Ecos en "${tituloLibro}"`,
        narracion: `Un estanque quieto refleja ondas suaves en una estancia que evoca la atmósfera de ${autorLibro} y pide interpretar su calma.`,
        opciones: [
          { texto: "Agitar el agua con fuerza para ver el fondo.", esCorrecta: false, resultado: "Las ondas se enturbian y ocultan la senda." },
          { texto: "Esperar a que el agua recupere su calma y leer el reflejo.", esCorrecta: true, resultado: "El reflejo nítido muestra el sendero oculto." },
          { texto: "Beber del estanque sin comprobarlo.", esCorrecta: false, resultado: "El agua fría te produce un ligero mareo." }
        ]
      }
    ];
    return acertijos[Math.floor(Math.random() * acertijos.length)];
  }
}