// js/objetosData.js

export const BANCO_OBJETOS_MAGICOS = [
  {
    id: "pluma_cuervo_tinta_eterna",
    nombre: "Pluma de Cuervo de Tinta Eterna",
    titulo: "Pluma de Cuervo de Tinta Eterna",
    descripcion: "Su punta nunca se seca y traza cada línea con claridad en el pergamino.",
    efecto: "+1 Inteligencia · +15 Prestigio al completar lecturas",
    icono: "✒️",
    rareza: "Común",
    tipo: "pasivo",
    efectos: { inteligencia: 1, prestigioBonus: 15 }
  },
  {
    id: "monoculo_mundos_perdidos",
    nombre: "Monóculo de los Mundos Perdidos",
    titulo: "Monóculo de los Mundos Perdidos",
    descripcion: "Revela engranajes ocultos y realidades alternas entre líneas de Ciencia Ficción.",
    efecto: "+1 Sabiduría · +20 Prestigio y +10 XP en Ciencia Ficción",
    icono: "🧐",
    rareza: "Rara",
    tipo: "pasivo",
    efectos: {
      sabiduria: 1,
      prestigioBonus: 20,
      xpBonus: 10,
      generos: ["ciencia ficcion", "ciencia ficción"]
    }
  },
  {
    id: "colgante_lagrima_dragon",
    nombre: "Colgante de Lágrima de Dragón",
    titulo: "Colgante de Lágrima de Dragón",
    descripcion: "Cristal cálido que resiste el frío de las mazmorras y las sombras de Fantasía.",
    efecto: "+1 Constitución · +25 Prestigio en Fantasía",
    icono: "💎",
    rareza: "Épica",
    tipo: "pasivo",
    efectos: {
      constitucion: 1,
      prestigioBonus: 25,
      generos: ["fantasia", "fantasía"]
    }
  },
  {
    id: "taza_cafe_taberna",
    nombre: "Taza de Café Humeante de la Taberna",
    titulo: "Taza de Café Humeante de la Taberna",
    descripcion: "Aroma tostado que despeja la mente en las veladas largas junto al fuego.",
    efecto: "-1 Fatiga · +1 Constitución · +1 Marcapáginas al terminar",
    icono: "☕",
    rareza: "Común",
    tipo: "pasivo",
    efectos: { fatiga: -1, constitucion: 1, marcapaginasBonus: 1 }
  },
  {
    id: "grimorio_paginas_infinitas",
    nombre: "Grimorio de Páginas Infinitas",
    titulo: "Grimorio de Páginas Infinitas",
    descripcion: "Un tomo descomunal que recompensa a quienes aguantan obras extensas.",
    efecto: "+2 Sabiduría · +60 Prestigio y +25 XP en libros de 500+ págs.",
    icono: "📖",
    rareza: "Legendaria",
    tipo: "pasivo",
    efectos: {
      sabiduria: 2,
      prestigioBonus: 60,
      xpBonus: 25,
      paginasMinimas: 500
    }
  },
  {
    id: "taza_cafe",
    nombre: "Taza de Café Mágico",
    titulo: "Taza de Café Mágico",
    descripcion: "Cada sorbo aviva el impulso de leer un capítulo más.",
    efecto: "+1 Mente · Multiplicador XP x1.1",
    icono: "🍵",
    rareza: "Común",
    tipo: "pasivo",
    efectos: { mente: 1, multiplicadorXp: 1.1 }
  },
  {
    id: "pluma_fenix",
    nombre: "Pluma de Fénix",
    titulo: "Pluma de Fénix",
    descripcion: "Arde con un brillo dorado cada vez que cierras una hazaña literaria.",
    efecto: "+1 Carisma · Multiplicador Prestigio x1.5",
    icono: "🪶",
    rareza: "Rara",
    tipo: "pasivo",
    duracion: 7,
    efectos: { carisma: 1, multiplicadorPrestigio: 1.5 }
  },
  {
    id: "marca_dragon",
    nombre: "Marcapáginas del Dragón",
    titulo: "Marcapáginas del Dragón",
    descripcion: "Lámina forjada con escamas grabadas que guarda tu lugar con celo.",
    efecto: "+1 Fuerza · +2 Marcapáginas y +30 Prestigio",
    icono: "🐉",
    rareza: "Rara",
    tipo: "pasivo",
    efectos: { fuerza: 1, marcapaginasBonus: 2, prestigioBonus: 30 }
  },
  {
    id: "lupa_detective",
    nombre: "Lupa de Detective",
    titulo: "Lupa de Detective",
    descripcion: "Cristal de aumento que saca a la luz pistas ocultas en Novela Negra.",
    efecto: "+2 Inteligencia · +25 Prestigio y +15 XP en Novela Negra",
    icono: "🔍",
    rareza: "Rara",
    tipo: "pasivo",
    efectos: {
      inteligencia: 2,
      prestigioBonus: 25,
      xpBonus: 15,
      generos: ["novela negra", "misterio"]
    }
  },
  {
    id: "amuleto_suerte",
    nombre: "Amuleto de la Suerte",
    titulo: "Amuleto de la Suerte",
    descripcion: "Pequeño talismán de latón que inclina la balanza de los dados.",
    efecto: "+2 Suerte · +15 XP y +15 Prestigio",
    icono: "🧿",
    rareza: "Rara",
    tipo: "pasivo",
    efectos: { suerte: 2, xpBonus: 15, prestigioBonus: 15 }
  },
  {
    id: "capa_invisibilidad",
    nombre: "Capa de Invisibilidad",
    titulo: "Capa de Invisibilidad",
    descripcion: "Tejido sutil que te permite fundirte entre las sombras de la biblioteca.",
    efecto: "+2 Destreza · Multiplicador XP x1.2",
    icono: "🧥",
    rareza: "Legendaria",
    tipo: "pasivo",
    efectos: { destreza: 2, multiplicadorXp: 1.2 }
  },
  {
    id: "grimorio_eterno",
    nombre: "Grimorio Eterno",
    titulo: "Grimorio Eterno",
    descripcion: "Resuena con los ecos del Cónclave en cada misión oficial.",
    efecto: "+2 Sabiduría · Multiplicador XP x1.5 en Retos",
    icono: "📕",
    rareza: "Legendaria",
    tipo: "pasivo",
    efectos: { sabiduria: 2, multiplicadorXp: 1.5, soloRetos: true }
  },
  {
    id: "pipa_bilbo",
    nombre: "La Pipa de Bilbo",
    titulo: "La Pipa de Bilbo",
    descripcion: "Expulsa anillos de humo serenos que invitan a la meditación.",
    efecto: "+2 Mente · +1 Sabiduría · -1 Fatiga",
    icono: "🚬",
    rareza: "Legendaria",
    tipo: "pasivo",
    efectos: { mente: 2, sabiduria: 1, fatiga: -1 }
  },
  {
    id: "tintero_abismo",
    nombre: "Tintero del Abismo",
    titulo: "Tintero del Abismo",
    descripcion: "Tinta negra profunda donde parecen agitarse sombras de Terror.",
    efecto: "+1 Mente · +25 Prestigio y +15 XP en Terror",
    icono: "🖋️",
    rareza: "Rara",
    tipo: "pasivo",
    efectos: {
      mente: 1,
      prestigioBonus: 25,
      xpBonus: 15,
      generos: ["terror"]
    }
  },
  {
    id: "sello_cera_real",
    nombre: "Sello de Cera del Archivero",
    titulo: "Sello de Cera del Archivero",
    descripcion: "Estampa el aval oficial del Gremio sobre cada lectura completada.",
    efecto: "+1 Carisma · +20 Prestigio en Retos",
    icono: "🕯️",
    rareza: "Común",
    tipo: "pasivo",
    efectos: { carisma: 1, prestigioBonus: 20, soloRetos: true }
  },
  {
    id: "brujula_cronica",
    nombre: "Brújula de la Crónica",
    titulo: "Brújula de la Crónica",
    descripcion: "Su aguja señala épocas remotas, tratados antiguos y reinos perdidos.",
    efecto: "+1 Sabiduría · +25 Prestigio en Histórica y Biografía",
    icono: "🧭",
    rareza: "Rara",
    tipo: "pasivo",
    efectos: {
      sabiduria: 1,
      prestigioBonus: 25,
      generos: ["historica", "histórica", "biografia", "biografía"]
    }
  },
  {
    id: "reloj_arena_versos",
    nombre: "Reloj de Arena de los Versos",
    titulo: "Reloj de Arena de los Versos",
    descripcion: "La arena cae al compás de una métrica invisible y pausada.",
    efecto: "+1 Corazón · +1 Sabiduría · +15 XP en Poesía",
    icono: "⏳",
    rareza: "Rara",
    tipo: "pasivo",
    efectos: {
      corazon: 1,
      sabiduria: 1,
      xpBonus: 15,
      generos: ["poesia", "poesía"]
    }
  },
  {
    id: "anillo_promesa_tinta",
    nombre: "Anillo de la Promesa en Tinta",
    titulo: "Anillo de la Promesa en Tinta",
    descripcion: "Alianza grabada con versos breves que avivan la sensibilidad afectiva.",
    efecto: "+2 Corazón · +20 Prestigio en Romance",
    icono: "💍",
    rareza: "Rara",
    tipo: "pasivo",
    efectos: {
      corazon: 2,
      prestigioBonus: 20,
      generos: ["romance"]
    }
  },
  {
    id: "astrolabio_razon",
    nombre: "Astrolabio de la Razón",
    titulo: "Astrolabio de la Razón",
    descripcion: "Anillos de bronce que alinean premisas y conclusiones con precisión.",
    efecto: "+2 Inteligencia · +20 XP en Filosofía y Ensayo",
    icono: "🔭",
    rareza: "Épica",
    tipo: "pasivo",
    efectos: {
      inteligencia: 2,
      xpBonus: 20,
      generos: ["filosofia", "filosofía", "ensayo"]
    }
  },
  {
    id: "cinta_seda_marcapaginas",
    nombre: "Cinta de Seda Carmesí",
    titulo: "Cinta de Seda Carmesí",
    descripcion: "Cinta tejida a mano que facilita saltar entre notas y capítulos.",
    efecto: "+1 Destreza · +1 Marcapáginas",
    icono: "🎀",
    rareza: "Común",
    tipo: "pasivo",
    efectos: { destreza: 1, marcapaginasBonus: 1 }
  },
  {
    id: "farol_lectura_nocturna",
    nombre: "Farol de Guardia Nocturna",
    titulo: "Farol de Guardia Nocturna",
    descripcion: "Proyecta un halo cálido sobre la página sin molestar a quienes duermen.",
    efecto: "+1 Constitución · -1 Fatiga · +10 XP",
    icono: "🏮",
    rareza: "Común",
    tipo: "pasivo",
    efectos: { constitucion: 1, fatiga: -1, xpBonus: 10 }
  },
  {
    id: "llave_boveda_secreta",
    nombre: "Llave de la Bóveda Oculta",
    titulo: "Llave de la Bóveda Oculta",
    descripcion: "Abre los cajones más recónditos donde descansan los tomos raros.",
    efecto: "+1 Suerte · +2 Marcapáginas en Retos",
    icono: "🗝️",
    rareza: "Épica",
    tipo: "pasivo",
    efectos: { suerte: 1, marcapaginasBonus: 2, soloRetos: true }
  },
  {
    id: "pergamino_ecos_antiguos",
    nombre: "Pergamino de los Ecos Antiguos",
    titulo: "Pergamino de los Ecos Antiguos",
    descripcion: "Sus bordes amarillentos conservan anotaciones de lectores centenarios.",
    efecto: "+1 Sabiduría · +20 Prestigio",
    icono: "📜",
    rareza: "Común",
    tipo: "pasivo",
    efectos: { sabiduria: 1, prestigioBonus: 20 }
  },
  {
    id: "diapason_ritmo",
    nombre: "Diapasón de la Cadencia",
    titulo: "Diapasón de la Cadencia",
    descripcion: "Vibra suavemente cuando la prosa alcanza un ritmo memorable.",
    efecto: "+1 Corazón · +1 Destreza · +10 Prestigio",
    icono: "🎶",
    rareza: "Común",
    tipo: "pasivo",
    efectos: { corazon: 1, destreza: 1, prestigioBonus: 10 }
  },
  {
    id: "escudo_encuadernacion",
    nombre: "Cubierta Acorazada de Roble",
    titulo: "Cubierta Acorazada de Roble",
    descripcion: "Tablas de madera reforzada que protegen el lomo de cualquier golpe.",
    efecto: "+2 Constitución · +1 Fuerza",
    icono: "🛡️",
    rareza: "Rara",
    tipo: "pasivo",
    efectos: { constitucion: 2, fuerza: 1 }
  },
  {
    id: "espejo_de_tinta",
    nombre: "Espejo de Tinta Azogada",
    titulo: "Espejo de Tinta Azogada",
    descripcion: "Refleja cómo cada historia transforma la mirada de quien la lee.",
    efecto: "+1 Mente · +1 Carisma · +15 XP",
    icono: "🪞",
    rareza: "Rara",
    tipo: "pasivo",
    efectos: { mente: 1, carisma: 1, xpBonus: 15 }
  },
  {
    id: "daga_abrecartas",
    nombre: "Abrecartas de Acero Valyrio",
    titulo: "Abrecartas de Acero Valyrio",
    descripcion: "Corta las hojas aún unidas de un pliego nuevo con un filo impecable.",
    efecto: "+1 Destreza · +15 Prestigio · +1 Marcapáginas",
    icono: "🗡️",
    rareza: "Rara",
    tipo: "pasivo",
    efectos: { destreza: 1, prestigioBonus: 15, marcapaginasBonus: 1 }
  },
  {
    id: "brazalete_cronista",
    nombre: "Brazalete del Cronista Mayor",
    titulo: "Brazalete del Cronista Mayor",
    descripcion: "Lleva grabados los emblemas de las grandes campañas del Gremio.",
    efecto: "+1 Fuerza · +1 Carisma · +35 Prestigio",
    icono: "🦾",
    rareza: "Épica",
    tipo: "pasivo",
    efectos: { fuerza: 1, carisma: 1, prestigioBonus: 35 }
  },
  {
    id: "corona_laurel_tinta",
    nombre: "Corona de Laurel y Tinta",
    titulo: "Corona de Laurel y Tinta",
    descripcion: "Ciñe la frente con hojas secas entrelazadas con hilos dorados.",
    efecto: "+2 Carisma · +1 Sabiduría · Multiplicador Prestigio x1.25",
    icono: "👑",
    rareza: "Legendaria",
    tipo: "pasivo",
    efectos: { carisma: 2, sabiduria: 1, multiplicadorPrestigio: 1.25 }
  },
  {
    id: "relicario_gran_biblioteca",
    nombre: "Relicario de la Gran Biblioteca",
    titulo: "Relicario de la Gran Biblioteca",
    descripcion: "Guarda una mota de polvo luminoso procedente del archivo central.",
    efecto: "+2 Inteligencia · +2 Sabiduría · +40 Prestigio y +20 XP",
    icono: "🏛️",
    rareza: "Legendaria",
    tipo: "pasivo",
    efectos: {
      inteligencia: 2,
      sabiduria: 2,
      prestigioBonus: 40,
      xpBonus: 20
    }
  }
];

