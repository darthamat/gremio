// js/objetosData.js

export const BANCO_OBJETOS_MAGICOS = [
  {
    "id": "pluma_cuervo_tinta_eterna",
    "nombre": "Pluma de Cuervo de Tinta Eterna",
    "titulo": "Pluma de Cuervo de Tinta Eterna",
    "descripcion": "Su punta nunca se seca y traza cada línea con claridad en el pergamino.",
    "efecto": "+1 Inteligencia · +15 Prestigio al completar lecturas",
    "icono": "✒️",
    "rareza": "Común",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "inteligencia": 1,
      "prestigioBonus": 15
    }
  },
  {
    "id": "monoculo_mundos_perdidos",
    "nombre": "Monóculo de los Mundos Perdidos",
    "titulo": "Monóculo de los Mundos Perdidos",
    "descripcion": "Revela engranajes ocultos y realidades alternas entre líneas de Ciencia Ficción.",
    "efecto": "+1 Sabiduría · +20 Prestigio y +10 XP en Ciencia Ficción",
    "icono": "🧐",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "sabiduria": 1,
      "prestigioBonus": 20,
      "xpBonus": 10,
      "generos": [
        "ciencia ficcion",
        "ciencia ficción"
      ]
    }
  },
  {
    "id": "colgante_lagrima_dragon",
    "nombre": "Colgante de Lágrima de Dragón",
    "titulo": "Colgante de Lágrima de Dragón",
    "descripcion": "Cristal cálido que resiste el frío de las mazmorras y las sombras de Fantasía.",
    "efecto": "+1 Constitución · +25 Prestigio en Fantasía",
    "icono": "💎",
    "rareza": "Épica",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "constitucion": 1,
      "prestigioBonus": 25,
      "generos": [
        "fantasia",
        "fantasía"
      ]
    }
  },
  {
    "id": "taza_cafe_taberna",
    "nombre": "Taza de Café Humeante de la Taberna",
    "titulo": "Taza de Café Humeante de la Taberna",
    "descripcion": "Aroma tostado que despeja la mente en las veladas largas junto al fuego.",
    "efecto": "-1 Fatiga · +1 Constitución · +1 Marcapáginas al terminar",
    "icono": "☕",
    "rareza": "Común",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "fatiga": -1,
      "constitucion": 1,
      "marcapaginasBonus": 1
    }
  },
  {
    "id": "grimorio_paginas_infinitas",
    "nombre": "Grimorio de Páginas Infinitas",
    "titulo": "Grimorio de Páginas Infinitas",
    "descripcion": "Un tomo descomunal que recompensa a quienes aguantan obras extensas.",
    "efecto": "+2 Sabiduría · +60 Prestigio y +25 XP en libros de 500+ págs.",
    "icono": "📖",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "sabiduria": 2,
      "prestigioBonus": 60,
      "xpBonus": 25,
      "paginasMinimas": 500
    }
  },
  {
    "id": "taza_cafe",
    "nombre": "Taza de Café Mágico",
    "titulo": "Taza de Café Mágico",
    "descripcion": "Cada sorbo aviva el impulso de leer un capítulo más.",
    "efecto": "+1 Mente · Multiplicador XP x1.1",
    "icono": "🍵",
    "rareza": "Común",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "mente": 1,
      "multiplicadorXp": 1.1
    }
  },
  {
    "id": "pluma_fenix",
    "nombre": "Pluma de Fénix",
    "titulo": "Pluma de Fénix",
    "descripcion": "Arde con un brillo dorado cada vez que cierras una hazaña literaria.",
    "efecto": "+1 Carisma · Multiplicador Prestigio x1.5",
    "icono": "🪶",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "duracion": 7,
    "efectos": {
      "carisma": 1,
      "multiplicadorPrestigio": 1.5
    }
  },
  {
    "id": "marca_dragon",
    "nombre": "Marcapáginas del Dragón",
    "titulo": "Marcapáginas del Dragón",
    "descripcion": "Lámina forjada con escamas grabadas que guarda tu lugar con celo.",
    "efecto": "+1 Fuerza · +2 Marcapáginas y +30 Prestigio",
    "icono": "🐉",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "fuerza": 1,
      "marcapaginasBonus": 2,
      "prestigioBonus": 30
    }
  },
  {
    "id": "lupa_detective",
    "nombre": "Lupa de Detective",
    "titulo": "Lupa de Detective",
    "descripcion": "Cristal de aumento que saca a la luz pistas ocultas en Novela Negra.",
    "efecto": "+2 Inteligencia · +25 Prestigio y +15 XP en Novela Negra",
    "icono": "🔍",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "inteligencia": 2,
      "prestigioBonus": 25,
      "xpBonus": 15,
      "generos": [
        "novela negra",
        "misterio"
      ]
    }
  },
  {
    "id": "amuleto_suerte",
    "nombre": "Amuleto de la Suerte",
    "titulo": "Amuleto de la Suerte",
    "descripcion": "Pequeño talismán de latón que inclina la balanza de los dados.",
    "efecto": "+2 Suerte · +15 XP y +15 Prestigio",
    "icono": "🧿",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "suerte": 2,
      "xpBonus": 15,
      "prestigioBonus": 15
    }
  },
  {
    "id": "capa_invisibilidad",
    "nombre": "Capa de Invisibilidad",
    "titulo": "Capa de Invisibilidad",
    "descripcion": "Tejido sutil que te permite fundirte entre las sombras de la biblioteca.",
    "efecto": "+2 Destreza · Multiplicador XP x1.2",
    "icono": "🧥",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "efectos": {
      "destreza": 2,
      "multiplicadorXp": 1.2
    }
  },
  {
    "id": "grimorio_eterno",
    "nombre": "Grimorio Eterno",
    "titulo": "Grimorio Eterno",
    "descripcion": "Resuena con los ecos del Cónclave en cada misión oficial.",
    "efecto": "+2 Sabiduría · Multiplicador XP x1.5 en Retos",
    "icono": "📕",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "sabiduria": 2,
      "multiplicadorXp": 1.5,
      "soloRetos": true
    }
  },
  {
    "id": "pipa_bilbo",
    "nombre": "La Pipa de Bilbo",
    "titulo": "La Pipa de Bilbo",
    "descripcion": "Expulsa anillos de humo serenos que invitan a la meditación.",
    "efecto": "+2 Mente · +1 Sabiduría · -1 Fatiga",
    "icono": "🚬",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "mente": 2,
      "sabiduria": 1,
      "fatiga": -1
    }
  },
  {
    "id": "tintero_abismo",
    "nombre": "Tintero del Abismo",
    "titulo": "Tintero del Abismo",
    "descripcion": "Tinta negra profunda donde parecen agitarse sombras de Terror.",
    "efecto": "+1 Mente · +25 Prestigio y +15 XP en Terror",
    "icono": "🖋️",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "mente": 1,
      "prestigioBonus": 25,
      "xpBonus": 15,
      "generos": [
        "terror"
      ]
    }
  },
  {
    "id": "sello_cera_real",
    "nombre": "Sello de Cera del Archivero",
    "titulo": "Sello de Cera del Archivero",
    "descripcion": "Estampa el aval oficial del Gremio sobre cada lectura completada.",
    "efecto": "+1 Carisma · +20 Prestigio en Retos",
    "icono": "🕯️",
    "rareza": "Común",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "carisma": 1,
      "prestigioBonus": 20,
      "soloRetos": true
    }
  },
  {
    "id": "brujula_cronica",
    "nombre": "Brújula de la Crónica",
    "titulo": "Brújula de la Crónica",
    "descripcion": "Su aguja señala épocas remotas, tratados antiguos y reinos perdidos.",
    "efecto": "+1 Sabiduría · +25 Prestigio en Histórica y Biografía",
    "icono": "🧭",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "sabiduria": 1,
      "prestigioBonus": 25,
      "generos": [
        "historica",
        "histórica",
        "biografia",
        "biografía"
      ]
    }
  },
  {
    "id": "reloj_arena_versos",
    "nombre": "Reloj de Arena de los Versos",
    "titulo": "Reloj de Arena de los Versos",
    "descripcion": "La arena cae al compás de una métrica invisible y pausada.",
    "efecto": "+1 Corazón · +1 Sabiduría · +15 XP en Poesía",
    "icono": "⏳",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "corazon": 1,
      "sabiduria": 1,
      "xpBonus": 15,
      "generos": [
        "poesia",
        "poesía"
      ]
    }
  },
  {
    "id": "anillo_promesa_tinta",
    "nombre": "Anillo de la Promesa en Tinta",
    "titulo": "Anillo de la Promesa en Tinta",
    "descripcion": "Alianza grabada con versos breves que avivan la sensibilidad afectiva.",
    "efecto": "+2 Corazón · +20 Prestigio en Romance",
    "icono": "💍",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "corazon": 2,
      "prestigioBonus": 20,
      "generos": [
        "romance"
      ]
    }
  },
  {
    "id": "astrolabio_razon",
    "nombre": "Astrolabio de la Razón",
    "titulo": "Astrolabio de la Razón",
    "descripcion": "Anillos de bronce que alinean premisas y conclusiones con precisión.",
    "efecto": "+2 Inteligencia · +20 XP en Filosofía y Ensayo",
    "icono": "🔭",
    "rareza": "Épica",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "inteligencia": 2,
      "xpBonus": 20,
      "generos": [
        "filosofia",
        "filosofía",
        "ensayo"
      ]
    }
  },
  {
    "id": "cinta_seda_marcapaginas",
    "nombre": "Cinta de Seda Carmesí",
    "titulo": "Cinta de Seda Carmesí",
    "descripcion": "Cinta tejida a mano que facilita saltar entre notas y capítulos.",
    "efecto": "+1 Destreza · +1 Marcapáginas",
    "icono": "🎀",
    "rareza": "Común",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "destreza": 1,
      "marcapaginasBonus": 1
    }
  },
  {
    "id": "farol_lectura_nocturna",
    "nombre": "Farol de Guardia Nocturna",
    "titulo": "Farol de Guardia Nocturna",
    "descripcion": "Proyecta un halo cálido sobre la página sin molestar a quienes duermen.",
    "efecto": "+1 Constitución · -1 Fatiga · +10 XP",
    "icono": "🏮",
    "rareza": "Común",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "constitucion": 1,
      "fatiga": -1,
      "xpBonus": 10
    }
  },
  {
    "id": "llave_boveda_secreta",
    "nombre": "Llave de la Bóveda Oculta",
    "titulo": "Llave de la Bóveda Oculta",
    "descripcion": "Abre los cajones más recónditos donde descansan los tomos raros.",
    "efecto": "+1 Suerte · +2 Marcapáginas en Retos",
    "icono": "🗝️",
    "rareza": "Épica",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "suerte": 1,
      "marcapaginasBonus": 2,
      "soloRetos": true
    }
  },
  {
    "id": "pergamino_ecos_antiguos",
    "nombre": "Pergamino de los Ecos Antiguos",
    "titulo": "Pergamino de los Ecos Antiguos",
    "descripcion": "Sus bordes amarillentos conservan anotaciones de lectores centenarios.",
    "efecto": "+1 Sabiduría · +20 Prestigio",
    "icono": "📜",
    "rareza": "Común",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "sabiduria": 1,
      "prestigioBonus": 20
    }
  },
  {
    "id": "diapason_ritmo",
    "nombre": "Diapasón de la Cadencia",
    "titulo": "Diapasón de la Cadencia",
    "descripcion": "Vibra suavemente cuando la prosa alcanza un ritmo memorable.",
    "efecto": "+1 Corazón · +1 Destreza · +10 Prestigio",
    "icono": "🎶",
    "rareza": "Común",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "corazon": 1,
      "destreza": 1,
      "prestigioBonus": 10
    }
  },
  {
    "id": "escudo_encuadernacion",
    "nombre": "Cubierta Acorazada de Roble",
    "titulo": "Cubierta Acorazada de Roble",
    "descripcion": "Tablas de madera reforzada que protegen el lomo de cualquier golpe.",
    "efecto": "+2 Constitución · +1 Fuerza",
    "icono": "🛡️",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "escudo",
    "tamano": "Grande",
    "equipado": false,
    "efectos": {
      "constitucion": 2,
      "fuerza": 1
    }
  },
  {
    "id": "espejo_de_tinta",
    "nombre": "Espejo de Tinta Azogada",
    "titulo": "Espejo de Tinta Azogada",
    "descripcion": "Refleja cómo cada historia transforma la mirada de quien la lee.",
    "efecto": "+1 Mente · +1 Carisma · +15 XP",
    "icono": "🪞",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "mente": 1,
      "carisma": 1,
      "xpBonus": 15
    }
  },
  {
    "id": "daga_abrecartas",
    "nombre": "Abrecartas de Acero Valyrio",
    "titulo": "Abrecartas de Acero Valyrio",
    "descripcion": "Corta las hojas aún unidas de un pliego nuevo con un filo impecable.",
    "efecto": "+1 Destreza · +15 Prestigio · +1 Marcapáginas",
    "icono": "🗡️",
    "rareza": "Rara",
    "tipo": "pasivo",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "efectos": {
      "destreza": 1,
      "prestigioBonus": 15,
      "marcapaginasBonus": 1
    }
  },
  {
    "id": "brazalete_cronista",
    "nombre": "Brazalete del Cronista Mayor",
    "titulo": "Brazalete del Cronista Mayor",
    "descripcion": "Lleva grabados los emblemas de las grandes campañas del Gremio.",
    "efecto": "+1 Fuerza · +1 Carisma · +35 Prestigio",
    "icono": "🦾",
    "rareza": "Épica",
    "tipo": "pasivo",
    "slot": "guante",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "fuerza": 1,
      "carisma": 1,
      "prestigioBonus": 35
    }
  },
  {
    "id": "corona_laurel_tinta",
    "nombre": "Corona de Laurel y Tinta",
    "titulo": "Corona de Laurel y Tinta",
    "descripcion": "Ciñe la frente con hojas secas entrelazadas con hilos dorados.",
    "efecto": "+2 Carisma · +1 Sabiduría · Multiplicador Prestigio x1.25",
    "icono": "👑",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "efectos": {
      "carisma": 2,
      "sabiduria": 1,
      "multiplicadorPrestigio": 1.25
    }
  },
  {
    "id": "relicario_gran_biblioteca",
    "nombre": "Relicario de la Gran Biblioteca",
    "titulo": "Relicario de la Gran Biblioteca",
    "descripcion": "Guarda una mota de polvo luminoso procedente del archivo central.",
    "efecto": "+2 Inteligencia · +2 Sabiduría · +40 Prestigio y +20 XP",
    "icono": "🏛️",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "equipado": false,
    "efectos": {
      "inteligencia": 2,
      "sabiduria": 2,
      "prestigioBonus": 40,
      "xpBonus": 20
    }
  }
];

