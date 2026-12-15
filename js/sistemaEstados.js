// js/sistemaEstados.js
// Sistema de evaluación de Estados del Aventurero por puntuación de afinidad.
// Evalúa los 6 atributos de D&D, rasgos equipados, cicatrices activas y estilo de lectura.

function normalizarListaHuellas(entrada) {
  if (!entrada) return [];
  if (Array.isArray(entrada)) return entrada;
  if (typeof entrada === "object") {
    return Object.entries(entrada).map(([id, val]) =>
      typeof val === "object" && val !== null ? { id, ...val } : { id, nombre: id, valor: val }
    );
  }
  return [];
}

function crearEvaluadores(stats = {}, rasgosEquipados = [], cicatricesEquipadas = []) {
  const fue = Number(stats.fuerza ?? stats.FUE) || 0;
  const des = Number(stats.destreza ?? stats.DES) || 0;
  const con = Number(stats.constitucion ?? stats.CON) || 0;
  const int = Number(stats.inteligencia ?? stats.INT) || 0;
  const sab = Number(stats.sabiduria ?? stats.SAB) || 0;
  const car = Number(stats.carisma ?? stats.CAR) || 0;

  const rasgos = normalizarListaHuellas(rasgosEquipados);
  const cicatrices = normalizarListaHuellas(cicatricesEquipadas);

  const totalRasgos = rasgos.reduce(
    (acc, r) => acc + (Number(r?.contador ?? r?.acumulaciones ?? 1) || 1),
    0
  );
  const totalCicatrices = cicatrices.reduce(
    (acc, c) => acc + (Number(c?.contador ?? c?.acumulaciones ?? 1) || 1),
    0
  );

  const tieneId = (lista, idBuscado) =>
    lista.some((item) => String(item?.id || item || "").toLowerCase() === String(idBuscado).toLowerCase());

  const tienePalabraClave = (lista, keyword) =>
    lista.some((item) =>
      String(item?.nombre || item?.id || item?.genero || "")
        .toLowerCase()
        .includes(String(keyword).toLowerCase())
    );

  const sumaAtributos = fue + des + con + int + sab + car;

  return {
    fue,
    des,
    con,
    int,
    sab,
    car,
    rasgos,
    cicatrices,
    totalRasgos,
    totalCicatrices,
    sumaAtributos,
    tieneRasgoId: (id) => tieneId(rasgos, id),
    tieneCicatrizId: (id) => tieneId(cicatrices, id),
    tieneRasgoKw: (kw) => tienePalabraClave(rasgos, kw),
    tieneCicatrizKw: (kw) => tienePalabraClave(cicatrices, kw)
  };
}