export const BANCO_SEGUIDORES = [
  {
    id: "bartholomew_buho",
    nombre: "Bartholomew, el Búho Bibliotecario",
    titulo: "Bartholomew, el Búho Bibliotecario",
    descripcion: "Vigila los estantes altos y revisa que cada obra vuelva a su sitio.",
    frase: "Hoo... Menos mal que este tomo tenía un índice decente.",
    frasesFinalLectura: [
      "Hoo... Menos mal que este tomo tenía un índice decente.",
      "Un buen índice ahorra horas de vuelo entre estanterías."
    ],
    icono: "🦉",
    rareza: "Común",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { sabiduria: 1, inteligencia: 1, prestigioBonus: 15 }
  },
  {
    id: "ignis_diablillo",
    nombre: "Ignis, el Pequeño Diablillo de la Biblioteca",
    titulo: "Ignis, el Pequeño Diablillo de la Biblioteca",
    descripcion: "Chispa traviesa que revolotea entre lomos antiguos sin quemar ninguno.",
    frase: "¡Ji, ji! El lomo de este libro crujía deliciosamente al cerrarse.",
    frasesFinalLectura: [
      "¡Ji, ji! El lomo de este libro crujía deliciosamente al cerrarse.",
      "¡Qué buen calor desprende una lectura bien terminada!"
    ],
    icono: "🔥",
    rareza: "Común",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { destreza: 1, mente: 1, xpBonus: 10 }
  },
  {
    id: "lyra_cronista",
    nombre: "Lyra, la Aprendiza de Cronista",
    titulo: "Lyra, la Aprendiza de Cronista",
    descripcion: "Anota cada capítulo y cada giro digno de memoria en su cuaderno.",
    frase: "¡Anotado en los registros del Gremio! ¿Cuál será nuestra próxima aventura?",
    frasesFinalLectura: [
      "¡Anotado en los registros del Gremio! ¿Cuál será nuestra próxima aventura?",
      "Cada página leída es una línea más en la historia del Cónclave."
    ],
    icono: "📜",
    rareza: "Común",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { inteligencia: 1, carisma: 1, marcapaginasBonus: 1 }
  },
  {
    id: "sir_pounce_gato",
    nombre: "Sir Pounce, el Gato Errante del Cónclave",
    titulo: "Sir Pounce, el Gato Errante del Cónclave",
    descripcion: "Felino de paso silencioso que reclama la mejor esquina de la mesa.",
    frase: "Prrr... Dormir encima de este libro abierto ha mejorado mi sabiduría.",
    frasesFinalLectura: [
      "Prrr... Dormir encima de este libro abierto ha mejorado mi sabiduría.",
      "Miau. He aprobado el ritmo de esta lectura."
    ],
    icono: "🐱",
    rareza: "Común",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { suerte: 1, constitucion: 1, prestigioBonus: 10 }
  },
  {
    id: "orangutan",
    nombre: "Mascota: Orangután Asesino",
    titulo: "Mascota: Orangután Asesino",
    descripcion: "Presencia imponente de la calle Morgue con instinto arrollador.",
    frase: "¡Uh uh uhhhhh!",
    frasesFinalLectura: ["¡Uh uh uhhhhh!"],
    icono: "🦧",
    rareza: "Rara",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { fuerza: 3, prestigioBonus: 40 }
  },
  {
    id: "t_rex",
    nombre: "Mascota: T-Rex Simpático",
    titulo: "Mascota: T-Rex Simpático",
    descripcion: "Un compañero prehistórico enorme pero sorprendentemente atento.",
    frase: "Grrrrrrrrrrrrr",
    frasesFinalLectura: [
      "Grrrrrrrrrrrrr",
      "Sniff...",
      "Woooooooooooo",
      "Burrrrrrrrrrrr"
    ],
    icono: "🦖",
    rareza: "Rara",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { fuerza: 3, constitucion: 1, prestigioBonus: 40 }
  },
  {
    id: "racoon",
    nombre: "Mascota: Rocket Raccoon",
    titulo: "Mascota: Rocket Raccoon",
    descripcion: "Ingenioso, deslenguado y siempre listo para improvisar un plan.",
    frase: "¡Nosotros somos los malditos Guardianes de la Galaxia!",
    frasesFinalLectura: [
      "¡Nosotros somos los malditos Guardianes de la Galaxia!",
      "¡NO SOY UN MAPACHE!",
      "¡Necesito el ojo de ese tipo!"
    ],
    icono: "🦝",
    rareza: "Rara",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { destreza: 2, fuerza: 1, xpBonus: 20 }
  },
  {
    id: "robot",
    nombre: "Mascota: Maximus Prime",
    titulo: "Mascota: Maximus Prime",
    descripcion: "Coloso metálico de voz grave y sentido solemne del deber.",
    frase: "¡Soy Maximus Prime!",
    frasesFinalLectura: [
      "¡Soy Maximus Prime!",
      "¡Ch-ch-ch-ch-ch-k-k-k!",
      "Autobots, ¡avancen!",
      "El destino rara vez nos llama en el momento que elegimos."
    ],
    icono: "🤖",
    rareza: "Rara",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { fuerza: 2, constitucion: 2, prestigioBonus: 35 }
  },
  {
    id: "vampiro",
    nombre: "Seguidor: Drácula",
    titulo: "Seguidor: Drácula",
    descripcion: "Aristócrata nocturno que observa tus lecturas con elegancia sombría.",
    frase: "Interesante... aunque esperaba un poco más de sangre.",
    frasesFinalLectura: [
      "Interesante... aunque esperaba un poco más de sangre.",
      "Otra lectura terminada. Brindo por ti... yo pongo la sangre, digo el vino...",
      "Has sobrevivido a otro libro. Una habilidad admirable para un mortal.",
      "Yo habría leído más rápido, pero los vampiros tenemos horarios complicados."
    ],
    icono: "🧛",
    rareza: "Rara",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { carisma: 2, fuerza: 1, corazon: -2, prestigioBonus: 30 }
  },
  {
    id: "elfo",
    nombre: "Seguidor: Legolas",
    titulo: "Seguidor: Legolas",
    descripcion: "Arquero élfico de vista aguda y paso ligero sobre la nieve.",
    frase: "Una lectura digna de las canciones de los elfos.",
    frasesFinalLectura: [
      "Una lectura digna de las canciones de los elfos.",
      "He visto muchas cosas en mis largos años... pero este final me sorprendió.",
      "Otro libro completado. Tus ojos son rápidos, humano."
    ],
    icono: "🧝",
    rareza: "Rara",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { destreza: 2, sabiduria: 1, prestigioBonus: 30 }
  },
  {
    id: "luis",
    nombre: "Seguidor: Luis (Pitufo Gruñón)",
    titulo: "Seguidor: Luis (Pitufo Gruñón)",
    descripcion: "Nunca le gusta nada, pero no se pierde ni un final de capítulo.",
    frase: "Pues a mí no me ha gustado.",
    frasesFinalLectura: [
      "Pues a mí no me ha gustado.",
      "¿Ya está? Menuda pérdida de tiempo.",
      "He leído cosas peores. Pero pocas.",
      "Otro libro terminado... fantástico. Qué emocionante."
    ],
    icono: "🤬",
    rareza: "Rara",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { constitucion: 1, mente: -1, prestigioBonus: 10 }
  },
  {
    id: "sherlock_aprendiz",
    nombre: "El Sabueso de Baker Street",
    titulo: "El Sabueso de Baker Street",
    descripcion: "Observa cada detalle que otros pasan por alto antes de sacar conclusiones.",
    frase: "Elemental: el desenlace estaba oculto en el segundo capítulo.",
    frasesFinalLectura: [
      "Elemental: el desenlace estaba oculto en el segundo capítulo.",
      "Una vez descartado lo imposible, queda la verdad del texto."
    ],
    icono: "🕵️",
    rareza: "Rara",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { inteligencia: 2, sabiduria: 1, xpBonus: 15 }
  },
  {
    id: "bardo_errante",
    nombre: "Valerio, el Bardo Errante",
    titulo: "Valerio, el Bardo Errante",
    descripcion: "Afina su laúd para convertir tus lecturas en baladas de taberna.",
    frase: "¡Un estribillo más para la crónica del caminante!",
    frasesFinalLectura: [
      "¡Un estribillo más para la crónica del caminante!",
      "Los versos perduran cuando alguien los lee en voz alta."
    ],
    icono: "🎻",
    rareza: "Común",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { carisma: 2, corazon: 1, prestigioBonus: 20 }
  },
  {
    id: "golem_pergamino",
    nombre: "Gólem de Pergamino y Cola",
    titulo: "Gólem de Pergamino y Cola",
    descripcion: "Guardia silencioso hecho de pliegos prensados y tenacidad.",
    frase: "Página... cerrada... registro... firme.",
    frasesFinalLectura: [
      "Página... cerrada... registro... firme.",
      "Nada se pierde cuando queda cosido con firmeza."
    ],
    icono: "🗿",
    rareza: "Rara",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { constitucion: 2, fuerza: 1, marcapaginasBonus: 1 }
  },
  {
    id: "cuervo_mensajero",
    nombre: "Corvus, el Cuervo de los Archivos",
    titulo: "Corvus, el Cuervo de los Archivos",
    descripcion: "Trae noticias de otros reinos y vigila desde las cornisas.",
    frase: "¡Cras! Otra crónica lista para cruzar las fronteras.",
    frasesFinalLectura: [
      "¡Cras! Otra crónica lista para cruzar las fronteras.",
      "Las plumas negras conocen todos los caminos."
    ],
    icono: "🐦‍⬛",
    rareza: "Común",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { destreza: 1, suerte: 1, prestigioBonus: 15 }
  },
  {
    id: "musa_versos",
    nombre: "Calíope de la Tinta Clara",
    titulo: "Calíope de la Tinta Clara",
    descripcion: "Acompaña las lecturas sensibles con serenidad y mirada lúcida.",
    frase: "A veces una sola frase ilumina todo un viaje.",
    frasesFinalLectura: [
      "A veces una sola frase ilumina todo un viaje.",
      "La emoción honesta deja huella mucho más allá del final."
    ],
    icono: "✨",
    rareza: "Épica",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { corazon: 2, sabiduria: 1, xpBonus: 20 }
  },
  {
    id: "cartografo_estelar",
    nombre: "Orión, el Cartógrafo de Mundos",
    titulo: "Orión, el Cartógrafo de Mundos",
    descripcion: "Traza mapas de galaxias, ciudades futuras y geografías imposibles.",
    frase: "Coordenadas fijadas: un nuevo universo explorado.",
    frasesFinalLectura: [
      "Coordenadas fijadas: un nuevo universo explorado.",
      "Cada libro abre una frontera que antes no existía en el mapa."
    ],
    icono: "🪐",
    rareza: "Épica",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { inteligencia: 2, mente: 1, prestigioBonus: 30 }
  },
  {
    id: "filosofo_ambulante",
    nombre: "Sócrates de la Plaza",
    titulo: "Sócrates de la Plaza",
    descripcion: "Responde a casi todo con una pregunta afilada y calmada.",
    frase: "¿Seguro que sabes qué significa haber terminado este libro?",
    frasesFinalLectura: [
      "¿Seguro que sabes qué significa haber terminado este libro?",
      "Solo sé que cada lectura abre diez preguntas nuevas."
    ],
    icono: "🏛️",
    rareza: "Épica",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { sabiduria: 2, inteligencia: 1, xpBonus: 20 }
  },
  {
    id: "sombra_medianoche",
    nombre: "Sombra de Medianoche",
    titulo: "Sombra de Medianoche",
    descripcion: "Silueta quieta que acompaña las lecturas más inquietantes de la noche.",
    frase: "La oscuridad no asusta a quien sabe leer entre líneas.",
    frasesFinalLectura: [
      "La oscuridad no asusta a quien sabe leer entre líneas.",
      "El silencio de la madrugada hace resonar cada palabra."
    ],
    icono: "🌑",
    rareza: "Rara",
    tipo: "activo",
    categoria: "seguidor",
    efectos: { mente: 2, destreza: 1, prestigioBonus: 25 }
  },
  {
    id: "gran_maestre_pergaminos",
    nombre: "Archivero Mayor Aldous",
    titulo: "Archivero Mayor Aldous",
    descripcion: "Veterano guardián del Cónclave que honra cada obra completada.",
    frase: "Tu nombre queda bien asentado en los anales del Gremio.",
    frasesFinalLectura: [
      "Tu nombre queda bien asentado en los anales del Gremio.",
      "La constancia del lector es el cimiento de esta hermandad."
    ],
    icono: "🧙‍♂️",
    rareza: "Legendaria",
    tipo: "activo",
    categoria: "seguidor",
    efectos: {
      sabiduria: 2,
      carisma: 1,
      prestigioBonus: 45,
      marcapaginasBonus: 1
    }
  }
];