export const NUEVOS_OBJETOS_EQUIPO = [
  {
    "id": "arma_1m_01",
    "nombre": "Espada de la Aurora",
    "titulo": "Espada de la Aurora",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "⚔️",
    "efecto": "+12 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 12
    }
  },
  {
    "id": "arma_1m_02",
    "nombre": "Daga del Crepúsculo",
    "titulo": "Daga del Crepúsculo",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "🗡️",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "arma_1m_03",
    "nombre": "Maza de Llamas Vivas",
    "titulo": "Maza de Llamas Vivas",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "🔨",
    "efecto": "x1.15 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.15
    }
  },
  {
    "id": "arma_1m_04",
    "nombre": "Hacha de Escarcha Eterna",
    "titulo": "Hacha de Escarcha Eterna",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "🪓",
    "efecto": "+20 XP extra al terminar lecturas",
    "efectos": {
      "xpBonus": 20
    }
  },
  {
    "id": "arma_1m_05",
    "nombre": "Estoque de Tormenta",
    "titulo": "Estoque de Tormenta",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "✨",
    "efecto": "+18 de Prestigio en desafíos finales",
    "efectos": {
      "prestigioBonus": 18
    }
  },
  {
    "id": "arma_1m_06",
    "nombre": "Alfanje de Sombra",
    "titulo": "Alfanje de Sombra",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "⚡",
    "efecto": "+40 Marcapáginas al cerrar capítulos",
    "efectos": {
      "marcapaginasBonus": 40
    }
  },
  {
    "id": "arma_1m_07",
    "nombre": "Cimitarra del Fénix",
    "titulo": "Cimitarra del Fénix",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "🔥",
    "efecto": "x1.2 de Prestigio al conquistar libros",
    "efectos": {
      "multiplicadorPrestigio": 1.2
    }
  },
  {
    "id": "arma_1m_08",
    "nombre": "Martillo del Dragón",
    "titulo": "Martillo del Dragón",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "❄️",
    "efecto": "+22 de Prestigio por cada obra terminada",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "arma_1m_09",
    "nombre": "Flagelo de Tinta",
    "titulo": "Flagelo de Tinta",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "🌙",
    "efecto": "+30 Marcapáginas en recompensas de lectura",
    "efectos": {
      "marcapaginasBonus": 30
    }
  },
  {
    "id": "arma_1m_10",
    "nombre": "Rapier de las Estrellas",
    "titulo": "Rapier de las Estrellas",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "☀️",
    "efecto": "+35 XP al superar encuentros finales",
    "efectos": {
      "xpBonus": 35
    }
  },
  {
    "id": "arma_1m_11",
    "nombre": "Khopesh del Juramento",
    "titulo": "Khopesh del Juramento",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "⚔️",
    "efecto": "+12 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 12
    }
  },
  {
    "id": "arma_1m_12",
    "nombre": "Gladius del Susurro",
    "titulo": "Gladius del Susurro",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🗡️",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "arma_1m_13",
    "nombre": "Wakisashi de Sangre Lunar",
    "titulo": "Wakisashi de Sangre Lunar",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🔨",
    "efecto": "x1.15 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.15
    }
  },
  {
    "id": "arma_1m_14",
    "nombre": "Tridente de Bronce Antiguo",
    "titulo": "Tridente de Bronce Antiguo",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🪓",
    "efecto": "+20 XP extra al terminar lecturas",
    "efectos": {
      "xpBonus": 20
    }
  },
  {
    "id": "arma_1m_15",
    "nombre": "Lucero del Alba del Viento",
    "titulo": "Lucero del Alba del Viento",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "✨",
    "efecto": "+18 de Prestigio en desafíos finales",
    "efectos": {
      "prestigioBonus": 18
    }
  },
  {
    "id": "arma_1m_16",
    "nombre": "Hoja Curva de la Cripta",
    "titulo": "Hoja Curva de la Cripta",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "⚡",
    "efecto": "+40 Marcapáginas al cerrar capítulos",
    "efectos": {
      "marcapaginasBonus": 40
    }
  },
  {
    "id": "arma_1m_17",
    "nombre": "Cuchilla de Cristal",
    "titulo": "Cuchilla de Cristal",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🔥",
    "efecto": "x1.2 de Prestigio al conquistar libros",
    "efectos": {
      "multiplicadorPrestigio": 1.2
    }
  },
  {
    "id": "arma_1m_18",
    "nombre": "Látigo del Bosque",
    "titulo": "Látigo del Bosque",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "❄️",
    "efecto": "+22 de Prestigio por cada obra terminada",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "arma_1m_19",
    "nombre": "Gubia de la Forja",
    "titulo": "Gubia de la Forja",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🌙",
    "efecto": "+30 Marcapáginas en recompensas de lectura",
    "efectos": {
      "marcapaginasBonus": 30
    }
  },
  {
    "id": "arma_1m_20",
    "nombre": "Pico de Guerra del Oráculo",
    "titulo": "Pico de Guerra del Oráculo",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "☀️",
    "efecto": "+35 XP al superar encuentros finales",
    "efectos": {
      "xpBonus": 35
    }
  },
  {
    "id": "arma_1m_21",
    "nombre": "Espada Bastarda Ligera de la Marea",
    "titulo": "Espada Bastarda Ligera de la Marea",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "⚔️",
    "efecto": "+12 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 12
    }
  },
  {
    "id": "arma_1m_22",
    "nombre": "Sable del Relámpago",
    "titulo": "Sable del Relámpago",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🗡️",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "arma_1m_23",
    "nombre": "Cuchillo Ceremonial del Silencio",
    "titulo": "Cuchillo Ceremonial del Silencio",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🔨",
    "efecto": "x1.15 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.15
    }
  },
  {
    "id": "arma_1m_24",
    "nombre": "Hacha de Mano de Ceniza",
    "titulo": "Hacha de Mano de Ceniza",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🪓",
    "efecto": "+20 XP extra al terminar lecturas",
    "efectos": {
      "xpBonus": 20
    }
  },
  {
    "id": "arma_1m_25",
    "nombre": "Maza Pesada del Solsticio",
    "titulo": "Maza Pesada del Solsticio",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "✨",
    "efecto": "+18 de Prestigio en desafíos finales",
    "efectos": {
      "prestigioBonus": 18
    }
  },
  {
    "id": "arma_1m_26",
    "nombre": "Estilete de la Bruma",
    "titulo": "Estilete de la Bruma",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "⚡",
    "efecto": "+40 Marcapáginas al cerrar capítulos",
    "efectos": {
      "marcapaginasBonus": 40
    }
  },
  {
    "id": "arma_1m_27",
    "nombre": "Puñal del Guardián",
    "titulo": "Puñal del Guardián",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🔥",
    "efecto": "x1.2 de Prestigio al conquistar libros",
    "efectos": {
      "multiplicadorPrestigio": 1.2
    }
  },
  {
    "id": "arma_1m_28",
    "nombre": "Hachuela de la Runas",
    "titulo": "Hachuela de la Runas",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "❄️",
    "efecto": "+22 de Prestigio por cada obra terminada",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "arma_1m_29",
    "nombre": "Bastón de Combate del Alba Dorada",
    "titulo": "Bastón de Combate del Alba Dorada",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🌙",
    "efecto": "+30 Marcapáginas en recompensas de lectura",
    "efectos": {
      "marcapaginasBonus": 30
    }
  },
  {
    "id": "arma_1m_30",
    "nombre": "Cimitarra Ligera de la Noche",
    "titulo": "Cimitarra Ligera de la Noche",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "☀️",
    "efecto": "+35 XP al superar encuentros finales",
    "efectos": {
      "xpBonus": 35
    }
  },
  {
    "id": "arma_1m_31",
    "nombre": "Espada de Duelo de los Antiguos",
    "titulo": "Espada de Duelo de los Antiguos",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "⚔️",
    "efecto": "+12 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 12
    }
  },
  {
    "id": "arma_1m_32",
    "nombre": "Maza de Hierro de Ébano",
    "titulo": "Maza de Hierro de Ébano",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🗡️",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "arma_1m_33",
    "nombre": "Daga Ritual de Zafiro",
    "titulo": "Daga Ritual de Zafiro",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🔨",
    "efecto": "x1.15 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.15
    }
  },
  {
    "id": "arma_1m_34",
    "nombre": "Hacha de Caza de Rubí",
    "titulo": "Hacha de Caza de Rubí",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🪓",
    "efecto": "+20 XP extra al terminar lecturas",
    "efectos": {
      "xpBonus": 20
    }
  },
  {
    "id": "arma_1m_35",
    "nombre": "Estoque Real de Esmeralda",
    "titulo": "Estoque Real de Esmeralda",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "✨",
    "efecto": "+18 de Prestigio en desafíos finales",
    "efectos": {
      "prestigioBonus": 18
    }
  },
  {
    "id": "arma_1m_36",
    "nombre": "Sable Curvo de Plata",
    "titulo": "Sable Curvo de Plata",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "⚡",
    "efecto": "+40 Marcapáginas al cerrar capítulos",
    "efectos": {
      "marcapaginasBonus": 40
    }
  },
  {
    "id": "arma_1m_37",
    "nombre": "Martillo de Forja de Obsidiana",
    "titulo": "Martillo de Forja de Obsidiana",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🔥",
    "efecto": "x1.2 de Prestigio al conquistar libros",
    "efectos": {
      "multiplicadorPrestigio": 1.2
    }
  },
  {
    "id": "arma_1m_38",
    "nombre": "Flagelo de Cadena de Ámbar",
    "titulo": "Flagelo de Cadena de Ámbar",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "❄️",
    "efecto": "+22 de Prestigio por cada obra terminada",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "arma_1m_39",
    "nombre": "Cuchilla de Sombra de Perla",
    "titulo": "Cuchilla de Sombra de Perla",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🌙",
    "efecto": "+30 Marcapáginas en recompensas de lectura",
    "efectos": {
      "marcapaginasBonus": 30
    }
  },
  {
    "id": "arma_1m_40",
    "nombre": "Tridente Corto de Cobre",
    "titulo": "Tridente Corto de Cobre",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "☀️",
    "efecto": "+35 XP al superar encuentros finales",
    "efectos": {
      "xpBonus": 35
    }
  },
  {
    "id": "arma_1m_41",
    "nombre": "Espada Runica del Peregrino",
    "titulo": "Espada Runica del Peregrino",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "⚔️",
    "efecto": "+12 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 12
    }
  },
  {
    "id": "arma_1m_42",
    "nombre": "Daga de Luz del Cronista",
    "titulo": "Daga de Luz del Cronista",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🗡️",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "arma_1m_43",
    "nombre": "Maza de Alba del Sabio",
    "titulo": "Maza de Alba del Sabio",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🔨",
    "efecto": "x1.15 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.15
    }
  },
  {
    "id": "arma_1m_44",
    "nombre": "Hacha de Tormenta del Vigía",
    "titulo": "Hacha de Tormenta del Vigía",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🪓",
    "efecto": "+20 XP extra al terminar lecturas",
    "efectos": {
      "xpBonus": 20
    }
  },
  {
    "id": "arma_1m_45",
    "nombre": "Estoque del Alba del Bardo",
    "titulo": "Estoque del Alba del Bardo",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "✨",
    "efecto": "+18 de Prestigio en desafíos finales",
    "efectos": {
      "prestigioBonus": 18
    }
  },
  {
    "id": "arma_1m_46",
    "nombre": "Sable de Escarcha del Erudito",
    "titulo": "Sable de Escarcha del Erudito",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "⚡",
    "efecto": "+40 Marcapáginas al cerrar capítulos",
    "efectos": {
      "marcapaginasBonus": 40
    }
  },
  {
    "id": "arma_1m_47",
    "nombre": "Martillo de Piedra del Cazador",
    "titulo": "Martillo de Piedra del Cazador",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🔥",
    "efecto": "x1.2 de Prestigio al conquistar libros",
    "efectos": {
      "multiplicadorPrestigio": 1.2
    }
  },
  {
    "id": "arma_1m_48",
    "nombre": "Flagelo Solar del Caminante",
    "titulo": "Flagelo Solar del Caminante",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "❄️",
    "efecto": "+22 de Prestigio por cada obra terminada",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "arma_1m_49",
    "nombre": "Cuchilla Astral del Tintero",
    "titulo": "Cuchilla Astral del Tintero",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🌙",
    "efecto": "+30 Marcapáginas en recompensas de lectura",
    "efectos": {
      "marcapaginasBonus": 30
    }
  },
  {
    "id": "arma_1m_50",
    "nombre": "Tridente Marino del Pergamino",
    "titulo": "Tridente Marino del Pergamino",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "☀️",
    "efecto": "+35 XP al superar encuentros finales",
    "efectos": {
      "xpBonus": 35
    }
  },
  {
    "id": "armadura_01",
    "nombre": "Cota del Guardián",
    "titulo": "Cota del Guardián",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+15 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 15
    }
  },
  {
    "id": "armadura_02",
    "nombre": "Coraza de Escamas",
    "titulo": "Coraza de Escamas",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+20 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 20
    }
  },
  {
    "id": "armadura_03",
    "nombre": "Armadura del Alba",
    "titulo": "Armadura del Alba",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+25 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 25
    }
  },
  {
    "id": "armadura_04",
    "nombre": "Peto de Bronce Rúnico",
    "titulo": "Peto de Bronce Rúnico",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+30 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 30
    }
  },
  {
    "id": "armadura_05",
    "nombre": "Cota de Placas Lunar",
    "titulo": "Cota de Placas Lunar",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+35 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 35
    }
  },
  {
    "id": "armadura_06",
    "nombre": "Coraza de Obsidiana",
    "titulo": "Coraza de Obsidiana",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+40 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 40
    }
  },
  {
    "id": "armadura_07",
    "nombre": "Armadura del Bastión",
    "titulo": "Armadura del Bastión",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+15 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 15
    }
  },
  {
    "id": "armadura_08",
    "nombre": "Cota de Plata Antiguo",
    "titulo": "Cota de Plata Antiguo",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+20 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 20
    }
  },
  {
    "id": "armadura_09",
    "nombre": "Peto de la Tormenta",
    "titulo": "Peto de la Tormenta",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+25 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 25
    }
  },
  {
    "id": "armadura_10",
    "nombre": "Armadura de Cristal",
    "titulo": "Armadura de Cristal",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+30 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 30
    }
  },
  {
    "id": "armadura_11",
    "nombre": "Cota de Ceniza",
    "titulo": "Cota de Ceniza",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+35 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 35
    }
  },
  {
    "id": "armadura_12",
    "nombre": "Coraza del Bosque",
    "titulo": "Coraza del Bosque",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+40 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 40
    }
  },
  {
    "id": "armadura_13",
    "nombre": "Armadura de Solsticio",
    "titulo": "Armadura de Solsticio",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+15 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 15
    }
  },
  {
    "id": "armadura_14",
    "nombre": "Cota del Vigía",
    "titulo": "Cota del Vigía",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+20 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 20
    }
  },
  {
    "id": "armadura_15",
    "nombre": "Peto de Rubí",
    "titulo": "Peto de Rubí",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+25 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 25
    }
  },
  {
    "id": "armadura_16",
    "nombre": "Armadura de Zafiro",
    "titulo": "Armadura de Zafiro",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+30 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 30
    }
  },
  {
    "id": "armadura_17",
    "nombre": "Cota del Cronista",
    "titulo": "Cota del Cronista",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+35 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 35
    }
  },
  {
    "id": "armadura_18",
    "nombre": "Coraza del Fénix",
    "titulo": "Coraza del Fénix",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+40 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 40
    }
  },
  {
    "id": "armadura_19",
    "nombre": "Armadura de Ébano",
    "titulo": "Armadura de Ébano",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+15 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 15
    }
  },
  {
    "id": "armadura_20",
    "nombre": "Cota de los Antiguos",
    "titulo": "Cota de los Antiguos",
    "slot": "armadura",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🛡️",
    "efecto": "+20 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 20
    }
  },
  {
    "id": "casco_01",
    "nombre": "Yelmo del Erudito",
    "titulo": "Yelmo del Erudito",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+20 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 20
    }
  },
  {
    "id": "casco_02",
    "nombre": "Corona de Bruma",
    "titulo": "Corona de Bruma",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+30 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 30
    }
  },
  {
    "id": "casco_03",
    "nombre": "Capucha de Acero Rúnico",
    "titulo": "Capucha de Acero Rúnico",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+40 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 40
    }
  },
  {
    "id": "casco_04",
    "nombre": "Yelmo del Vigía",
    "titulo": "Yelmo del Vigía",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+50 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 50
    }
  },
  {
    "id": "casco_05",
    "nombre": "Celada de Plata",
    "titulo": "Celada de Plata",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+60 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 60
    }
  },
  {
    "id": "casco_06",
    "nombre": "Yelmo de la Aurora",
    "titulo": "Yelmo de la Aurora",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+20 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 20
    }
  },
  {
    "id": "casco_07",
    "nombre": "Corona del Sabio",
    "titulo": "Corona del Sabio",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+30 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 30
    }
  },
  {
    "id": "casco_08",
    "nombre": "Capucha de Sombra",
    "titulo": "Capucha de Sombra",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+40 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 40
    }
  },
  {
    "id": "casco_09",
    "nombre": "Yelmo de Escamas",
    "titulo": "Yelmo de Escamas",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+50 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 50
    }
  },
  {
    "id": "casco_10",
    "nombre": "Celada del Sol",
    "titulo": "Celada del Sol",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+60 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 60
    }
  },
  {
    "id": "casco_11",
    "nombre": "Yelmo de Zafiro",
    "titulo": "Yelmo de Zafiro",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+20 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 20
    }
  },
  {
    "id": "casco_12",
    "nombre": "Corona de Estrellas",
    "titulo": "Corona de Estrellas",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+30 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 30
    }
  },
  {
    "id": "casco_13",
    "nombre": "Capucha del Bardo",
    "titulo": "Capucha del Bardo",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+40 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 40
    }
  },
  {
    "id": "casco_14",
    "nombre": "Yelmo de Bronce",
    "titulo": "Yelmo de Bronce",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+50 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 50
    }
  },
  {
    "id": "casco_15",
    "nombre": "Celada de la Marea",
    "titulo": "Celada de la Marea",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+60 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 60
    }
  },
  {
    "id": "casco_16",
    "nombre": "Yelmo del Oráculo",
    "titulo": "Yelmo del Oráculo",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+20 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 20
    }
  },
  {
    "id": "casco_17",
    "nombre": "Corona de Ámbar",
    "titulo": "Corona de Ámbar",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+30 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 30
    }
  },
  {
    "id": "casco_18",
    "nombre": "Capucha de Escarcha",
    "titulo": "Capucha de Escarcha",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+40 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 40
    }
  },
  {
    "id": "casco_19",
    "nombre": "Yelmo de Rubí",
    "titulo": "Yelmo de Rubí",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+50 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 50
    }
  },
  {
    "id": "casco_20",
    "nombre": "Celada del Fénix",
    "titulo": "Celada del Fénix",
    "slot": "casco",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "⛑️",
    "efecto": "+60 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 60
    }
  },
  {
    "id": "escudo_01",
    "nombre": "Broquel de Égida",
    "titulo": "Broquel de Égida",
    "slot": "escudo",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🔰",
    "efecto": "+20 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 20
    }
  },
  {
    "id": "escudo_02",
    "nombre": "Escudo del Bastión",
    "titulo": "Escudo del Bastión",
    "slot": "escudo",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🔰",
    "efecto": "+23 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 23
    }
  },
  {
    "id": "escudo_03",
    "nombre": "Rodela de Luz",
    "titulo": "Rodela de Luz",
    "slot": "escudo",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🔰",
    "efecto": "+26 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 26
    }
  },
  {
    "id": "escudo_04",
    "nombre": "Escudo de Escamas",
    "titulo": "Escudo de Escamas",
    "slot": "escudo",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🔰",
    "efecto": "+29 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 29
    }
  },
  {
    "id": "escudo_05",
    "nombre": "Broquel de Runas",
    "titulo": "Broquel de Runas",
    "slot": "escudo",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🔰",
    "efecto": "+32 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 32
    }
  },
  {
    "id": "escudo_06",
    "nombre": "Escudo de la Marea",
    "titulo": "Escudo de la Marea",
    "slot": "escudo",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🔰",
    "efecto": "+35 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 35
    }
  },
  {
    "id": "escudo_07",
    "nombre": "Rodela del Guardián",
    "titulo": "Rodela del Guardián",
    "slot": "escudo",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🔰",
    "efecto": "+38 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 38
    }
  },
  {
    "id": "escudo_08",
    "nombre": "Escudo de Cristal",
    "titulo": "Escudo de Cristal",
    "slot": "escudo",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🔰",
    "efecto": "+41 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 41
    }
  },
  {
    "id": "escudo_09",
    "nombre": "Broquel de Bronce",
    "titulo": "Broquel de Bronce",
    "slot": "escudo",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🔰",
    "efecto": "+44 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 44
    }
  },
  {
    "id": "escudo_10",
    "nombre": "Escudo del Solsticio",
    "titulo": "Escudo del Solsticio",
    "slot": "escudo",
    "tamano": "Grande",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🔰",
    "efecto": "+47 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 47
    }
  },
  {
    "id": "varita_01",
    "nombre": "Varita de Sauco Arcano",
    "titulo": "Varita de Sauco Arcano",
    "slot": "varita",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🪄",
    "efecto": "x1.1 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.1
    }
  },
  {
    "id": "varita_02",
    "nombre": "Varita de Llama Azul",
    "titulo": "Varita de Llama Azul",
    "slot": "varita",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🪄",
    "efecto": "x1.13 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.13
    }
  },
  {
    "id": "varita_03",
    "nombre": "Varita de Escarcha",
    "titulo": "Varita de Escarcha",
    "slot": "varita",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🪄",
    "efecto": "x1.16 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.16
    }
  },
  {
    "id": "varita_04",
    "nombre": "Varita de Tinta Estelar",
    "titulo": "Varita de Tinta Estelar",
    "slot": "varita",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🪄",
    "efecto": "x1.19 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.19
    }
  },
  {
    "id": "varita_05",
    "nombre": "Varita de Raíz Antiguo",
    "titulo": "Varita de Raíz Antiguo",
    "slot": "varita",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🪄",
    "efecto": "x1.22 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.22
    }
  },
  {
    "id": "varita_06",
    "nombre": "Varita de Cristal Lunar",
    "titulo": "Varita de Cristal Lunar",
    "slot": "varita",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🪄",
    "efecto": "x1.25 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.25
    }
  },
  {
    "id": "varita_07",
    "nombre": "Varita de Bruma Dorada",
    "titulo": "Varita de Bruma Dorada",
    "slot": "varita",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🪄",
    "efecto": "x1.28 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.28
    }
  },
  {
    "id": "varita_08",
    "nombre": "Varita de Tormenta",
    "titulo": "Varita de Tormenta",
    "slot": "varita",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🪄",
    "efecto": "x1.31 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.31
    }
  },
  {
    "id": "varita_09",
    "nombre": "Varita de Ámbar",
    "titulo": "Varita de Ámbar",
    "slot": "varita",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🪄",
    "efecto": "x1.34 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.34
    }
  },
  {
    "id": "varita_10",
    "nombre": "Varita del Oráculo",
    "titulo": "Varita del Oráculo",
    "slot": "varita",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🪄",
    "efecto": "x1.37 de Prestigio en recompensas de lectura",
    "efectos": {
      "multiplicadorPrestigio": 1.37
    }
  },
  {
    "id": "anillo_01",
    "nombre": "Anillo del Alba",
    "titulo": "Anillo del Alba",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+5 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 5
    }
  },
  {
    "id": "anillo_02",
    "nombre": "Sello del Alba",
    "titulo": "Sello del Alba",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+15 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 15
    }
  },
  {
    "id": "anillo_03",
    "nombre": "Aro del Alba",
    "titulo": "Aro del Alba",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+9 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 9
    }
  },
  {
    "id": "anillo_04",
    "nombre": "Sortija del Alba",
    "titulo": "Sortija del Alba",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "anillo_05",
    "nombre": "Círculo del Alba",
    "titulo": "Círculo del Alba",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+13 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 13
    }
  },
  {
    "id": "anillo_06",
    "nombre": "Anillo de la Noche",
    "titulo": "Anillo de la Noche",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+35 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 35
    }
  },
  {
    "id": "anillo_07",
    "nombre": "Sello de la Noche",
    "titulo": "Sello de la Noche",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+5 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 5
    }
  },
  {
    "id": "anillo_08",
    "nombre": "Aro de la Noche",
    "titulo": "Aro de la Noche",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+15 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 15
    }
  },
  {
    "id": "anillo_09",
    "nombre": "Sortija de la Noche",
    "titulo": "Sortija de la Noche",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+9 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 9
    }
  },
  {
    "id": "anillo_10",
    "nombre": "Círculo de la Noche",
    "titulo": "Círculo de la Noche",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "anillo_11",
    "nombre": "Anillo de Zafiro",
    "titulo": "Anillo de Zafiro",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+13 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 13
    }
  },
  {
    "id": "anillo_12",
    "nombre": "Sello de Zafiro",
    "titulo": "Sello de Zafiro",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+35 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 35
    }
  },
  {
    "id": "anillo_13",
    "nombre": "Aro de Zafiro",
    "titulo": "Aro de Zafiro",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+5 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 5
    }
  },
  {
    "id": "anillo_14",
    "nombre": "Sortija de Zafiro",
    "titulo": "Sortija de Zafiro",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+15 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 15
    }
  },
  {
    "id": "anillo_15",
    "nombre": "Círculo de Zafiro",
    "titulo": "Círculo de Zafiro",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+9 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 9
    }
  },
  {
    "id": "anillo_16",
    "nombre": "Anillo de Rubí",
    "titulo": "Anillo de Rubí",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "anillo_17",
    "nombre": "Sello de Rubí",
    "titulo": "Sello de Rubí",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+13 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 13
    }
  },
  {
    "id": "anillo_18",
    "nombre": "Aro de Rubí",
    "titulo": "Aro de Rubí",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+35 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 35
    }
  },
  {
    "id": "anillo_19",
    "nombre": "Sortija de Rubí",
    "titulo": "Sortija de Rubí",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+5 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 5
    }
  },
  {
    "id": "anillo_20",
    "nombre": "Círculo de Rubí",
    "titulo": "Círculo de Rubí",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+15 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 15
    }
  },
  {
    "id": "anillo_21",
    "nombre": "Anillo de Esmeralda",
    "titulo": "Anillo de Esmeralda",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+9 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 9
    }
  },
  {
    "id": "anillo_22",
    "nombre": "Sello de Esmeralda",
    "titulo": "Sello de Esmeralda",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "anillo_23",
    "nombre": "Aro de Esmeralda",
    "titulo": "Aro de Esmeralda",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+13 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 13
    }
  },
  {
    "id": "anillo_24",
    "nombre": "Sortija de Esmeralda",
    "titulo": "Sortija de Esmeralda",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+35 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 35
    }
  },
  {
    "id": "anillo_25",
    "nombre": "Círculo de Esmeralda",
    "titulo": "Círculo de Esmeralda",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+5 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 5
    }
  },
  {
    "id": "anillo_26",
    "nombre": "Anillo de Ámbar #26",
    "titulo": "Anillo de Ámbar #26",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+15 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 15
    }
  },
  {
    "id": "anillo_27",
    "nombre": "Sello de Ámbar #27",
    "titulo": "Sello de Ámbar #27",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+9 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 9
    }
  },
  {
    "id": "anillo_28",
    "nombre": "Aro de Ámbar #28",
    "titulo": "Aro de Ámbar #28",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "anillo_29",
    "nombre": "Sortija de Ámbar #29",
    "titulo": "Sortija de Ámbar #29",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+13 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 13
    }
  },
  {
    "id": "anillo_30",
    "nombre": "Círculo de Ámbar #30",
    "titulo": "Círculo de Ámbar #30",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+35 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 35
    }
  },
  {
    "id": "anillo_31",
    "nombre": "Anillo de Plata #31",
    "titulo": "Anillo de Plata #31",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+5 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 5
    }
  },
  {
    "id": "anillo_32",
    "nombre": "Sello de Plata #32",
    "titulo": "Sello de Plata #32",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+15 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 15
    }
  },
  {
    "id": "anillo_33",
    "nombre": "Aro de Plata #33",
    "titulo": "Aro de Plata #33",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+9 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 9
    }
  },
  {
    "id": "anillo_34",
    "nombre": "Sortija de Plata #34",
    "titulo": "Sortija de Plata #34",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "anillo_35",
    "nombre": "Círculo de Plata #35",
    "titulo": "Círculo de Plata #35",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+13 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 13
    }
  },
  {
    "id": "anillo_36",
    "nombre": "Anillo de Obsidiana #36",
    "titulo": "Anillo de Obsidiana #36",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+35 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 35
    }
  },
  {
    "id": "anillo_37",
    "nombre": "Sello de Obsidiana #37",
    "titulo": "Sello de Obsidiana #37",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+5 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 5
    }
  },
  {
    "id": "anillo_38",
    "nombre": "Aro de Obsidiana #38",
    "titulo": "Aro de Obsidiana #38",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+15 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 15
    }
  },
  {
    "id": "anillo_39",
    "nombre": "Sortija de Obsidiana #39",
    "titulo": "Sortija de Obsidiana #39",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+9 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 9
    }
  },
  {
    "id": "anillo_40",
    "nombre": "Círculo de Obsidiana #40",
    "titulo": "Círculo de Obsidiana #40",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "anillo_41",
    "nombre": "Anillo del Erudito #41",
    "titulo": "Anillo del Erudito #41",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+13 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 13
    }
  },
  {
    "id": "anillo_42",
    "nombre": "Sello del Erudito #42",
    "titulo": "Sello del Erudito #42",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+35 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 35
    }
  },
  {
    "id": "anillo_43",
    "nombre": "Aro del Erudito #43",
    "titulo": "Aro del Erudito #43",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+5 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 5
    }
  },
  {
    "id": "anillo_44",
    "nombre": "Sortija del Erudito #44",
    "titulo": "Sortija del Erudito #44",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+15 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 15
    }
  },
  {
    "id": "anillo_45",
    "nombre": "Círculo del Erudito #45",
    "titulo": "Círculo del Erudito #45",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+9 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 9
    }
  },
  {
    "id": "anillo_46",
    "nombre": "Anillo del Viajero #46",
    "titulo": "Anillo del Viajero #46",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "anillo_47",
    "nombre": "Sello del Viajero #47",
    "titulo": "Sello del Viajero #47",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+13 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 13
    }
  },
  {
    "id": "anillo_48",
    "nombre": "Aro del Viajero #48",
    "titulo": "Aro del Viajero #48",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+35 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 35
    }
  },
  {
    "id": "anillo_49",
    "nombre": "Sortija del Viajero #49",
    "titulo": "Sortija del Viajero #49",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+5 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 5
    }
  },
  {
    "id": "anillo_50",
    "nombre": "Círculo del Viajero #50",
    "titulo": "Círculo del Viajero #50",
    "slot": "anillo",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "💍",
    "efecto": "+15 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 15
    }
  },
  {
    "id": "guante_01",
    "nombre": "Guantes del Escriba",
    "titulo": "Guantes del Escriba",
    "slot": "guante",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🧤",
    "efecto": "+15 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 15
    }
  },
  {
    "id": "guante_02",
    "nombre": "Guanteletes de Escarcha",
    "titulo": "Guanteletes de Escarcha",
    "slot": "guante",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🧤",
    "efecto": "+20 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 20
    }
  },
  {
    "id": "guante_03",
    "nombre": "Guantes de Seda Lunar",
    "titulo": "Guantes de Seda Lunar",
    "slot": "guante",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🧤",
    "efecto": "+25 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 25
    }
  },
  {
    "id": "guante_04",
    "nombre": "Guanteletes de Bronce",
    "titulo": "Guanteletes de Bronce",
    "slot": "guante",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🧤",
    "efecto": "+30 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 30
    }
  },
  {
    "id": "guante_05",
    "nombre": "Guantes de la Bruma",
    "titulo": "Guantes de la Bruma",
    "slot": "guante",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🧤",
    "efecto": "+35 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 35
    }
  },
  {
    "id": "guante_06",
    "nombre": "Guanteletes de Llama",
    "titulo": "Guanteletes de Llama",
    "slot": "guante",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🧤",
    "efecto": "+40 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 40
    }
  },
  {
    "id": "guante_07",
    "nombre": "Guantes del Vigía",
    "titulo": "Guantes del Vigía",
    "slot": "guante",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🧤",
    "efecto": "+45 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 45
    }
  },
  {
    "id": "guante_08",
    "nombre": "Guanteletes de Plata",
    "titulo": "Guanteletes de Plata",
    "slot": "guante",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🧤",
    "efecto": "+50 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 50
    }
  },
  {
    "id": "guante_09",
    "nombre": "Guantes del Sabio",
    "titulo": "Guantes del Sabio",
    "slot": "guante",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🧤",
    "efecto": "+55 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 55
    }
  },
  {
    "id": "guante_10",
    "nombre": "Guanteletes de Ámbar",
    "titulo": "Guanteletes de Ámbar",
    "slot": "guante",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🧤",
    "efecto": "+60 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 60
    }
  },
  {
    "id": "ropa_01",
    "nombre": "Túnica del Erudito",
    "titulo": "Túnica del Erudito",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+10 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 10
    }
  },
  {
    "id": "ropa_02",
    "nombre": "Vestidura de Bruma",
    "titulo": "Vestidura de Bruma",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+14 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 14
    }
  },
  {
    "id": "ropa_03",
    "nombre": "Atuendo del Viajero",
    "titulo": "Atuendo del Viajero",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+18 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 18
    }
  },
  {
    "id": "ropa_04",
    "nombre": "Túnica de Seda Astral",
    "titulo": "Túnica de Seda Astral",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+22 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "ropa_05",
    "nombre": "Vestidura del Bardo",
    "titulo": "Vestidura del Bardo",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+26 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 26
    }
  },
  {
    "id": "ropa_06",
    "nombre": "Atuendo de Lino Rúnico",
    "titulo": "Atuendo de Lino Rúnico",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+10 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 10
    }
  },
  {
    "id": "ropa_07",
    "nombre": "Túnica de Crepúsculo",
    "titulo": "Túnica de Crepúsculo",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+14 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 14
    }
  },
  {
    "id": "ropa_08",
    "nombre": "Vestidura del Cronista",
    "titulo": "Vestidura del Cronista",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+18 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 18
    }
  },
  {
    "id": "ropa_09",
    "nombre": "Atuendo del Bosque",
    "titulo": "Atuendo del Bosque",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+22 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "ropa_10",
    "nombre": "Túnica de Zafiro",
    "titulo": "Túnica de Zafiro",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+26 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 26
    }
  },
  {
    "id": "ropa_11",
    "nombre": "Vestidura de Ámbar",
    "titulo": "Vestidura de Ámbar",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+10 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 10
    }
  },
  {
    "id": "ropa_12",
    "nombre": "Atuendo de la Marea",
    "titulo": "Atuendo de la Marea",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+14 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 14
    }
  },
  {
    "id": "ropa_13",
    "nombre": "Túnica del Oráculo",
    "titulo": "Túnica del Oráculo",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+18 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 18
    }
  },
  {
    "id": "ropa_14",
    "nombre": "Vestidura de Plata",
    "titulo": "Vestidura de Plata",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+22 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "ropa_15",
    "nombre": "Atuendo del Alba",
    "titulo": "Atuendo del Alba",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+26 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 26
    }
  },
  {
    "id": "ropa_16",
    "nombre": "Túnica de Sombra",
    "titulo": "Túnica de Sombra",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+10 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 10
    }
  },
  {
    "id": "ropa_17",
    "nombre": "Vestidura de Esmeralda",
    "titulo": "Vestidura de Esmeralda",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+14 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 14
    }
  },
  {
    "id": "ropa_18",
    "nombre": "Atuendo del Vigía",
    "titulo": "Atuendo del Vigía",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+18 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 18
    }
  },
  {
    "id": "ropa_19",
    "nombre": "Túnica de Rubí",
    "titulo": "Túnica de Rubí",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+22 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "ropa_20",
    "nombre": "Vestidura del Sabio",
    "titulo": "Vestidura del Sabio",
    "slot": "ropa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "👘",
    "efecto": "+26 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 26
    }
  },
  {
    "id": "zapatos_01",
    "nombre": "Botas del Caminante",
    "titulo": "Botas del Caminante",
    "slot": "zapatos",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "🥾",
    "efecto": "+12 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 12
    }
  },
  {
    "id": "zapatos_02",
    "nombre": "Zapatos de Bruma Veloz",
    "titulo": "Zapatos de Bruma Veloz",
    "slot": "zapatos",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "🥾",
    "efecto": "+16 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 16
    }
  },
  {
    "id": "zapatos_03",
    "nombre": "Botines del Vigía",
    "titulo": "Botines del Vigía",
    "slot": "zapatos",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Común",
    "tipo": "pasivo",
    "icono": "🥾",
    "efecto": "+20 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 20
    }
  },
  {
    "id": "zapatos_04",
    "nombre": "Botas de Cuero Rúnico",
    "titulo": "Botas de Cuero Rúnico",
    "slot": "zapatos",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🥾",
    "efecto": "+24 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 24
    }
  },
  {
    "id": "zapatos_05",
    "nombre": "Zapatos del Bardo",
    "titulo": "Zapatos del Bardo",
    "slot": "zapatos",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🥾",
    "efecto": "+28 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 28
    }
  },
  {
    "id": "zapatos_06",
    "nombre": "Botas de Escarcha",
    "titulo": "Botas de Escarcha",
    "slot": "zapatos",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🥾",
    "efecto": "+32 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 32
    }
  },
  {
    "id": "zapatos_07",
    "nombre": "Botines de la Marea",
    "titulo": "Botines de la Marea",
    "slot": "zapatos",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🥾",
    "efecto": "+36 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 36
    }
  },
  {
    "id": "zapatos_08",
    "nombre": "Botas del Explorador",
    "titulo": "Botas del Explorador",
    "slot": "zapatos",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🥾",
    "efecto": "+40 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 40
    }
  },
  {
    "id": "zapatos_09",
    "nombre": "Zapatos de Plata",
    "titulo": "Zapatos de Plata",
    "slot": "zapatos",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🥾",
    "efecto": "+44 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 44
    }
  },
  {
    "id": "zapatos_10",
    "nombre": "Botas del Alba",
    "titulo": "Botas del Alba",
    "slot": "zapatos",
    "tamano": "Pequeño",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🥾",
    "efecto": "+48 Marcapáginas al finalizar una obra",
    "efectos": {
      "marcapaginasBonus": 48
    }
  },
  {
    "id": "capa_01",
    "nombre": "Capa de Sombras",
    "titulo": "Capa de Sombras",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+12 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 12
    }
  },
  {
    "id": "capa_02",
    "nombre": "Manto del Fénix",
    "titulo": "Manto del Fénix",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+17 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 17
    }
  },
  {
    "id": "capa_03",
    "nombre": "Capa de Bruma Plateada",
    "titulo": "Capa de Bruma Plateada",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+22 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "capa_04",
    "nombre": "Manto del Viajero",
    "titulo": "Manto del Viajero",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+27 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 27
    }
  },
  {
    "id": "capa_05",
    "nombre": "Capa de Estrellas",
    "titulo": "Capa de Estrellas",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Poco común",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+32 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 32
    }
  },
  {
    "id": "capa_06",
    "nombre": "Manto del Guardián",
    "titulo": "Manto del Guardián",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+12 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 12
    }
  },
  {
    "id": "capa_07",
    "nombre": "Capa de Tormenta",
    "titulo": "Capa de Tormenta",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+17 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 17
    }
  },
  {
    "id": "capa_08",
    "nombre": "Manto del Erudito",
    "titulo": "Manto del Erudito",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+22 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "capa_09",
    "nombre": "Capa de Crepúsculo",
    "titulo": "Capa de Crepúsculo",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+27 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 27
    }
  },
  {
    "id": "capa_10",
    "nombre": "Manto de Zafiro",
    "titulo": "Manto de Zafiro",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Rara",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+32 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 32
    }
  },
  {
    "id": "capa_11",
    "nombre": "Capa del Bosque",
    "titulo": "Capa del Bosque",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+12 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 12
    }
  },
  {
    "id": "capa_12",
    "nombre": "Manto de Oro Viejo",
    "titulo": "Manto de Oro Viejo",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+17 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 17
    }
  },
  {
    "id": "capa_13",
    "nombre": "Capa del Oráculo",
    "titulo": "Capa del Oráculo",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+22 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "capa_14",
    "nombre": "Manto de Escarcha",
    "titulo": "Manto de Escarcha",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+27 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 27
    }
  },
  {
    "id": "capa_15",
    "nombre": "Capa de la Marea",
    "titulo": "Capa de la Marea",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Épica",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+32 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 32
    }
  },
  {
    "id": "capa_16",
    "nombre": "Manto del Bardo",
    "titulo": "Manto del Bardo",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+12 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 12
    }
  },
  {
    "id": "capa_17",
    "nombre": "Capa de Rubí",
    "titulo": "Capa de Rubí",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+17 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 17
    }
  },
  {
    "id": "capa_18",
    "nombre": "Manto del Cronista",
    "titulo": "Manto del Cronista",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+22 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 22
    }
  },
  {
    "id": "capa_19",
    "nombre": "Capa de Seda Nocturna",
    "titulo": "Capa de Seda Nocturna",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+27 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 27
    }
  },
  {
    "id": "capa_20",
    "nombre": "Manto del Alba",
    "titulo": "Manto del Alba",
    "slot": "capa",
    "tamano": "Mediano",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+32 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 32
    }
  }
];