function construirCatalogoEstados(ctx) {
  const {
    fue,
    des,
    con,
    int,
    sab,
    car,
    totalRasgos,
    totalCicatrices,
    sumaAtributos,
    tieneRasgoId,
    tieneCicatrizId,
    tieneRasgoKw,
    tieneCicatrizKw
  } = ctx;

  const maxPositivo = Math.max(fue, des, con, int, sab, car);
  const minNegativo = Math.min(fue, des, con, int, sab, car);
  const totalHuellas = totalRasgos + totalCicatrices;

  return [
    // =========================================================================
    // 1. ESCALONES DE PROGRESO Y EQUILIBRIO
    // =========================================================================
    {
      id: "novato_umbrales",
      categoria: "escalon",
      titulo: "Novato en los Umbrales",
      icono: "🌱",
      descripcion: "Acabas de cruzar las primeras páginas del Gremio. Cada tomo abre un sendero nuevo por descubrir.",
      claseCSS: "estado-escalon-inicial",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (sumaAtributos <= 6 && totalHuellas === 0) {
          pts += 12;
          motivos.push("Primeros pasos en el Gremio");
        } else if (sumaAtributos <= 14 && totalHuellas <= 3) {
          pts += 6;
          motivos.push("Experiencia incipiente");
        }
        return { pts, motivos };
      }
    },
    {
      id: "aventurero_equilibrado",
      categoria: "escalon",
      titulo: "Aventurero Equilibrado",
      icono: "⚔️",
      descripcion: "Tus atributos mantienen una armonía serena: respondes con temple tanto a la acción como a la reflexión.",
      claseCSS: "estado-equilibrado",
      scoreFn: () => {
        let pts = totalHuellas === 0 ? 2 : 0;
        const motivos = [];
        const dispersion = maxPositivo - minNegativo;

        if (dispersion <= 5 && sumaAtributos >= 6 && totalHuellas <= 2) {
          pts += 4;
          motivos.push("Atributos en armonía sin huellas dominantes");
        }
        if (maxPositivo < 9 && minNegativo > -6 && totalHuellas <= 1) {
          pts += 2;
          motivos.push("Sin extremos dominantes");
        }
        return { pts, motivos };
      }
    },
    {
      id: "veterano_caminos",
      categoria: "escalon",
      titulo: "Veterano de los Caminos",
      icono: "🧭",
      descripcion: "Has recorrido suficientes historias como para leer entre líneas y anticipar giros antes de que ocurran.",
      claseCSS: "estado-escalon-medio",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (sumaAtributos >= 24 && sumaAtributos < 55) {
          pts += 7;
          motivos.push("Bagaje consolidado");
        }
        if (totalRasgos >= 4) {
          pts += 4;
          motivos.push("Varios rasgos acumulados");
        }
        return { pts, motivos };
      }
    },
    {
      id: "soberano_paginas",
      categoria: "escalon",
      titulo: "Soberano de las Páginas",
      icono: "👑",
      descripcion: "Tu trayectoria resuena en los archivos del Gremio: dominas múltiples registros y dejas huella duradera.",
      claseCSS: "estado-legendario",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (sumaAtributos >= 55 || maxPositivo >= 18) {
          pts += 12;
          motivos.push("Dominio avanzado de atributos");
        }
        if (totalRasgos >= 8) {
          pts += 5;
          motivos.push("Amplio repertorio de rasgos");
        }
        return { pts, motivos };
      }
    },

    // =========================================================================
    // 2. AFINIDADES DE GÉNEROS Y VOCACIONES LITERARIAS
    // =========================================================================
    {
      id: "rastreador_sombras",
      categoria: "genero",
      titulo: "Rastreador de Sombras",
      icono: "🕵️",
      descripcion: "Buscas pistas ocultas, motivos ambiguos y verdades que nadie se atreve a pronunciar en voz alta.",
      claseCSS: "estado-misterio",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (int >= 8 && sab >= 8) {
          pts += 7;
          motivos.push("Perspicacia e intelecto agudos");
        }
        if (
          totalRasgos >= 2 &&
          (tieneRasgoKw("misterio") ||
            tieneRasgoKw("detective") ||
            tieneRasgoKw("noir") ||
            tieneRasgoKw("terror") ||
            tieneCicatrizId("hipervigilancia") ||
            tieneCicatrizId("mirada_suspicaz"))
        ) {
          pts += 7;
          motivos.push("Huellas de misterio/thriller acumuladas");
        }
        return { pts, motivos };
      }
    },
    {
      id: "viajero_estrellas",
      categoria: "genero",
      titulo: "Viajero de las Estrellas",
      icono: "🚀",
      descripcion: "Miras más allá de las fronteras conocidas, midiendo dilemas humanos frente a futuros y mundos posibles.",
      claseCSS: "estado-ciencia",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (int >= 9 && (des >= 6 || sab >= 6)) {
          pts += 7;
          motivos.push("Curiosidad analítica y exploradora");
        }
        if (
          totalRasgos >= 2 &&
          (tieneRasgoKw("ciencia") ||
            tieneRasgoKw("futur") ||
            tieneRasgoKw("prospectiv") ||
            tieneRasgoKw("cosmos"))
        ) {
          pts += 8;
          motivos.push("Afinidad con ciencia ficción consolidada");
        }
        return { pts, motivos };
      }
    },
    {
      id: "heraldo_reinos",
      categoria: "genero",
      titulo: "Heraldo de los Reinos",
      icono: "🐉",
      descripcion: "Sientes el peso de las antiguas profecías, las alianzas y las gestas épicas forjadas en mundos de fantasía.",
      claseCSS: "estado-fantasia",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (fue >= 8 && sab >= 7) {
          pts += 6;
          motivos.push("Fuerza y espíritu de gesta");
        }
        if (
          totalRasgos >= 2 &&
          (tieneRasgoKw("fantas") ||
            tieneRasgoKw("épica") ||
            tieneRasgoKw("epica") ||
            tieneRasgoKw("arcano") ||
            tieneRasgoKw("magia"))
        ) {
          pts += 8;
          motivos.push("Afinidad con fantasía/épica consolidada");
        }
        return { pts, motivos };
      }
    },
    {
      id: "cronista_tiempos",
      categoria: "genero",
      titulo: "Cronista de los Tiempos",
      icono: "📜",
      descripcion: "Conectas el presente con las crónicas pasadas, hallando patrones en imperios, cartas y memorias.",
      claseCSS: "estado-erudito",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (sab >= 8 && int >= 7) {
          pts += 7;
          motivos.push("Memoria histórica y criterio");
        }
        if (
          totalRasgos >= 2 &&
          (tieneRasgoKw("histori") ||
            tieneRasgoKw("crónic") ||
            tieneRasgoKw("cronic") ||
            tieneRasgoKw("erudit") ||
            tieneRasgoKw("ensayo"))
        ) {
          pts += 8;
          motivos.push("Huellas históricas o de ensayo acumuladas");
        }
        return { pts, motivos };
      }
    },
    {
      id: "voz_corte",
      categoria: "genero",
      titulo: "Voz de la Corte",
      icono: "🎭",
      descripcion: "Comprendes los matices del deseo, el orgullo y el vínculo humano como nadie en el salón de debates.",
      claseCSS: "estado-carisma",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (car >= 8 && sab >= 6) {
          pts += 7;
          motivos.push("Elocuencia y tacto social");
        }
        if (
          totalRasgos >= 2 &&
          (tieneRasgoKw("romance") ||
            tieneRasgoKw("drama") ||
            tieneRasgoKw("poét") ||
            tieneRasgoKw("poet") ||
            tieneRasgoKw("sensibilidad"))
        ) {
          pts += 7;
          motivos.push("Rasgos líricos o dramáticos acumulados");
        }
        return { pts, motivos };
      }
    },

    // =========================================================================
    // 3. CONTRASTES, SINERGIAS Y ARQUETIPOS ESPECIALES
    // =========================================================================
    {
      id: "paralisis_elegido",
      categoria: "contraste",
      titulo: "Parálisis del Elegido",
      icono: "⏳",
      descripcion: "Aguardas una señal decisiva o sopesas demasiados matices antes de dar el siguiente paso.",
      claseCSS: "estado-paralisis",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (
          (tieneCicatrizId("espera_de_destino") || tieneCicatrizId("paralisis_decision")) &&
          totalCicatrices >= 2
        ) {
          pts += 12;
          motivos.push("Cicatriz de duda o espera arraigada");
        }
        if (sab >= 10 && fue <= 1) {
          pts += 4;
          motivos.push("Mucha contemplación frente a poca acción");
        }
        return { pts, motivos };
      }
    },
    {
      id: "centinela_paranoico",
      categoria: "contraste",
      titulo: "Centinela Paranoico",
      icono: "👁️",
      descripcion: "Vigilas cada sombra y cada palabra a doble filo. Descansar te cuesta más que mantener la guardia.",
      claseCSS: "estado-alerta",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (
          (tieneCicatrizId("hipervigilancia") || tieneCicatrizId("mirada_suspicaz")) &&
          totalCicatrices >= 2
        ) {
          pts += 11;
          motivos.push("Cicatriz de alerta sostenida");
        }
        if (des >= 9 && car <= -4) {
          pts += 4;
          motivos.push("Reflejos afilados y recelo social");
        }
        return { pts, motivos };
      }
    },
    {
      id: "bestia_indomita",
      categoria: "contraste",
      titulo: "Bestia Indómita",
      icono: "🧌",
      descripcion: "Empuje directo y sin rodeos: prefieres abrirte paso de frente antes que enredarte en discursos.",
      claseCSS: "estado-bestia",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (fue >= 12 && (sab <= -5 || int <= -5)) {
          pts += 11;
          motivos.push("Fuerza muy alta con fuerte contraste en INT/SAB");
        } else if (fue >= 10 && int <= -2 && totalHuellas >= 3) {
          pts += 6;
          motivos.push("Impulso físico marcado por encima del análisis");
        }
        return { pts, motivos };
      }
    },
    {
      id: "erudito_frio",
      categoria: "contraste",
      titulo: "Erudito Frío",
      icono: "📐",
      descripcion: "Analizas cada argumento con precisión quirúrgica, manteniendo distancia emocional ante el tumulto.",
      claseCSS: "estado-erudito",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (int >= 12 && car <= -5) {
          pts += 11;
          motivos.push("Alta inteligencia y marcado bajo carisma");
        } else if (int >= 10 && car <= -2 && totalHuellas >= 3) {
          pts += 5;
          motivos.push("Lógica afilada y reserva social");
        }
        return { pts, motivos };
      }
    },
    {
      id: "teorico_extraviado",
      categoria: "contraste",
      titulo: "Teórico Extraviado",
      icono: "🌀",
      descripcion: "Habitas sistemas complejos y grandes ideas, aunque a veces pierdes el hilo de lo más inmediato.",
      claseCSS: "estado-loco",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (int >= 12 && (sab <= -6 || (tieneCicatrizId("crisis_existencial") && totalCicatrices >= 2))) {
          pts += 12;
          motivos.push("Abstracción intensa o crisis existencial");
        }
        if ((tieneCicatrizKw("existencial") || tieneCicatrizKw("niebla")) && totalCicatrices >= 2) {
          pts += 6;
          motivos.push("Cicatriz de desorientación acumulada");
        }
        return { pts, motivos };
      }
    },
    {
      id: "poeta_mistico",
      categoria: "contraste",
      titulo: "Poeta Místico",
      icono: "🥀",
      descripcion: "Transformas la melancolía, el asombro y la fragilidad en imágenes que permanecen grabadas.",
      claseCSS: "estado-romantico",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (car >= 10 && sab >= 10) {
          pts += 9;
          motivos.push("Sensibilidad y carisma muy elevados");
        }
        if (totalRasgos >= 3 && (tieneRasgoKw("poét") || tieneRasgoKw("poet") || tieneRasgoKw("sensibilidad"))) {
          pts += 6;
          motivos.push("Rasgo lírico o sensible consolidado");
        }
        return { pts, motivos };
      }
    },
    {
      id: "baluarte_inquebrantable",
      categoria: "contraste",
      titulo: "Baluarte Inquebrantable",
      icono: "🛡️",
      descripcion: "Resistes tiradas largas y pruebas duras sin ceder terreno; los demás se apoyan en tu firmeza.",
      claseCSS: "estado-tanque",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (con >= 12 && (fue >= 10 || (tieneRasgoId("resiliencia_leyenda") && totalRasgos >= 3))) {
          pts += 11;
          motivos.push("Alta constitución y resistencia probada");
        } else if (con >= 10 && fue >= 8 && totalHuellas >= 3) {
          pts += 6;
          motivos.push("Sólida resistencia física y anímica");
        }
        return { pts, motivos };
      }
    },
    {
      id: "heroe_cicatrices_doradas",
      categoria: "contraste",
      titulo: "Héroe de Cicatrices Doradas",
      icono: "✨",
      descripcion: "A pesar de las heridas del camino, sigues avanzando con determinación y lustre propio.",
      claseCSS: "estado-contraste-dorado",
      scoreFn: () => {
        let pts = 0;
        const motivos = [];
        if (totalCicatrices >= 4 && (maxPositivo >= 11 || totalRasgos >= 6)) {
          pts += 10;
          motivos.push("Cicatrices profundas compensadas por trayectoria");
        }
        return { pts, motivos };
      }
    },

    // =========================================================================
    // 4. MATICES DE ATRIBUTO DOMINANTE (POSITIVO Y NEGATIVO)
    // =========================================================================
    {
      id: "titan_voluntad",
      categoria: "atributo",
      titulo: "Titán de Voluntad",
      icono: "🔥",
      descripcion: "Tu empuje y determinación se hacen notar en cada desafío que decides encarar.",
      claseCSS: "estado-extremo-alto",
      scoreFn: () =>
        fue === maxPositivo && fue >= 11
          ? { pts: 8, motivos: ["Fuerza como atributo dominante"] }
          : { pts: 0, motivos: [] }
    },
    {
      id: "reflejo_relampago",
      categoria: "atributo",
      titulo: "Reflejo Relámpago",
      icono: "⚡",
      descripcion: "Reaccionas con rapidez y soltura ante cambios bruscos o giros inesperados.",
      claseCSS: "estado-extremo-alto",
      scoreFn: () =>
        des === maxPositivo && des >= 11
          ? { pts: 8, motivos: ["Destreza como atributo dominante"] }
          : { pts: 0, motivos: [] }
    },
    {
      id: "fortaleza_eterna",
      categoria: "atributo",
      titulo: "Fortaleza Eterna",
      icono: "🩺",
      descripcion: "Aguantas el ritmo sostenido de largas lecturas y campañas sin perder el pulso.",
      claseCSS: "estado-extremo-alto",
      scoreFn: () =>
        con === maxPositivo && con >= 11
          ? { pts: 8, motivos: ["Constitución como atributo dominante"] }
          : { pts: 0, motivos: [] }
    },
    {
      id: "mente_omnisciente",
      categoria: "atributo",
      titulo: "Mente Omnisciente",
      icono: "🧠",
      descripcion: "Enlazas conceptos, tramas y detalles con notable agudeza intelectual.",
      claseCSS: "estado-extremo-alto",
      scoreFn: () =>
        int === maxPositivo && int >= 11
          ? { pts: 8, motivos: ["Inteligencia como atributo dominante"] }
          : { pts: 0, motivos: [] }
    },
    {
      id: "oraculo_perspicaz",
      categoria: "atributo",
      titulo: "Oráculo Perspicaz",
      icono: "🔮",
      descripcion: "Captas intuiciones, simbolismos y motivaciones ocultas con facilidad.",
      claseCSS: "estado-extremo-alto",
      scoreFn: () =>
        sab === maxPositivo && sab >= 11
          ? { pts: 8, motivos: ["Sabiduría como atributo dominante"] }
          : { pts: 0, motivos: [] }
    },
    {
      id: "musa_magnetica",
      categoria: "atributo",
      titulo: "Musa Magnética",
      icono: "🌟",
      descripcion: "Tu presencia y tono despiertan interés, complicidad o debate allí donde participas.",
      claseCSS: "estado-extremo-alto",
      scoreFn: () =>
        car === maxPositivo && car >= 11
          ? { pts: 8, motivos: ["Carisma como atributo dominante"] }
          : { pts: 0, motivos: [] }
    },
    {
      id: "sombra_aislada",
      categoria: "atributo",
      titulo: "Sombra Aislada",
      icono: "👤",
      descripcion: "Prefieres observar desde la penumbra y medir tus palabras antes de intervenir.",
      claseCSS: "estado-extremo-bajo",
      scoreFn: () =>
        car === minNegativo && car <= -7
          ? { pts: 7, motivos: ["Carisma muy bajo o retraído"] }
          : { pts: 0, motivos: [] }
    },
    {
      id: "pulso_agotado",
      categoria: "atributo",
      titulo: "Pulso Agotado",
      icono: "🪫",
      descripcion: "El peso de la travesía ha mermado tu empuje; hoy avanzas con cautela midiendo cada paso.",
      claseCSS: "estado-extremo-bajo",
      scoreFn: () =>
        fue === minNegativo && fue <= -7
          ? { pts: 7, motivos: ["Fuerza muy baja o agotada"] }
          : { pts: 0, motivos: [] }
    },
    {
      id: "paso_torpe",
      categoria: "atributo",
      titulo: "Paso Torpe",
      icono: "🦶",
      descripcion: "La mente va por delante del cuerpo y los reflejos responden a contratiempo.",
      claseCSS: "estado-extremo-bajo",
      scoreFn: () =>
        des === minNegativo && des <= -7
          ? { pts: 7, motivos: ["Destreza muy baja o desajustada"] }
          : { pts: 0, motivos: [] }
    },
    {
      id: "cuerpo_exhausto",
      categoria: "atributo",
      titulo: "Cuerpo Exhausto",
      icono: "🥀",
      descripcion: "La fatiga acumulada pasa factura y exige respiro antes de afrontar nuevas pruebas.",
      claseCSS: "estado-extremo-bajo",
      scoreFn: () =>
        con === minNegativo && con <= -7
          ? { pts: 7, motivos: ["Constitución muy baja o fatigada"] }
          : { pts: 0, motivos: [] }
    },
    {
      id: "bruma_mente",
      categoria: "atributo",
      titulo: "Bruma en la Mente",
      icono: "🌫️",
      descripcion: "Las ideas y los hilos argumentales cuesta atarlos; el ruido pesa más que la claridad.",
      claseCSS: "estado-extremo-bajo",
      scoreFn: () =>
        int === minNegativo && int <= -7
          ? { pts: 7, motivos: ["Inteligencia muy baja o saturada"] }
          : { pts: 0, motivos: [] }
    },
    {
      id: "juicio_cegado",
      categoria: "atributo",
      titulo: "Juicio Cegado",
      icono: "🙈",
      descripcion: "La intuición y el discernimiento se nublan, haciendo más fácil pasar por alto las señales.",
      claseCSS: "estado-extremo-bajo",
      scoreFn: () =>
        sab === minNegativo && sab <= -7
          ? { pts: 7, motivos: ["Sabiduría muy baja o nublada"] }
          : { pts: 0, motivos: [] }
    }
  ];
}