function normalizarTexto(texto) {
  return String(texto || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buscarFichaObjeto(item) {
  if (!item) return null;
  const idBuscado = typeof item === "object" ? item.id : null;
  const nombreBuscado = normalizarTexto(
    typeof item === "object" ? (item.nombre || item.titulo || "") : item
  );

  return (
    BANCO_OBJETOS_MAGICOS.find(
      (obj) =>
        (idBuscado && obj.id === idBuscado) ||
        (nombreBuscado &&
          (normalizarTexto(obj.nombre) === nombreBuscado ||
            normalizarTexto(obj.titulo) === nombreBuscado))
    ) || (typeof item === "object" ? item : null)
  );
}

/**
 * Calcula los bonos de recompensas (prestigio, xp, marcapaginas) que aportan
 * los objetos mágicos de la mochila en una lectura o reto.
 */
export function calcularBonosObjetosEnLectura(mochila = [], contexto = {}) {
  const generoNorm = normalizarTexto(contexto.genero || "");
  const paginas = Number(contexto.paginas) || 0;
  const esReto = Boolean(contexto.esReto);

  let prestigioBonus = 0;
  let xpBonus = 0;
  let marcapaginasBonus = 0;
  let multiplicadorPrestigio = 1;
  let multiplicadorXp = 1;
  const objetosAplicados = [];

  (Array.isArray(mochila) ? mochila : []).forEach((itemMochila) => {
    const ficha = buscarFichaObjeto(itemMochila);
    const fx = ficha?.efectos || itemMochila?.efectos;
    if (!fx || typeof fx !== "object") return;

    if (Array.isArray(fx.generos) && fx.generos.length > 0) {
      const coincideGenero = fx.generos.some((g) => normalizarTexto(g) === generoNorm);
      if (!coincideGenero) return;
    }

    if (typeof fx.paginasMinimas === "number" && paginas < fx.paginasMinimas) {
      return;
    }

    if (fx.soloRetos && !esReto) {
      return;
    }

    if (typeof fx.prestigioBonus === "number") prestigioBonus += fx.prestigioBonus;
    if (typeof fx.xpBonus === "number") xpBonus += fx.xpBonus;
    if (typeof fx.marcapaginasBonus === "number") marcapaginasBonus += fx.marcapaginasBonus;

    if (typeof fx.multiplicadorPrestigio === "number" && fx.multiplicadorPrestigio > 0) {
      multiplicadorPrestigio = Math.max(multiplicadorPrestigio, fx.multiplicadorPrestigio);
    }

    if (typeof fx.multiplicadorXp === "number" && fx.multiplicadorXp > 0) {
      multiplicadorXp = Math.max(multiplicadorXp, fx.multiplicadorXp);
    }

    objetosAplicados.push(ficha?.nombre || ficha?.titulo || "Objeto mágico");
  });

  return {
    prestigioBonus,
    xpBonus,
    marcapaginasBonus,
    multiplicadorPrestigio,
    multiplicadorXp,
    objetosAplicados
  };
}

/**
 * Obtiene un objeto mágico y un seguidor aleatorios del banco.
 */
export function obtenerRecompensaAleatoriaLocal() {
  const objetoAleatorio =
    BANCO_OBJETOS_MAGICOS[Math.floor(Math.random() * BANCO_OBJETOS_MAGICOS.length)];
  const seguidorAleatorio =
    BANCO_SEGUIDORES[Math.floor(Math.random() * BANCO_SEGUIDORES.length)];

  return {
    objeto: objetoAleatorio,
    seguidor: seguidorAleatorio
  };
}

/**
 * Devuelve una frase aleatoria del seguidor.
 */
export function obtenerFraseSeguidor(seguidor) {
  if (!seguidor || typeof seguidor !== "object") return null;

  const frases =
    Array.isArray(seguidor.frasesFinalLectura) && seguidor.frasesFinalLectura.length > 0
      ? seguidor.frasesFinalLectura
      : seguidor.frase
      ? [seguidor.frase]
      : [];

  if (frases.length === 0) return null;

  const indice = Math.floor(Math.random() * frases.length);
  return frases[indice];
}