export const CATALOGO_OBJETOS = [...BANCO_OBJETOS_MAGICOS, ...NUEVOS_OBJETOS_EQUIPO];

export const OBJETOS_DATA = CATALOGO_OBJETOS;

export const BANCO_SEGUIDORES = [
  {
    "id": "bartholomew_buho",
    "nombre": "Bartholomew, el Búho Bibliotecario",
    "titulo": "Bartholomew, el Búho Bibliotecario",
    "descripcion": "Vigila los estantes altos y revisa que cada obra vuelva a su sitio.",
    "frase": "Hoo... Menos mal que este tomo tenía un índice decente.",
    "frasesFinalLectura": [
      "Hoo... Menos mal que este tomo tenía un índice decente.",
      "Un buen índice ahorra horas de vuelo entre estanterías."
    ],
    "icono": "🦉",
    "rareza": "Común",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "sabiduria": 1,
      "inteligencia": 1,
      "prestigioBonus": 15
    }
  },
  {
    "id": "ignis_diablillo",
    "nombre": "Ignis, el Pequeño Diablillo de la Biblioteca",
    "titulo": "Ignis, el Pequeño Diablillo de la Biblioteca",
    "descripcion": "Chispa traviesa que revolotea entre lomos antiguos sin quemar ninguno.",
    "frase": "¡Ji, ji! El lomo de este libro crujía deliciosamente al cerrarse.",
    "frasesFinalLectura": [
      "¡Ji, ji! El lomo de este libro crujía deliciosamente al cerrarse.",
      "¡Qué buen calor desprende una lectura bien terminada!"
    ],
    "icono": "🔥",
    "rareza": "Común",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "destreza": 1,
      "mente": 1,
      "xpBonus": 10
    }
  },
  {
    "id": "lyra_cronista",
    "nombre": "Lyra, la Aprendiza de Cronista",
    "titulo": "Lyra, la Aprendiza de Cronista",
    "descripcion": "Anota cada capítulo y cada giro digno de memoria en su cuaderno.",
    "frase": "¡Anotado en los registros del Gremio! ¿Cuál será nuestra próxima aventura?",
    "frasesFinalLectura": [
      "¡Anotado en los registros del Gremio! ¿Cuál será nuestra próxima aventura?",
      "Cada página leída es una línea más en la historia del Cónclave."
    ],
    "icono": "📜",
    "rareza": "Común",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "inteligencia": 1,
      "carisma": 1,
      "marcapaginasBonus": 1
    }
  },
  {
    "id": "sir_pounce_gato",
    "nombre": "Sir Pounce, el Gato Errante del Cónclave",
    "titulo": "Sir Pounce, el Gato Errante del Cónclave",
    "descripcion": "Felino de paso silencioso que reclama la mejor esquina de la mesa.",
    "frase": "Prrr... Dormir encima de este libro abierto ha mejorado mi sabiduría.",
    "frasesFinalLectura": [
      "Prrr... Dormir encima de este libro abierto ha mejorado mi sabiduría.",
      "Miau. He aprobado el ritmo de esta lectura."
    ],
    "icono": "🐱",
    "rareza": "Común",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "suerte": 1,
      "constitucion": 1,
      "prestigioBonus": 10
    }
  },
  {
    "id": "orangutan",
    "nombre": "Mascota: Orangután Asesino",
    "titulo": "Mascota: Orangután Asesino",
    "descripcion": "Presencia imponente de la calle Morgue con instinto arrollador.",
    "frase": "¡Uh uh uhhhhh!",
    "frasesFinalLectura": [
      "¡Uh uh uhhhhh!"
    ],
    "icono": "🦧",
    "rareza": "Rara",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "fuerza": 3,
      "prestigioBonus": 40
    }
  },
  {
    "id": "t_rex",
    "nombre": "Mascota: T-Rex Simpático",
    "titulo": "Mascota: T-Rex Simpático",
    "descripcion": "Un compañero prehistórico enorme pero sorprendentemente atento.",
    "frase": "Grrrrrrrrrrrrr",
    "frasesFinalLectura": [
      "Grrrrrrrrrrrrr",
      "Sniff...",
      "Woooooooooooo",
      "Burrrrrrrrrrrr"
    ],
    "icono": "🦖",
    "rareza": "Rara",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "fuerza": 3,
      "constitucion": 1,
      "prestigioBonus": 40
    }
  },
  {
    "id": "racoon",
    "nombre": "Mascota: Rocket Raccoon",
    "titulo": "Mascota: Rocket Raccoon",
    "descripcion": "Ingenioso, deslenguado y siempre listo para improvisar un plan.",
    "frase": "¡Nosotros somos los malditos Guardianes de la Galaxia!",
    "frasesFinalLectura": [
      "¡Nosotros somos los malditos Guardianes de la Galaxia!",
      "¡NO SOY UN MAPACHE!",
      "¡Necesito el ojo de ese tipo!"
    ],
    "icono": "🦝",
    "rareza": "Rara",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "destreza": 2,
      "fuerza": 1,
      "xpBonus": 20
    }
  },
  {
    "id": "robot",
    "nombre": "Mascota: Maximus Prime",
    "titulo": "Mascota: Maximus Prime",
    "descripcion": "Coloso metálico de voz grave y sentido solemne del deber.",
    "frase": "¡Soy Maximus Prime!",
    "frasesFinalLectura": [
      "¡Soy Maximus Prime!",
      "¡Ch-ch-ch-ch-ch-k-k-k!",
      "Autobots, ¡avancen!",
      "El destino rara vez nos llama en el momento que elegimos."
    ],
    "icono": "🤖",
    "rareza": "Rara",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "fuerza": 2,
      "constitucion": 2,
      "prestigioBonus": 35
    }
  },
  {
    "id": "vampiro",
    "nombre": "Seguidor: Drácula",
    "titulo": "Seguidor: Drácula",
    "descripcion": "Aristócrata nocturno que observa tus lecturas con elegancia sombría.",
    "frase": "Interesante... aunque esperaba un poco más de sangre.",
    "frasesFinalLectura": [
      "Interesante... aunque esperaba un poco más de sangre.",
      "Otra lectura terminada. Brindo por ti... yo pongo la sangre, digo el vino...",
      "Has sobrevivido a otro libro. Una habilidad admirable para un mortal.",
      "Yo habría leído más rápido, pero los vampiros tenemos horarios complicados."
    ],
    "icono": "🧛",
    "rareza": "Rara",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "carisma": 2,
      "fuerza": 1,
      "corazon": -2,
      "prestigioBonus": 30
    }
  },
  {
    "id": "elfo",
    "nombre": "Seguidor: Legolas",
    "titulo": "Seguidor: Legolas",
    "descripcion": "Arquero élfico de vista aguda y paso ligero sobre la nieve.",
    "frase": "Una lectura digna de las canciones de los elfos.",
    "frasesFinalLectura": [
      "Una lectura digna de las canciones de los elfos.",
      "He visto muchas cosas en mis largos años... pero este final me sorprendió.",
      "Otro libro completado. Tus ojos son rápidos, humano."
    ],
    "icono": "🧝",
    "rareza": "Rara",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "destreza": 2,
      "sabiduria": 1,
      "prestigioBonus": 30
    }
  },
  {
    "id": "luis",
    "nombre": "Seguidor: Luis (Pitufo Gruñón)",
    "titulo": "Seguidor: Luis (Pitufo Gruñón)",
    "descripcion": "Nunca le gusta nada, pero no se pierde ni un final de capítulo.",
    "frase": "Pues a mí no me ha gustado.",
    "frasesFinalLectura": [
      "Pues a mí no me ha gustado.",
      "¿Ya está? Menuda pérdida de tiempo.",
      "He leído cosas peores. Pero pocas.",
      "Otro libro terminado... fantástico. Qué emocionante."
    ],
    "icono": "🤬",
    "rareza": "Rara",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "constitucion": 1,
      "mente": -1,
      "prestigioBonus": 10
    }
  },
  {
    "id": "sherlock_aprendiz",
    "nombre": "El Sabueso de Baker Street",
    "titulo": "El Sabueso de Baker Street",
    "descripcion": "Observa cada detalle que otros pasan por alto antes de sacar conclusiones.",
    "frase": "Elemental: el desenlace estaba oculto en el segundo capítulo.",
    "frasesFinalLectura": [
      "Elemental: el desenlace estaba oculto en el segundo capítulo.",
      "Una vez descartado lo imposible, queda la verdad del texto."
    ],
    "icono": "🕵️",
    "rareza": "Rara",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "inteligencia": 2,
      "sabiduria": 1,
      "xpBonus": 15
    }
  },
  {
    "id": "bardo_errante",
    "nombre": "Valerio, el Bardo Errante",
    "titulo": "Valerio, el Bardo Errante",
    "descripcion": "Afina su laúd para convertir tus lecturas en baladas de taberna.",
    "frase": "¡Un estribillo más para la crónica del caminante!",
    "frasesFinalLectura": [
      "¡Un estribillo más para la crónica del caminante!",
      "Los versos perduran cuando alguien los lee en voz alta."
    ],
    "icono": "🎻",
    "rareza": "Común",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "carisma": 2,
      "corazon": 1,
      "prestigioBonus": 20
    }
  },
  {
    "id": "golem_pergamino",
    "nombre": "Gólem de Pergamino y Cola",
    "titulo": "Gólem de Pergamino y Cola",
    "descripcion": "Guardia silencioso hecho de pliegos prensados y tenacidad.",
    "frase": "Página... cerrada... registro... firme.",
    "frasesFinalLectura": [
      "Página... cerrada... registro... firme.",
      "Nada se pierde cuando queda cosido con firmeza."
    ],
    "icono": "🗿",
    "rareza": "Rara",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "constitucion": 2,
      "fuerza": 1,
      "marcapaginasBonus": 1
    }
  },
  {
    "id": "cuervo_mensajero",
    "nombre": "Corvus, el Cuervo de los Archivos",
    "titulo": "Corvus, el Cuervo de los Archivos",
    "descripcion": "Trae noticias de otros reinos y vigila desde las cornisas.",
    "frase": "¡Cras! Otra crónica lista para cruzar las fronteras.",
    "frasesFinalLectura": [
      "¡Cras! Otra crónica lista para cruzar las fronteras.",
      "Las plumas negras conocen todos los caminos."
    ],
    "icono": "🐦‍⬛",
    "rareza": "Común",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "destreza": 1,
      "suerte": 1,
      "prestigioBonus": 15
    }
  },
  {
    "id": "musa_versos",
    "nombre": "Calíope de la Tinta Clara",
    "titulo": "Calíope de la Tinta Clara",
    "descripcion": "Acompaña las lecturas sensibles con serenidad y mirada lúcida.",
    "frase": "A veces una sola frase ilumina todo un viaje.",
    "frasesFinalLectura": [
      "A veces una sola frase ilumina todo un viaje.",
      "La emoción honesta deja huella mucho más allá del final."
    ],
    "icono": "✨",
    "rareza": "Épica",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "corazon": 2,
      "sabiduria": 1,
      "xpBonus": 20
    }
  },
  {
    "id": "cartografo_estelar",
    "nombre": "Orión, el Cartógrafo de Mundos",
    "titulo": "Orión, el Cartógrafo de Mundos",
    "descripcion": "Traza mapas de galaxias, ciudades futuras y geografías imposibles.",
    "frase": "Coordenadas fijadas: un nuevo universo explorado.",
    "frasesFinalLectura": [
      "Coordenadas fijadas: un nuevo universo explorado.",
      "Cada libro abre una frontera que antes no existía en el mapa."
    ],
    "icono": "🪐",
    "rareza": "Épica",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "inteligencia": 2,
      "mente": 1,
      "prestigioBonus": 30
    }
  },
  {
    "id": "filosofo_ambulante",
    "nombre": "Sócrates de la Plaza",
    "titulo": "Sócrates de la Plaza",
    "descripcion": "Responde a casi todo con una pregunta afilada y calmada.",
    "frase": "¿Seguro que sabes qué significa haber terminado este libro?",
    "frasesFinalLectura": [
      "¿Seguro que sabes qué significa haber terminado este libro?",
      "Solo sé que cada lectura abre diez preguntas nuevas."
    ],
    "icono": "🏛️",
    "rareza": "Épica",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "sabiduria": 2,
      "inteligencia": 1,
      "xpBonus": 20
    }
  },
  {
    "id": "sombra_medianoche",
    "nombre": "Sombra de Medianoche",
    "titulo": "Sombra de Medianoche",
    "descripcion": "Silueta quieta que acompaña las lecturas más inquietantes de la noche.",
    "frase": "La oscuridad no asusta a quien sabe leer entre líneas.",
    "frasesFinalLectura": [
      "La oscuridad no asusta a quien sabe leer entre líneas.",
      "El silencio de la madrugada hace resonar cada palabra."
    ],
    "icono": "🌑",
    "rareza": "Rara",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "mente": 2,
      "destreza": 1,
      "prestigioBonus": 25
    }
  },
  {
    "id": "gran_maestre_pergaminos",
    "nombre": "Archivero Mayor Aldous",
    "titulo": "Archivero Mayor Aldous",
    "descripcion": "Veterano guardián del Cónclave que honra cada obra completada.",
    "frase": "Tu nombre queda bien asentado en los anales del Gremio.",
    "frasesFinalLectura": [
      "Tu nombre queda bien asentado en los anales del Gremio.",
      "La constancia del lector es el cimiento de esta hermandad."
    ],
    "icono": "🧙‍♂️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "efectos": {
      "sabiduria": 2,
      "carisma": 1,
      "prestigioBonus": 45,
      "marcapaginasBonus": 1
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
    CATALOGO_OBJETOS.find(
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
 * los objetos mágicos equipados en una lectura o reto.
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
    if (itemMochila && typeof itemMochila === "object" && itemMochila.equipado === false) {
      return;
    }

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
    CATALOGO_OBJETOS[Math.floor(Math.random() * CATALOGO_OBJETOS.length)];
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