/**
 * Calcula el estado actual del aventurero mediante puntuación por afinidad.
 * @param {object} stats - Atributos del aventurero.
 * @param {array|object} rasgosEquipados - Rasgos activos.
 * @param {array|object} cicatricesEquipadas - Cicatrices activas.
 * @param {object} opciones - Opciones adicionales ({ semillaVariacion: string|number }).
 */
export function calcularEstadoAventurero(
  stats = {},
  rasgosEquipados = [],
  cicatricesEquipadas = [],
  opciones = {}
) {
  const ctx = crearEvaluadores(stats, rasgosEquipados, cicatricesEquipadas);
  const catalogo = construirCatalogoEstados(ctx);
  const semilla = String(opciones.semillaVariacion ?? "");

  const candidatos = catalogo
    .map((estado) => {
      const { pts, motivos } = estado.scoreFn();
      const hash = Array.from(`${estado.id}:${semilla}`).reduce(
        (acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 50,
        0
      );
      const puntuacionTotal = pts + hash / 100;

      return {
        ...estado,
        ptsBase: pts,
        puntuacion: puntuacionTotal,
        motivos
      };
    })
    .filter((item) => item.ptsBase > 0)
    .sort((a, b) => b.puntuacion - a.puntuacion);

  const ganador =
    candidatos[0] || {
      id: "aventurero_equilibrado",
      categoria: "escalon",
      titulo: "Aventurero Equilibrado",
      icono: "⚔️",
      descripcion: "Tus atributos mantienen una armonía serena: respondes con temple tanto a la acción como a la reflexión.",
      claseCSS: "estado-equilibrado",
      ptsBase: 1,
      puntuacion: 1,
      motivos: ["Estado base equilibrado"]
    };

  return {
    id: ganador.id,
    categoria: ganador.categoria,
    titulo: ganador.titulo,
    icono: ganador.icono,
    descripcion: ganador.descripcion,
    claseCSS: ganador.claseCSS,
    puntuacion: ganador.ptsBase,
    motivos: ganador.motivos
  };
}