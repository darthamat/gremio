export * from "./data/index.js";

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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
    "equipado": false,
    "efectos": {
      "inteligencia": 2,
      "sabiduria": 2,
      "prestigioBonus": 40,
      "xpBonus": 20
    }
  },
  {
    "id": "glamdring_martillo_enemigos",
    "nombre": "Glamdring, el Martillo de los Enemigos",
    "titulo": "Glamdring, el Martillo de los Enemigos",
    "descripcion": "Hoja élfica de filo pálido que parece cobrar brillo cada vez que abres un tomo de alta aventura.",
    "efecto": "+2 Fuerza · +2 Sabiduría · +35 Prestigio y +20 XP en Fantasía",
    "icono": "⚔️",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "arma",
    "tamano": "Grande",
    "manos": 1,
    "unico": "true",
    "equipado": false,
    "efectos": {
      "fuerza": 2,
      "sabiduria": 2,
      "prestigioBonus": 35,
      "xpBonus": 20,
      "generos": ["fantasia", "fantasía"]
    }
  },
  {
    "id": "tiara_princesa_donut",
    "nombre": "Tiara de la Princesa Donut",
    "titulo": "Tiara de la Princesa Donut",
    "descripcion": "Corona diminuta pero exigente, digna de una gata con más drama, actitud y carisma que medio reino.",
    "efecto": "+30 Carisma · +2000 XP y +2500 Prestigio",
    "icono": "👑",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "casco",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "carisma": 30,
      "xpBonus": 2000,
      "prestigioBonus": 2500
    }
  },
  {
    "id": "anillo_unico_tinta",
    "nombre": "El Anillo Único",
    "titulo": "El Anillo Único",
    "descripcion": "Oro liso grabado con runas arcanas: pesa más de lo que parece y exige prudencia a quien lo ciñe.",
    "efecto": "+20 Mente · +10 Suerte · Multiplicador Prestigio x5",
    "icono": "💍",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "anillo",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "mente": 20,
      "suerte": 10,
      "multiplicadorPrestigio": 5
    }
  },
  {
    "id": "lechuza_nieve_mensajera",
    "nombre": "Lechuza de Nieve Mensajera",
    "titulo": "Lechuza de Nieve Mensajera",
    "descripcion": "Plumaje blanco como el invierno que llega silenciosa trayendo cartas, avisos y nuevos libros.",
    "efecto": "+2 Destreza · +20 XP y +2 Marcapáginas",
    "icono": "🦉",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "destreza": 2,
      "xpBonus": 20,
      "marcapaginasBonus": 2
    }
  },
  {
    "id": "hoja_sable_sith",
    "nombre": "Sable Láser Carmesí del Lord Oscuro",
    "titulo": "Sable Láser Carmesí del Lord Oscuro",
    "descripcion": "Zumbido grave y resplandor escarlata que corta de raíz las distracciones en lecturas de Ciencia Ficción.",
    "efecto": "+2 Fuerza · +1 Mente · +30 Prestigio y +25 XP en Ciencia Ficción",
    "icono": "🔴",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "unico": "true",
    "equipado": false,
    "efectos": {
      "fuerza": 2,
      "mente": 1,
      "prestigioBonus": 30,
      "xpBonus": 25,
      "generos": ["ciencia ficcion", "ciencia ficción"]
    }
  },
  {
    "id": "gafas_redondas_joven_mago",
    "nombre": "Gafas Redondas del Aprendiz de Magia",
    "titulo": "Gafas Redondas del Aprendiz de Magia",
    "descripcion": "Montura redonda ligeramente torcida que enfoca hasta la última nota al pie en noches eternas.",
    "efecto": "+2 Inteligencia · +1 Sabiduría · +20 XP",
    "icono": "👓",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "inteligencia": 2,
      "sabiduria": 1,
      "xpBonus": 20
    }
  },
  {
    "id": "chapines_rojos_camino_baldosas",
    "nombre": "Chapines Rojos de las Baldosas Doradas",
    "titulo": "Chapines Rojos de las Baldosas Doradas",
    "descripcion": "Brillan con un fulgor rubí cada vez que emprendes un viaje literario más allá del hogar.",
    "efecto": "+2 Destreza · +2 Corazón · +25 Prestigio y +2 Marcapáginas",
    "icono": "👠",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "zapatos",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "destreza": 2,
      "corazon": 2,
      "prestigioBonus": 25,
      "marcapaginasBonus": 2
    }
  },
  {
    "id": "stormbringer_portadora_tormentas",
    "nombre": "Stormbringer, Portadora de Tormentas",
    "titulo": "Stormbringer, Portadora de Tormentas",
    "descripcion": "Espada rúnica oscura que murmura truenos y devora la calma en historias intensas y sombrías.",
    "efecto": "+3 Fuerza · +40 Prestigio en Fantasía y Terror",
    "icono": "⚡",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "arma",
    "tamano": "Grande",
    "manos": 2,
    "unico": "true",
    "equipado": false,
    "efectos": {
      "fuerza": 3,
      "prestigioBonus": 40,
      "generos": ["fantasia", "fantasía", "terror"]
    }
  },
  {
    "id": "excalibur_soberania_avalon",
    "nombre": "Excalibur, Hoja de Soberanía",
    "titulo": "Excalibur, Hoja de Soberanía",
    "descripcion": "Forjada en brumas legendarias, consagra a quien sostiene la constancia capítulo a capítulo.",
    "efecto": "+2 Fuerza · +2 Carisma · Multiplicador Prestigio x1.5",
    "icono": "🗡️",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "arma",
    "tamano": "Grande",
    "manos": 1,
    "unico": "true",
    "equipado": false,
    "efectos": {
      "fuerza": 2,
      "carisma": 2,
      "multiplicadorPrestigio": 1.5
    }
  },
  {
    "id": "baston_cronista_antiguo",
    "nombre": "Bastón del Cronista de Alejandría",
    "titulo": "Bastón del Cronista de Alejandría",
    "descripcion": "Madera pulida por siglos de archivos que conserva la memoria de imperios, crónicas y tratados.",
    "efecto": "+2 Sabiduría · +2 Inteligencia · +35 Prestigio en Histórica",
    "icono": "🦯",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "varita",
    "tamano": "Mediano",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "sabiduria": 2,
      "inteligencia": 2,
      "prestigioBonus": 35,
      "generos": ["historica", "histórica", "no ficcion", "no ficción"]
    }
  },
  {
    "id": "cuaderno_notas_del_viajero",
    "nombre": "Cuaderno de Campo del Viajero",
    "titulo": "Cuaderno de Campo del Viajero",
    "descripcion": "Hojas rayadas llenas de mapas improvisados, citas subrayadas y rutas marcadas a lápiz.",
    "efecto": "+2 Inteligencia · +20 XP y +2 Marcapáginas",
    "icono": "📓",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "inteligencia": 2,
      "xpBonus": 20,
      "marcapaginasBonus": 2
    }
  },
  {
    "id": "brújula_norte_verdadero",
    "nombre": "Brújula del Norte Incierto",
    "titulo": "Brújula del Norte Incierto",
    "descripcion": "No señala el polo magnético, sino aquello que más anhela descubrir el lector en cada relato.",
    "efecto": "+2 Suerte · +1 Sabiduría · +25 Prestigio",
    "icono": "🧭",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "suerte": 2,
      "sabiduria": 1,
      "prestigioBonus": 25
    }
  },
  {
    "id": "reloj_bolsillo_conejo_blanco",
    "nombre": "Reloj de Bolsillo del Conejo Blanco",
    "titulo": "Reloj de Bolsillo del Conejo Blanco",
    "descripcion": "Su tic-tac apresurado recuerda que siempre es tarde para posponer una buena lectura.",
    "efecto": "+2 Destreza · -1 Fatiga · +20 XP",
    "icono": "⏱️",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "destreza": 2,
      "fatiga": -1,
      "xpBonus": 20
    }
  },
  {
    "id": "botella_mensaje_alta_mar",
    "nombre": "Botella con Mensaje de Alta Mar",
    "titulo": "Botella con Mensaje de Alta Mar",
    "descripcion": "Vidrio verdoso sellado con lacre salino que encierra aventuras de naufragios, corsarios y puertos.",
    "efecto": "+1 Suerte · +2 Corazón · +30 Prestigio en Aventura e Histórica",
    "icono": "🍾",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "suerte": 1,
      "corazon": 2,
      "prestigioBonus": 30,
      "generos": ["aventura", "historica", "histórica"]
    }
  },
  {
    "id": "máquina_escribir_crónica",
    "nombre": "Tecla de Oro de la Máquina de Escribir",
    "titulo": "Tecla de Oro de la Máquina de Escribir",
    "descripcion": "Golpea con un chasquido limpio cada gran escena que queda grabada en tu memoria.",
    "efecto": "+2 Inteligencia · +1 Carisma · +25 XP en Ficción",
    "icono": "⌨️",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "inteligencia": 2,
      "carisma": 1,
      "xpBonus": 25,
      "generos": ["ficcion", "ficción"]
    }
  },
  {
    "id": "cámara_cronista_guerra",
    "nombre": "Lente del Corresponsal de Guerra",
    "titulo": "Lente del Corresponsal de Guerra",
    "descripcion": "Captura con crudeza y dignidad los momentos decisivos de la historia humana.",
    "efecto": "+2 Sabiduría · +1 Constitución · +35 Prestigio en Histórica",
    "icono": "📷",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "sabiduria": 2,
      "constitucion": 1,
      "prestigioBonus": 35,
      "generos": ["historica", "histórica"]
    }
  },
  {
    "id": "pluma_ganso_cortesano",
    "nombre": "Pluma de Ganso de la Corte",
    "titulo": "Pluma de Ganso de la Corte",
    "descripcion": "Elegante y afilada, ideal para descifrar intrigas palaciegas, cartas secretas y alianzas.",
    "efecto": "+2 Carisma · +1 Inteligencia · +30 Prestigio en Histórica y Romance",
    "icono": "🪶",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "carisma": 2,
      "inteligencia": 1,
      "prestigioBonus": 30,
      "generos": ["historica", "histórica", "romance"]
    }
  },
  {
    "id": "lámpara_genio_deseos",
    "nombre": "Lámpara de Bronce del Genio",
    "titulo": "Lámpara de Bronce del Genio",
    "descripcion": "Al frotar su superficie surgen maravillas inesperadas entre las páginas de cualquier cuento.",
    "efecto": "+2 Suerte · +2 Carisma · +25 XP y +25 Prestigio",
    "icono": "🪔",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Mediano",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "suerte": 2,
      "carisma": 2,
      "xpBonus": 25,
      "prestigioBonus": 25
    }
  },
  {
    "id": "mapa_tesoro_isla_calavera",
    "nombre": "Mapa de la Isla del Tesoro",
    "titulo": "Mapa de la Isla del Tesoro",
    "descripcion": "Pergamino salpicado de tinta roja donde cada capítulo acerca un paso más al botín.",
    "efecto": "+2 Destreza · +1 Suerte · +3 Marcapáginas",
    "icono": "🗺️",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "destreza": 2,
      "suerte": 1,
      "marcapaginasBonus": 3
    }
  },
  {
    "id": "cuerda_elfica_escalada",
    "nombre": "Cuerda Élfrica de Hilo Plateado",
    "titulo": "Cuerda Élfrica de Hilo Plateado",
    "descripcion": "Ligera, resistente y fácil de anudar: ayuda a superar las sagas más escarpadas sin soltarse.",
    "efecto": "+2 Constitución · +1 Destreza · +25 Prestigio",
    "icono": "🪢",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Mediano",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "constitucion": 2,
      "destreza": 1,
      "prestigioBonus": 25
    }
  },
  {
    "id": "linterna_faro_bruma",
    "nombre": "Linterna del Faro en la Bruma",
    "titulo": "Linterna del Faro en la Bruma",
    "descripcion": "Rasga la niebla espesa de los relatos góticos, el misterio y las costas solitarias.",
    "efecto": "+2 Sabiduría · +1 Mente · +30 Prestigio en Misterio y Terror",
    "icono": "🔦",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Mediano",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "sabiduria": 2,
      "mente": 1,
      "prestigioBonus": 30,
      "generos": ["misterio", "terror", "novela negra"]
    }
  },
  {
    "id": "medalla_explorador_polar",
    "nombre": "Medalla del Explorador Polar",
    "titulo": "Medalla del Explorador Polar",
    "descripcion": "Condecoración forjada para quienes resisten el hielo de las grandes expediciones y epopeyas.",
    "efecto": "+3 Constitución · -1 Fatiga · +30 Prestigio",
    "icono": "🏅",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "constitucion": 3,
      "fatiga": -1,
      "prestigioBonus": 30
    }
  },
  {
    "id": "tintero_poeta_maldito",
    "nombre": "Tintero del Poeta Nocturno",
    "titulo": "Tintero del Poeta Nocturno",
    "descripcion": "Guarda versos que arden en silencio y despiertan emociones intensas en cada estrofa.",
    "efecto": "+2 Corazón · +2 Sabiduría · +25 XP en Poesía y Ficción",
    "icono": "✒️",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "corazon": 2,
      "sabiduria": 2,
      "xpBonus": 25,
      "generos": ["poesia", "poesía", "ficcion", "ficción"]
    }
  },
  {
    "id": "cetro_orador_senado",
    "nombre": "Cetro del Orador del Senado",
    "titulo": "Cetro del Orador del Senado",
    "descripcion": "Emblema de elocuencia y debate que da peso a los discursos, ensayos y crónicas políticas.",
    "efecto": "+2 Carisma · +2 Inteligencia · +30 Prestigio en No Ficción e Histórica",
    "icono": "🏛️",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "varita",
    "tamano": "Mediano",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "carisma": 2,
      "inteligencia": 2,
      "prestigioBonus": 30,
      "generos": ["no ficcion", "no ficción", "historica", "histórica"]
    }
  },
  {
    "id": "rosario_monasterio_antiguo",
    "nombre": "Cuentas del Claustro Silencioso",
    "titulo": "Cuentas del Claustro Silencioso",
    "descripcion": "Madera oscura desgastada por horas de lectura pausada, reflexión y recogimiento.",
    "efecto": "+2 Mente · +2 Sabiduría · -1 Fatiga",
    "icono": "📿",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "mente": 2,
      "sabiduria": 2,
      "fatiga": -1
    }
  },
  {
    "id": "prismáticos_vigia_estelar",
    "nombre": "Prismáticos del Vigía Estelar",
    "titulo": "Prismáticos del Vigía Estelar",
    "descripcion": "Lentes tratados que amplían horizontes lejanos, estaciones orbitales y mundos por descubrir.",
    "efecto": "+2 Inteligencia · +1 Destreza · +25 XP en Ciencia Ficción",
    "icono": "🔭",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Mediano",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "inteligencia": 2,
      "destreza": 1,
      "xpBonus": 25,
      "generos": ["ciencia ficcion", "ciencia ficción"]
    }
  },
  {
    "id": "sello_notario_real",
    "nombre": "Sello Lacrado del Canciller",
    "titulo": "Sello Lacrado del Canciller",
    "descripcion": "Atestigua pactos, tratados y crónicas oficiales con la solemnidad de un documento histórico.",
    "efecto": "+2 Sabiduría · +1 Carisma · +35 Prestigio",
    "icono": "🔏",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "sabiduria": 2,
      "carisma": 1,
      "prestigioBonus": 35
    }
  },
  {
    "id": "carta_nautica_mares_sur",
    "nombre": "Carta Náutica de los Mares del Sur",
    "titulo": "Carta Náutica de los Mares del Sur",
    "descripcion": "Vientos alisios, archipiélagos y corrientes trazados con precisión para grandes travesías.",
    "efecto": "+2 Destreza · +1 Sabiduría · +2 Marcapáginas y +20 Prestigio",
    "icono": "⚓",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "destreza": 2,
      "sabiduria": 1,
      "marcapaginasBonus": 2,
      "prestigioBonus": 20
    }
  },
  {
    "id": "corazon_tinta_eterna",
    "nombre": "Medallón del Corazón de Tinta",
    "titulo": "Medallón del Corazón de Tinta",
    "descripcion": "Late suavemente ante las historias que cambian la mirada de quien las lee hasta el final.",
    "efecto": "+3 Corazón · +20 XP y +25 Prestigio",
    "icono": "❤️",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Pequeño",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "corazon": 3,
      "xpBonus": 20,
      "prestigioBonus": 25
    }
  },
  {
    "id": "codice_dorado_archimago",
    "nombre": "Códice Dorado de la Gran Memoria",
    "titulo": "Códice Dorado de la Gran Memoria",
    "descripcion": "Reúne los ecos de mil lecturas concluidas en un volumen de tapas doradas e inagotables.",
    "efecto": "+2 Sabiduría · +2 Inteligencia · Multiplicador Prestigio x1.5 y +25 XP",
    "icono": "📖",
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "slot": "pequeno",
    "tamano": "Mediano",
    "unico": "true",
    "equipado": false,
    "efectos": {
      "sabiduria": 2,
      "inteligencia": 2,
      "multiplicadorPrestigio": 1.5,
      "xpBonus": 25
    }
  }
].map((obj) => ({ ...obj, unico: "true" }));

export const NUEVOS_OBJETOS_EQUIPO = [
  {
    "id": "arma_1m_01",
    "nombre": "Espada de la Aurora",
    "titulo": "Espada de la Aurora",
    "slot": "arma",
    "tamano": "Mediano",
    "manos": 1,
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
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
    "unico": "true",
    "equipado": false,
    "rareza": "Legendaria",
    "tipo": "pasivo",
    "icono": "🧥",
    "efecto": "+32 de Prestigio al completar lecturas",
    "efectos": {
      "prestigioBonus": 32
    }
  }
].map((obj) => ({ ...obj, unico: "true" }));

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
    "unico": "true",
    "prestigioRequerido": 25,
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
    "unico": "true",
    "prestigioRequerido": 0,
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
    "unico": "true",
    "prestigioRequerido": 0,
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
    "unico": "true",
    "prestigioRequerido": 0,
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
    "unico": "true",
    "prestigioRequerido": 180,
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
    "unico": "true",
    "prestigioRequerido": 200,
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
    "unico": "true",
    "prestigioRequerido": 160,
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
    "unico": "true",
    "prestigioRequerido": 220,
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
    "unico": "true",
    "prestigioRequerido": 240,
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
    "unico": "true",
    "prestigioRequerido": 250,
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
    "unico": "true",
    "prestigioRequerido": 120,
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
    "unico": "true",
    "prestigioRequerido": 175,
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
    "unico": "true",
    "prestigioRequerido": 50,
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
    "unico": "true",
    "prestigioRequerido": 190,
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
    "unico": "true",
    "prestigioRequerido": 40,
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
    "unico": "true",
    "prestigioRequerido": 320,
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
    "unico": "true",
    "prestigioRequerido": 360,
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
      "¿Seguro que sabes qué significa haber terminado este libro.",
      "Solo sé que cada lectura abre diez preguntas nuevas."
    ],
    "icono": "🏛️",
    "rareza": "Épica",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 380,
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
    "unico": "true",
    "prestigioRequerido": 210,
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
    "unico": "true",
    "prestigioRequerido": 550,
    "efectos": {
      "sabiduria": 2,
      "carisma": 1,
      "prestigioBonus": 45,
      "marcapaginasBonus": 1
    }
  },


















{
    "id": "sherlock_holmes_legendario",
    "nombre": "Sherlock Holmes",
    "titulo": "Sherlock Holmes",
    "descripcion": "Consultor de Baker Street que resuelve el misterio de cada trama antes de la última página.",
    "frase": "Cuando has eliminado lo imposible, lo que queda, por improbable que parezca, es la verdad.",
    "frasesFinalLectura": [
      "Cuando has eliminado lo imposible, lo que queda, por improbable que parezca, es la verdad.",
      "El juego ha comenzado en la primera página y ha concluido en la última.",
      "Un lector atento ve diez indicios donde otros apenas ven tinta."
    ],
    "icono": "🔍",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 650,
    "efectos": {
      "inteligencia": 3,
      "sabiduria": 2,
      "xpBonus": 30
    }
  },
  {
    "id": "dr_john_watson",
    "nombre": "Doctor John Watson",
    "titulo": "Doctor John Watson",
    "descripcion": "Médico militar, cronista fiel y contrapunto indispensable en las investigaciones más difíciles.",
    "frase": "He anotado cada detalle del caso en mi cuaderno antes de que se enfríe el té.",
    "frasesFinalLectura": [
      "He anotado cada detalle del caso en mi cuaderno antes de que se enfríe el té.",
      "Una buena crónica necesita tanto pulso firme como memoria agradecida.",
      "Otro misterio resuelto junto a una lectura que merecía la pena."
    ],
    "icono": "🩺",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 300,
    "efectos": {
      "constitucion": 2,
      "corazon": 2,
      "prestigioBonus": 40
    }
  },
  {
    "id": "agatha_christie_creadora",
    "nombre": "Agatha Christie (con Poirot y Miss Marple)",
    "titulo": "Agatha Christie (con Poirot y Miss Marple)",
    "descripcion": "Dama del misterio rescatada de sus propios salones junto a Poirot y Miss Marple.",
    "frase": "El culpable siempre está más cerca de lo que parece, incluso entre estas páginas.",
    "frasesFinalLectura": [
      "El culpable siempre está más cerca de lo que parece, incluso entre estas páginas.",
      "Las pequeñas células grises y la observación de aldea nunca fallan.",
      "Un buen enigma sabe esconder su pista más obvia a plena vista."
    ],
    "icono": "🖋️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1100,
    "efectos": {
      "inteligencia": 3,
      "carisma": 2,
      "prestigioBonus": 50
    }
  },
  {
    "id": "terry_pratchett_creador",
    "nombre": "Terry Pratchett (con Rincewind y el Equipaje)",
    "titulo": "Terry Pratchett (con Rincewind y el Equipaje)",
    "descripcion": "Autor del Mundodisco absorbido por su propia creación, escoltado por un mago huyendo y un baúl de patas incansables.",
    "frase": "El Equipaje ha dado un golpecito aprobatorio tras cerrar el tomo.",
    "frasesFinalLectura": [
      "El Equipaje ha dado un golpecito aprobatorio tras cerrar el tomo.",
      "Hasta la magia más absurda tiene sentido si se cuenta con buen humor.",
      "Las historias son la sustancia de la que están hechos los mundos."
    ],
    "icono": "🎩",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1200,
    "efectos": {
      "sabiduria": 3,
      "suerte": 2,
      "multiplicadorPrestigio": 1.2
    }
  },
  {
    "id": "jrr_tolkien_creador",
    "nombre": "J.R.R. Tolkien (con Gandalf y Sam)",
    "titulo": "J.R.R. Tolkien (con Gandalf y Sam)",
    "descripcion": "Filólogo y arquitecto de la Tierra Media que camina entre tus lecturas con Gandalf y Sam.",
    "frase": "No todos los que vagan están perdidos, ni todas las lecturas terminan en vano.",
    "frasesFinalLectura": [
      "No todos los que vagan están perdidos, ni todas las lecturas terminan en vano.",
      "Un libro bien tejido guarda ecos de lenguas antiguas y largos caminos.",
      "Hasta el viaje más largo empieza con la primera página."
    ],
    "icono": "🌿",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1400,
    "efectos": {
      "sabiduria": 3,
      "corazon": 2,
      "multiplicadorXp": 1.2
    }
  },
  {
    "id": "mary_shelley_creadora",
    "nombre": "Mary Shelley (con su Criatura)",
    "titulo": "Mary Shelley (con su Criatura)",
    "descripcion": "Creadora visionaria traída desde las noches de Ginebra junto a la criatura nacida de su ingenio.",
    "frase": "De la chispa de una noche de tormenta nacen las historias que no se olvidan.",
    "frasesFinalLectura": [
      "De la chispa de una noche de tormenta nacen las historias que no se olvidan.",
      "La ambición y la compasión miden el alma de cada relato.",
      "Hemos cruzado el hielo y la niebla hasta el final de esta obra."
    ],
    "icono": "⚡",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 950,
    "efectos": {
      "mente": 3,
      "corazon": 2,
      "xpBonus": 35
    }
  },
  {
    "id": "frankenstein_criatura",
    "nombre": "La Criatura de Frankenstein",
    "titulo": "La Criatura de Frankenstein",
    "descripcion": "Ser de fuerza titánica y sensibilidad lectora forjada en la soledad y los libros.",
    "frase": "Aprendí a comprender el mundo leyendo en silencio al abrigo de la noche.",
    "frasesFinalLectura": [
      "Aprendí a comprender el mundo leyendo en silencio al abrigo de la noche.",
      "Mi fuerza es inmensa, pero cada página leída me acerca a lo humano.",
      "Otra historia terminada; otra memoria que guardo bajo mi piel."
    ],
    "icono": "🧩",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 600,
    "efectos": {
      "fuerza": 3,
      "constitucion": 2,
      "prestigioBonus": 45
    }
  },
  {
    "id": "leon_cobarde_oz",
    "nombre": "El León Cobarde",
    "titulo": "El León Cobarde",
    "descripcion": "Rey de la selva de corazón tembloroso pero valentía demostrada paso a paso.",
    "frase": "¡Si yo tuviera valor... bueno, al menos ya terminé este capítulo!",
    "frasesFinalLectura": [
      "¡Si yo tuviera valor... bueno, al menos ya terminé este capítulo!",
      "No hace falta rugir fuerte para enfrentarse al final de un gran libro.",
      "¡El valor estaba dentro de mí todo el tiempo, igual que el final de la historia!"
    ],
    "icono": "🦁",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 200,
    "efectos": {
      "fuerza": 2,
      "corazon": 3,
      "prestigioBonus": 35
    }
  },
  {
    "id": "toto_perrito_oz",
    "nombre": "Totó",
    "titulo": "Totó",
    "descripcion": "Pequeño compañero incansable que sigue cada paso más allá del arcoíris.",
    "frase": "¡Guau! (Ha olisqueado la última página y ha dado su visto bueno.)",
    "frasesFinalLectura": [
      "¡Guau! (Ha olisqueado la última página y ha dado su visto bueno.)",
      "¡Guau, guau! (Mueve la cola celebrando que la aventura ha llegado a su fin.)",
      "¡Ladrido alegre! (No suelta el rastro de ninguna buena lectura.)"
    ],
    "icono": "🐕",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 150,
    "efectos": {
      "destreza": 2,
      "suerte": 3,
      "marcapaginasBonus": 2
    }
  },
  {
    "id": "ratones_mouseguard",
    "nombre": "Los Ratones de Mouse Guard",
    "titulo": "Los Ratones de Mouse Guard",
    "descripcion": "Capa de guardia valiente que protege los senderos entre hierbas altas y estaciones duras.",
    "frase": "Por los senderos de los ratones y la guardia que nunca se rinde.",
    "frasesFinalLectura": [
      "Por los senderos de los ratones y la guardia que nunca se rinde.",
      "Un ratón pequeño puede cruzar un bosque entero si mantiene el rumbo.",
      "Capa firme, paso ligero y una historia más puesta a buen recaudo."
    ],
    "icono": "🐭",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 450,
    "efectos": {
      "destreza": 3,
      "constitucion": 2,
      "marcapaginasBonus": 2
    }
  },
  {
    "id": "rey_arturo_tabla_redonda",
    "nombre": "El Rey Arturo y la Tabla Redonda",
    "titulo": "El Rey Arturo y la Tabla Redonda",
    "descripcion": "Soberano de Camelot rodeado de sus caballeros reunidos en igualdad y honor.",
    "frase": "En la Tabla Redonda ningún asiento es mayor que otro, ni ningún lector menor.",
    "frasesFinalLectura": [
      "En la Tabla Redonda ningún asiento es mayor que otro, ni ningún lector menor.",
      "El honor de una gesta perdura cuando se lee hasta su último verso.",
      "Camelot saluda tu constancia al cerrar esta nueva crónica."
    ],
    "icono": "👑",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1250,
    "efectos": {
      "carisma": 3,
      "fuerza": 2,
      "multiplicadorPrestigio": 1.25
    }
  },
  {
    "id": "sir_lancelot_du_lac",
    "nombre": "Sir Lancelot del Lago",
    "titulo": "Sir Lancelot del Lago",
    "descripcion": "Campeón de la espada y el duelo, dividido entre la lealtad jurada y las pasiones del corazón.",
    "frase": "Pocas lanzas superan mi pulso, pero ninguna batalla pesa más que el honor.",
    "frasesFinalLectura": [
      "Pocas lanzas superan mi pulso, pero ninguna batalla pesa más que el honor.",
      "La gloria de un caballero se mide en su fidelidad hasta el desenlace.",
      "Espada envainada: esta lectura ha caído con nobleza."
    ],
    "icono": "⚔️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 800,
    "efectos": {
      "fuerza": 3,
      "destreza": 2,
      "prestigioBonus": 45
    }
  },
  {
    "id": "sir_galahad_grial",
    "nombre": "Sir Galahad",
    "titulo": "Sir Galahad",
    "descripcion": "Caballero de pureza inquebrantable destinado a culminar la búsqueda del Santo Grial.",
    "frase": "Solo quien persevera con corazón limpio alcanza el final de la búsqueda.",
    "frasesFinalLectura": [
      "Solo quien persevera con corazón limpio alcanza el final de la búsqueda.",
      "Cada página superada es un paso más en la senda del Grial.",
      "La luz de la culminación acompaña el cierre de esta obra."
    ],
    "icono": "🏆",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 900,
    "efectos": {
      "corazon": 3,
      "sabiduria": 2,
      "xpBonus": 40
    }
  },
  {
    "id": "merlin_encantador",
    "nombre": "Merlín el Encantador",
    "titulo": "Merlín el Encantador",
    "descripcion": "Consejero arcano que contempla el pasado y el porvenir entre brumas y profecías.",
    "frase": "Veo el final de esta historia antes de que la tinta se seque del todo.",
    "frasesFinalLectura": [
      "Veo el final de esta historia antes de que la tinta se seque del todo.",
      "El tiempo corre al revés para quien conoce los secretos de la memoria.",
      "Un buen hechizo necesita palabras exactas; un buen libro, un lector fiel."
    ],
    "icono": "🔮",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1350,
    "efectos": {
      "sabiduria": 3,
      "mente": 2,
      "multiplicadorXp": 1.25
    }
  },
  {
    "id": "jaime_lannister_poniente",
    "nombre": "Jaime Lannister",
    "titulo": "Jaime Lannister",
    "descripcion": "Caballero de Roca Casterly y la Guardia Real, marcado por juramentos rotos y redención tardía.",
    "frase": "Las cosas que hacemos por amor... y las cosas que hacemos por terminar un buen libro.",
    "frasesFinalLectura": [
      "Las cosas que hacemos por amor... y las cosas que hacemos por terminar un buen libro.",
      "A veces el verdadero honor empieza cuando dejas atrás el título que te impusieron.",
      "Con una mano o con dos, hemos llegado al final de este capítulo."
    ],
    "icono": "🛡️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 750,
    "efectos": {
      "carisma": 3,
      "fuerza": 2,
      "prestigioBonus": 45
    }
  },
  {
    "id": "brienne_de_tarth_arcoiris",
    "nombre": "Brienne de Tarth (Guardia Arcoíris)",
    "titulo": "Brienne de Tarth (Guardia Arcoíris)",
    "descripcion": "Defensora de juramentos de la Guardia Arcoíris cuya lealtad supera cualquier burla.",
    "frase": "Mi juramento sigue en pie hasta que la última palabra quede cumplida.",
    "frasesFinalLectura": [
      "Mi juramento sigue en pie hasta que la última palabra quede cumplida.",
      "No hace falta un escudo dorado para proteger una promesa hasta el final.",
      "La Guardia Arcoíris honra a quien lee con constancia y valor."
    ],
    "icono": "🌈",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 700,
    "efectos": {
      "fuerza": 3,
      "constitucion": 2,
      "prestigioBonus": 45
    }
  },
  {
    "id": "loras_tyrell_caballero_flores",
    "nombre": "Loras Tyrell (Guardia Arcoíris)",
    "titulo": "Loras Tyrell (Guardia Arcoíris)",
    "descripcion": "Caballero de las Flores y miembro de la Guardia Arcoíris, rápido en el torneo y orgulloso de su capa.",
    "frase": "Cuando el sol se apaga, los colores siguen brillando en el final.",
    "frasesFinalLectura": [
      "Cuando el sol se apaga, los colores siguen brillando en el final.",
      "Ninguna justa es tan larga como una historia bien contada.",
      "Con elegancia y filo hemos cerrado este capítulo."
    ],
    "icono": "🌹",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 650,
    "efectos": {
      "destreza": 3,
      "carisma": 2,
      "xpBonus": 35
    }
  },
  {
    "id": "guardia_arcoiris_poniente",
    "nombre": "Los Caballeros de la Guardia Arcoíris",
    "titulo": "Los Caballeros de la Guardia Arcoíris",
    "descripcion": "Siete capas de los colores del arcoíris reunidas bajo juramento en Poniente.",
    "frase": "Siete colores, un mismo juramento y una lectura más completada.",
    "frasesFinalLectura": [
      "Siete colores, un mismo juramento y una lectura más completada.",
      "Cada color de nuestra capa guarda una promesa cumplida al pasar página.",
      "La Guardia Arcoíris forma en fila ante el cierre de esta obra."
    ],
    "icono": "🏳️‍🌈",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1000,
    "efectos": {
      "constitucion": 2,
      "carisma": 2,
      "multiplicadorPrestigio": 1.2
    }
  },
  {
    "id": "ursula_k_le_guin_creadora",
    "nombre": "Ursula K. Le Guin (con Ged)",
    "titulo": "Ursula K. Le Guin (con Ged)",
    "descripcion": "Arquitecta de Terramar absorbida por su propia creación junto al archimago Gavilán.",
    "frase": "Conocer el verdadero nombre de las cosas cambia la forma en que lees el mundo.",
    "frasesFinalLectura": [
      "Conocer el verdadero nombre de las cosas cambia la forma en que lees el mundo.",
      "La luz y la sombra mantienen el equilibrio en toda gran historia.",
      "Hemos navegado entre archipiélagos de papel hasta su puerto final."
    ],
    "icono": "🌊",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1250,
    "efectos": {
      "sabiduria": 3,
      "inteligencia": 2,
      "xpBonus": 40
    }
  },
  {
    "id": "neil_gaiman_creador",
    "nombre": "Neil Gaiman (con Sueño y Muerte)",
    "titulo": "Neil Gaiman (con Sueño y Muerte)",
    "descripcion": "Narrador de mitos modernos arrastrado a su propio sueño junto a Morfeo y su hermana.",
    "frase": "Las historias son los sueños que compartimos despiertos.",
    "frasesFinalLectura": [
      "Las historias son los sueños que compartimos despiertos.",
      "Incluso los finales tienen su propia cortesía y su propia luz.",
      "El reino de los sueños guarda un lugar para quien acaba este libro."
    ],
    "icono": "🌙",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1300,
    "efectos": {
      "mente": 3,
      "carisma": 2,
      "multiplicadorXp": 1.2
    }
  },
  {
    "id": "brandon_sanderson_creador",
    "nombre": "Brandon Sanderson (con Kaladin y Hoid)",
    "titulo": "Brandon Sanderson (con Kaladin y Hoid)",
    "descripcion": "Tejedor de sistemas mágicos atrapado en su propio Cosmere junto a Kaladin y Hoid.",
    "frase": "Viaje antes que destino, incluso cuando llegas al final del libro.",
    "frasesFinalLectura": [
      "Viaje antes que destino, incluso cuando llegas al final del libro.",
      "Cada juramento pronunciado resuena más allá de la última página.",
      "Una chispa de esquirla ilumina el cierre de esta lectura."
    ],
    "icono": "✨",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1200,
    "efectos": {
      "inteligencia": 2,
      "fuerza": 2,
      "multiplicadorPrestigio": 1.2
    }
  },
  {
    "id": "margaret_atwood_creadora",
    "nombre": "Margaret Atwood",
    "titulo": "Margaret Atwood",
    "descripcion": "Cronista afilada de futuros posibles y relatos donde cada palabra pesa como una advertencia.",
    "frase": "Contar una historia es también decidir qué futuro no queremos repetir.",
    "frasesFinalLectura": [
      "Contar una historia es también decidir qué futuro no queremos repetir.",
      "Detrás de cada giro aparente hay una verdad humana esperando ser leída.",
      "Hemos llegado al final del relato con la mirada bien despierta."
    ],
    "icono": "🪶",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1050,
    "efectos": {
      "inteligencia": 3,
      "sabiduria": 2,
      "prestigioBonus": 45
    }
  },
  {
    "id": "jorge_luis_borges_creador",
    "nombre": "Jorge Luis Borges",
    "titulo": "Jorge Luis Borges",
    "descripcion": "Bibliotecario de laberintos infinitos y espejos donde el lector y el autor se confunden.",
    "frase": "Siempre imaginé el Paraíso como una especie de biblioteca.",
    "frasesFinalLectura": [
      "Siempre imaginé el Paraíso como una especie de biblioteca.",
      "En un laberinto de libros, cada final es apenas otro cruce de caminos.",
      "Un espejo devuelve tu rostro y la última página devuelta."
    ],
    "icono": "🏛️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1500,
    "efectos": {
      "sabiduria": 3,
      "mente": 3,
      "multiplicadorXp": 1.25
    }
  },
  {
    "id": "gabriel_garcia_marquez_creador",
    "nombre": "Gabriel García Márquez (con el Coronel)",
    "titulo": "Gabriel García Márquez (con el Coronel)",
    "descripcion": "Maestro del realismo mágico absorbido por su propio Macondo junto a un coronel que espera.",
    "frase": "Muchos años después, frente al final del libro, recordaste cómo empezó.",
    "frasesFinalLectura": [
      "Muchos años después, frente al final del libro, recordaste cómo empezó.",
      "Las mariposas amarillas anuncian que esta historia ya tiene dueño.",
      "En Macondo lo extraordinario ocurre con la naturalidad de pasar una hoja."
    ],
    "icono": "🦋",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1350,
    "efectos": {
      "corazon": 3,
      "carisma": 2,
      "prestigioBonus": 50
    }
  },
  {
    "id": "jane_austen_creadora",
    "nombre": "Jane Austen (con Elizabeth Bennet)",
    "titulo": "Jane Austen (con Elizabeth Bennet)",
    "descripcion": "Observadora aguda de los salones y el orgullo humano, acompañada por la lucidez de Elizabeth.",
    "frase": "Es una verdad universalmente reconocida que terminar un buen libro alegra el ánimo.",
    "frasesFinalLectura": [
      "Es una verdad universalmente reconocida que terminar un buen libro alegra el ánimo.",
      "La ironía afilada y el buen juicio siempre salen triunfantes al final.",
      "Un paseo por las letras tan vivo como cualquier baile de salón."
    ],
    "icono": "💌",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1000,
    "efectos": {
      "carisma": 3,
      "inteligencia": 2,
      "xpBonus": 35
    }
  },
  {
    "id": "charles_dickens_creador",
    "nombre": "Charles Dickens (con Oliver y Scrooge)",
    "titulo": "Charles Dickens (con Oliver y Scrooge)",
    "descripcion": "Cronista de las nieblas londinenses rescatado junto a los personajes que redimió en sus páginas.",
    "frase": "Fue el mejor de los tiempos, fue el peor de los tiempos... y una lectura completa.",
    "frasesFinalLectura": [
      "Fue el mejor de los tiempos, fue el peor de los tiempos... y una lectura completa.",
      "Hasta el corazón más duro puede ablandarse al llegar al último capítulo.",
      "Desde los callejones de niebla celebramos haber terminado la obra."
    ],
    "icono": "🕰️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1050,
    "efectos": {
      "corazon": 3,
      "constitucion": 2,
      "prestigioBonus": 45
    }
  },
  {
    "id": "edgar_allan_poe_creador",
    "nombre": "Edgar Allan Poe (con el Cuervo y Dupin)",
    "titulo": "Edgar Allan Poe (con el Cuervo y Dupin)",
    "descripcion": "Poeta del misterio gótico y la deducción temprana, acompañado por su cuervo y su analista.",
    "frase": "Nunca más quedará este libro a medias una vez que has llegado al final.",
    "frasesFinalLectura": [
      "Nunca más quedará este libro a medias una vez que has llegado al final.",
      "El latido de una buena historia resuena incluso bajo las tablas del suelo.",
      "Entre sombras y deducciones hemos cerrado el telón."
    ],
    "icono": "🖤",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 950,
    "efectos": {
      "mente": 3,
      "inteligencia": 2,
      "xpBonus": 35
    }
  },
  {
    "id": "h_p_lovecraft_creador",
    "nombre": "H.P. Lovecraft",
    "titulo": "H.P. Lovecraft",
    "descripcion": "Escriba de costas brumosas y archivos prohibidos donde lo desconocido asoma entre líneas.",
    "frase": "La emoción más antigua y más intensa de la humanidad es la curiosidad ante lo ignoto.",
    "frasesFinalLectura": [
      "La emoción más antigua y más intensa de la humanidad es la curiosidad ante lo ignoto.",
      "Hemos leído lo que yacía más allá del umbral sin perder la compostura.",
      "Los viejos tomos guardan secretos, pero hoy tú has ganado la partida."
    ],
    "icono": "🐙",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1150,
    "efectos": {
      "mente": 3,
      "sabiduria": 2,
      "prestigioBonus": 45
    }
  },
  {
    "id": "fernando_pessoa_creador",
    "nombre": "Fernando Pessoa (y sus heterónimos)",
    "titulo": "Fernando Pessoa (y sus heterónimos)",
    "descripcion": "Poeta multiplicado en decenas de voces interiores que habitan cada página como un país propio.",
    "frase": "La literatura es la manera más agradable de ignorar la vida... y de completarla.",
    "frasesFinalLectura": [
      "La literatura es la manera más agradable de ignorar la vida... y de completarla.",
      "Mis heterónimos y yo aplaudimos el cierre de esta lectura.",
      "En cada libro habita alguien que también somos."
    ],
    "icono": "🎭",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1100,
    "efectos": {
      "mente": 3,
      "carisma": 2,
      "xpBonus": 40
    }
  },
  {
    "id": "virginia_woolf_creadora",
    "nombre": "Virginia Woolf (con Orlando)",
    "titulo": "Virginia Woolf (con Orlando)",
    "descripcion": "Exploradora del flujo de conciencia y del tiempo elástico junto a un personaje que atraviesa siglos.",
    "frase": "Una mujer necesita dinero y una habitación propia... y un buen libro terminado.",
    "frasesFinalLectura": [
      "Una mujer necesita dinero y una habitación propia... y un buen libro terminado.",
      "Las olas de pensamiento han llevado esta lectura hasta su orilla.",
      "El tiempo se estira y se recoge cuando una historia logra atraparte."
    ],
    "icono": "🌊",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1050,
    "efectos": {
      "mente": 2,
      "sabiduria": 3,
      "prestigioBonus": 40
    }
  },
  {
    "id": "oscar_wilde_creador",
    "nombre": "Oscar Wilde (con Lord Henry)",
    "titulo": "Oscar Wilde (con Lord Henry)",
    "descripcion": "Ingenioso epigramático de los salones victorianos, rescatado con su ingenio intacto.",
    "frase": "Puedo resistirlo todo, excepto la tentación de terminar un buen libro.",
    "frasesFinalLectura": [
      "Puedo resistirlo todo, excepto la tentación de terminar un buen libro.",
      "La belleza y el ingenio nunca pasan de moda al cerrar el último capítulo.",
      "Un buen epigrama vale tanto como un golpe de espada."
    ],
    "icono": "💎",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 950,
    "efectos": {
      "carisma": 3,
      "suerte": 2,
      "multiplicadorPrestigio": 1.2
    }
  },
  {
    "id": "arthur_conan_doyle_creador",
    "nombre": "Arthur Conan Doyle (con Challenger)",
    "titulo": "Arthur Conan Doyle (con Challenger)",
    "descripcion": "Creador de detectives y mundos perdidos que acompaña tus lecturas con espíritu de expedición.",
    "frase": "El mundo aún guarda rincones por explorar, tanto en los mapas como en los libros.",
    "frasesFinalLectura": [
      "El mundo aún guarda rincones por explorar, tanto en los mapas como en los libros.",
      "La observación paciente convierte cualquier relato en una aventura.",
      "Expedición completada: hemos llegado al final del tomo."
    ],
    "icono": "🧭",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1000,
    "efectos": {
      "inteligencia": 2,
      "constitucion": 2,
      "xpBonus": 35
    }
  },
  {
    "id": "don_quijote_mancha",
    "nombre": "Don Quijote de la Mancha",
    "titulo": "Don Quijote de la Mancha",
    "descripcion": "Caballero andante de los libros de caballerías, decidido a enderezar entuertos capítulo a capítulo.",
    "frase": "La pluma es lengua del alma; y el lector, su más fiel escudero.",
    "frasesFinalLectura": [
      "La pluma es lengua del alma; y el lector, su más fiel escudero.",
      "No hay gigante ni molino que detenga a quien lee con el corazón en alto.",
      "¡Victoria en los campos de Montiel... digo, en la última página!"
    ],
    "icono": "🗡️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1300,
    "efectos": {
      "corazon": 3,
      "fuerza": 2,
      "multiplicadorPrestigio": 1.25
    }
  },
  {
    "id": "sancho_panza_escudero",
    "nombre": "Sancho Panza",
    "titulo": "Sancho Panza",
    "descripcion": "Escudero de refranes oportunos, buen comer y sentido común pegado a la tierra.",
    "frase": "Donde menos se piensa salta la liebre... y se acaba el libro.",
    "frasesFinalLectura": [
      "Donde menos se piensa salta la liebre... y se acaba el libro.",
      "Con un buen refrán y un buen final, la jornada queda redonda.",
      "No me hará falta ínsula si tenemos lecturas tan sabrosas como esta."
    ],
    "icono": "🐴",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 400,
    "efectos": {
      "constitucion": 3,
      "suerte": 2,
      "marcapaginasBonus": 2
    }
  },
  {
    "id": "alicia_pais_maravillas",
    "nombre": "Alicia",
    "titulo": "Alicia",
    "descripcion": "Viajera curiosa que cayó por la madriguera y aprendió a conversar con la lógica del revés.",
    "frase": "¿De qué sirve un libro sin dibujos ni conversaciones... o sin un buen final?",
    "frasesFinalLectura": [
      "¿De qué sirve un libro sin dibujos ni conversaciones... o sin un buen final?",
      "A veces hay que creer seis cosas imposibles antes de cerrar el capítulo.",
      "Ya hemos salido de la madriguera con la historia completa."
    ],
    "icono": "🐇",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 500,
    "efectos": {
      "suerte": 3,
      "inteligencia": 2,
      "xpBonus": 35
    }
  },
  {
    "id": "sombrerero_loco_maravillas",
    "nombre": "El Sombrerero Loco",
    "titulo": "El Sombrerero Loco",
    "descripcion": "Anfitrión eterno de la hora del té donde el tiempo se detuvo tras un verso.",
    "frase": "¡Siempre es la hora de celebrar que has terminado una lectura!",
    "frasesFinalLectura": [
      "¡Siempre es la hora de celebrar que has terminado una lectura!",
      "¿En qué se parece un cuervo a un escritorio? En que ambos aman las buenas historias.",
      "¡Una taza más de té por haber llegado hasta aquí!"
    ],
    "icono": "🫖",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 550,
    "efectos": {
      "suerte": 2,
      "carisma": 3,
      "marcapaginasBonus": 2
    }
  },
  {
    "id": "capitan_nemo_nautilus",
    "nombre": "Capitán Nemo",
    "titulo": "Capitán Nemo",
    "descripcion": "Comandante del Nautilus que surca los océanos profundos rodeado de una biblioteca colosal.",
    "frase": "Bajo el mar y entre las páginas encuentro la libertad que la tierra me negó.",
    "frasesFinalLectura": [
      "Bajo el mar y entre las páginas encuentro la libertad que la tierra me negó.",
      "Veinte mil leguas de lectura recorridas con rumbo firme.",
      "El Nautilus cierra escotillas al concluir esta obra."
    ],
    "icono": "⚓",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 900,
    "efectos": {
      "inteligencia": 3,
      "constitucion": 2,
      "prestigioBonus": 45
    }
  },
  {
    "id": "phileas_fogg_vuelta_mundo",
    "nombre": "Phileas Fogg",
    "titulo": "Phileas Fogg",
    "descripcion": "Caballero puntual y metódico que mide cada jornada con precisión de relojero.",
    "frase": "La puntualidad y la constancia lo logran todo, incluso terminar a tiempo.",
    "frasesFinalLectura": [
      "La puntualidad y la constancia lo logran todo, incluso terminar a tiempo.",
      "Sin prisa y sin pausa hemos cubierto otra etapa de la travesía.",
      "El reloj marca la hora exacta: lectura completada."
    ],
    "icono": "⏱️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 700,
    "efectos": {
      "inteligencia": 2,
      "suerte": 2,
      "multiplicadorPrestigio": 1.2
    }
  },
  {
    "id": "d_artagnan_mosqueteros",
    "nombre": "D'Artagnan",
    "titulo": "D'Artagnan",
    "descripcion": "Joven gascón de espada rápida y arrojo contagioso, digno de los tres mosqueteros.",
    "frase": "¡Uno para todos y todos para terminar este libro con honor!",
    "frasesFinalLectura": [
      "¡Uno para todos y todos para terminar este libro con honor!",
      "Con un poco de audacia y buena espada, ningún capítulo se resiste.",
      "¡En guardia ante la próxima aventura literaria!"
    ],
    "icono": "🤺",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 600,
    "efectos": {
      "destreza": 3,
      "fuerza": 2,
      "prestigioBonus": 40
    }
  },
  {
    "id": "conde_de_montecristo",
    "nombre": "El Conde de Montecristo",
    "titulo": "El Conde de Montecristo",
    "descripcion": "Maestro de la paciencia, el cálculo y el regreso triunfal tras años de espera.",
    "frase": "Toda la sabiduría humana está contenida en estas palabras: esperar y confiar.",
    "frasesFinalLectura": [
      "Toda la sabiduría humana está contenida en estas palabras: esperar y confiar.",
      "Quien sabe aguardar el momento justo siempre domina el desenlace.",
      "El telón cae con elegancia sobre otra historia concluida."
    ],
    "icono": "🕯️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1250,
    "efectos": {
      "inteligencia": 3,
      "carisma": 2,
      "multiplicadorPrestigio": 1.25
    }
  },
  {
    "id": "jean_valjean_miserables",
    "nombre": "Jean Valjean",
    "titulo": "Jean Valjean",
    "descripcion": "Hombre transformado por la misericordia, capaz de cargar un peso inmenso por los demás.",
    "frase": "Amar a otra persona es ver el rostro de la humanidad al final del camino.",
    "frasesFinalLectura": [
      "Amar a otra persona es ver el rostro de la humanidad al final del camino.",
      "La redención se escribe paso a paso, sin rendirse ante la noche.",
      "Hemos cruzado las calles hasta el último verso con dignidad."
    ],
    "icono": "🕊️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 850,
    "efectos": {
      "fuerza": 2,
      "corazon": 3,
      "prestigioBonus": 45
    }
  },
  {
    "id": "peter_pan_nunca_jamas",
    "nombre": "Peter Pan",
    "titulo": "Peter Pan",
    "descripcion": "Niño eterno de Nunca Jamás que vuela entre sombras, hadas y aventuras sin final.",
    "frase": "¡Segunda estrella a la derecha y todo recto hasta terminar la lectura!",
    "frasesFinalLectura": [
      "¡Segunda estrella a la derecha y todo recto hasta terminar la lectura!",
      "¡No hay que crecer cuando una historia todavía tiene magia por delante!",
      "¡Con un poco de polvo de hadas hemos llegado al final!"
    ],
    "icono": "🧚",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 350,
    "efectos": {
      "destreza": 3,
      "suerte": 2,
      "xpBonus": 35
    }
  },
  {
    "id": "robin_hood_sherwood",
    "nombre": "Robin Hood",
    "titulo": "Robin Hood",
    "descripcion": "Arquero de Sherwood que reparte ingenio y justicia entre los árboles del bosque.",
    "frase": "La flecha da en el blanco cuando el corazón apunta a lo justo.",
    "frasesFinalLectura": [
      "La flecha da en el blanco cuando el corazón apunta a lo justo.",
      "Desde el corazón de Sherwood celebramos haber completado la obra.",
      "¡Un brindis bajo las ramas por este final bien ganado!"
    ],
    "icono": "🏹",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 550,
    "efectos": {
      "destreza": 3,
      "carisma": 2,
      "marcapaginasBonus": 2
    }
  },
  {
    "id": "ulises_odiseo_itaca",
    "nombre": "Odiseo (Ulises)",
    "titulo": "Odiseo (Ulises)",
    "descripcion": "Astuto navegante de mil ardides que siempre busca el regreso a Ítaca.",
    "frase": "Más vale el ingenio que la fuerza bruta cuando el mar se vuelve incierto.",
    "frasesFinalLectura": [
      "Más vale el ingenio que la fuerza bruta cuando el mar se vuelve incierto.",
      "Cada libro es una isla distinta en el camino de vuelta a Ítaca.",
      "Hemos superado cantos de sirenas y tormentas hasta el final."
    ],
    "icono": "🚢",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1100,
    "efectos": {
      "inteligencia": 3,
      "destreza": 2,
      "multiplicadorXp": 1.2
    }
  },
  {
    "id": "aquiles_iliada",
    "nombre": "Aquiles",
    "titulo": "Aquiles",
    "descripcion": "Guerrero de los mirmidones cuya furia y fama resuenan en los cantos épicos.",
    "frase": "La gloria de una gesta brilla más cuando se lleva hasta el último lance.",
    "frasesFinalLectura": [
      "La gloria de una gesta brilla más cuando se lleva hasta el último lance.",
      "Ni el escudo más pesado detiene a quien culmina su batalla.",
      "El canto de esta lectura ha alcanzado su clímax."
    ],
    "icono": "🔱",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1000,
    "efectos": {
      "fuerza": 3,
      "constitucion": 2,
      "multiplicadorPrestigio": 1.2
    }
  },
  {
    "id": "atenea_sabiduria_estrategia",
    "nombre": "Atenea",
    "titulo": "Atenea",
    "descripcion": "Diosa de la estrategia serena, las artes y la sabiduría que guía sin precipitación.",
    "frase": "La prudencia y el buen juicio coronan cualquier empresa.",
    "frasesFinalLectura": [
      "La prudencia y el buen juicio coronan cualquier empresa.",
      "El búho de la sabiduría observa cómo cierras esta obra con acierto.",
      "Una mente clara convierte cada lectura en victoria."
    ],
    "icono": "🦉",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1450,
    "efectos": {
      "sabiduria": 3,
      "inteligencia": 3,
      "multiplicadorXp": 1.25
    }
  },
  {
    "id": "scheherazade_mil_y_una_noches",
    "nombre": "Scheherazade",
    "titulo": "Scheherazade",
    "descripcion": "Narradora prodigiosa que salva el amanecer encadenando maravillas, enigmas y relatos.",
    "frase": "Cada historia bien hilada abre una noche más de maravillas.",
    "frasesFinalLectura": [
      "Cada historia bien hilada abre una noche más de maravillas.",
      "El arte de contar mantiene viva la atención hasta el último suspiro.",
      "La aurora llega y con ella el cierre brillante de esta lectura."
    ],
    "icono": "🪔",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 850,
    "efectos": {
      "carisma": 3,
      "sabiduria": 2,
      "xpBonus": 40
    }
  },
  {
    "id": "dracula_stoker",
    "nombre": "El Conde Drácula de Transilvania",
    "titulo": "El Conde Drácula de Transilvania",
    "descripcion": "Señor de los Cárpatos en su versión más clásica y literaria, dueño de la noche y las sombras.",
    "frase": "El tiempo es mi aliado... y tú has llegado puntualmente al final.",
    "frasesFinalLectura": [
      "El tiempo es mi aliado... y tú has llegado puntualmente al final.",
      "Entre brumas de medianoche, esta lectura ha quedado sellada.",
      "Los siglos pasan, pero las buenas historias perduran."
    ],
    "icono": "🦇",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1150,
    "efectos": {
      "carisma": 3,
      "mente": 2,
      "prestigioBonus": 45
    }
  },
  {
    "id": "van_helsing_cazador",
    "nombre": "Abraham Van Helsing",
    "titulo": "Abraham Van Helsing",
    "descripcion": "Sabio incansable que une ciencia, fe y determinación frente a lo inexplicable.",
    "frase": "No debemos subestimar lo que parece imposible hasta haberlo estudiado a fondo.",
    "frasesFinalLectura": [
      "No debemos subestimar lo que parece imposible hasta haberlo estudiado a fondo.",
      "Con método, coraje y luz hemos llegado al desenlace.",
      "Cada página leída disipa un poco más la oscuridad."
    ],
    "icono": "✝️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 650,
    "efectos": {
      "sabiduria": 2,
      "constitucion": 2,
      "xpBonus": 35
    }
  },
  {
    "id": "paul_atreides_dune",
    "nombre": "Paul Atreides",
    "titulo": "Paul Atreides",
    "descripcion": "Joven heredero forjado entre las dunas de Arrakis y las visiones del desierto.",
    "frase": "No tendré miedo; el miedo es la pequeña muerte que trae la obliteración total.",
    "frasesFinalLectura": [
      "No tendré miedo; el miedo es la pequeña muerte que trae la obliteración total.",
      "Quien controla la atención y la constancia domina el desierto.",
      "Hemos cruzado las arenas hasta el final de esta crónica."
    ],
    "icono": "🏜️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 1200,
    "efectos": {
      "mente": 3,
      "destreza": 2,
      "multiplicadorPrestigio": 1.25
    }
  },
  {
    "id": "ender_wiggin_juego_ender",
    "nombre": "Ender Wiggin",
    "titulo": "Ender Wiggin",
    "descripcion": "Estratega precoz que comprende a su adversario tan profundamente que llega a empatizar con él.",
    "frase": "En el momento en que comprendo de verdad a mi rival, lo quiero.",
    "frasesFinalLectura": [
      "En el momento en que comprendo de verdad a mi rival, lo quiero.",
      "Cada movimiento en el tablero tenía su sentido hasta la última jugada.",
      "Hemos completado la simulación con la mente despierta."
    ],
    "icono": "🛰️",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 900,
    "efectos": {
      "inteligencia": 3,
      "corazon": 2,
      "xpBonus": 40
    }
  },
  {
    "id": "geralt_de_rivia_brujo",
    "nombre": "Geralt de Rivia",
    "titulo": "Geralt de Rivia",
    "descripcion": "Brujo errante de mirada felina y código propio que camina entre monstruos y decisiones grises.",
    "frase": "Si tengo que elegir entre un mal y otro, prefiero no elegir en absoluto... pero sí terminar el libro.",
    "frasesFinalLectura": [
      "Si tengo que elegir entre un mal y otro, prefiero no elegir en absoluto... pero sí terminar el libro.",
      "El destino no es una espada que cae sola; se forja paso a paso.",
      "Contrato de lectura cumplido: otro tomo cerrado."
    ],
    "icono": "🐺",
    "rareza": "Legendaria",
    "tipo": "activo",
    "categoria": "seguidor",
    "unico": "true",
    "prestigioRequerido": 950,
    "efectos": {
      "fuerza": 3,
      "destreza": 2,
      "prestigioBonus": 45
    }
  }

]; 


function inferirArquetipoSeguidor(seg = {}) {
  const id = String(seg.id || "").toLowerCase();
  const nombre = String(seg.nombre || "").toLowerCase();
  const fx = seg.efectos || {};

  if (id.includes("luis") || nombre.includes("gruñón") || nombre.includes("grunon")) return "grunon";
  if (id.includes("dracula") || id.includes("vampiro") || id.includes("sombra") || id.includes("lovecraft") || id.includes("poe")) return "oscuro";
  if (id.includes("sherlock") || id.includes("watson") || id.includes("christie") || id.includes("atenea") || id.includes("borges")) return "deductivo";
  if (id.includes("bardo") || id.includes("musa") || id.includes("wilde") || id.includes("pessoa") || id.includes("scheherazade")) return "lirico";
  if (id.includes("buho") || id.includes("bartholomew") || id.includes("archivero") || id.includes("lyra") || id.includes("golem")) return "archivista";
  if (id.includes("orangutan") || id.includes("t_rex") || id.includes("robot") || id.includes("aquiles") || id.includes("lancelot") || id.includes("geralt")) return "marcial";
  if (id.includes("racoon") || id.includes("sombrerero") || id.includes("alicia") || id.includes("peter_pan") || id.includes("pratchett")) return "caotico";
  if ((fx.corazon || 0) >= 2 || id.includes("austen") || id.includes("dickens") || id.includes("valjean")) return "sensible";
  return "general";
}

const FRASES_POR_ARQUETIPO = {
  grunon: {
    gustado: [
      "Bueno... me ha gustado. No te acostumbres a que lo admita.",
      "Pues sí, me ha gustado; hoy no toca quejarse del lomo.",
      "A regañadientes, me ha gustado más que la media de esta taberna."
    ],
    normal: [
      "Ha sido normal. Ni me entusiasma ni me da motivos para bufarte.",
      "Cumple y ya: ha sido normal, como un lunes sin sopa caliente.",
      "Paso correcto, ha sido normal; he visto desastres peores."
    ],
    no_gustado: [
      "Pues a mí no me ha gustado. Y lo digo antes de que acabe la ronda.",
      "No me ha gustado nada; me ha sobrado media estantería.",
      "Menuda pérdida de tiempo: definitivamente no me ha gustado."
    ]
  },
  oscuro: {
    gustado: [
      "Me ha gustado; la sombra de estas páginas deja un regusto exquisito.",
      "Una velada digna: me ha gustado cómo se cierra la penumbra.",
      "Me ha gustado más de lo que confesará la luz de las velas."
    ],
    normal: [
      "Ha sido normal: bruma tibia sin llegar a helar la sangre.",
      "Ni maldición ni prodigio; ha sido normal para una guardia larga.",
      "Pasa sin dejar cicatriz: ha sido normal entre las criptas."
    ],
    no_gustado: [
      "No me ha gustado; faltaba abismo y sobraba complacencia.",
      "Sinceramente, no me ha gustado: ni un escalofrío a medianoche.",
      "No me ha gustado; esperaba más colmillo y menos humo."
    ]
  },
  deductivo: {
    gustado: [
      "Me ha gustado; cada pista encajaba con precisión de relojería.",
      "Excelente construcción: me ha gustado cómo sostuvo el enigma.",
      "Me ha gustado; el desenlace era coherente sin perder sorpresa."
    ],
    normal: [
      "Ha sido normal: el caso se resuelve, aunque sin coartadas brillantes.",
      "Correcto sin más; ha sido normal en su método y su ritmo.",
      "Ha sido normal: había indicios claros, pero faltó chispa."
    ],
    no_gustado: [
      "No me ha gustado; los cabos sueltos cantaban desde el ecuador.",
      "Elementalmente, no me ha gustado: la deducción cojeaba.",
      "No me ha gustado; demasiada niebla para tan poca verdad."
    ]
  },
  lirico: {
    gustado: [
      "Me ha gustado; hay cadencia y verdad en su cierre.",
      "Qué buen eco deja: me ha gustado de principio a fin.",
      "Me ha gustado; merece un brindis antes de cambiar de estribillo."
    ],
    normal: [
      "Ha sido normal: afina a ratos, pero no levanta el salón.",
      "Ha sido normal; versos correctos sin llegar a conmover.",
      "Un compás tibio: ha sido normal para la crónica."
    ],
    no_gustado: [
      "No me ha gustado; se le rompió el pulso a mitad del viaje.",
      "No me ha gustado: le faltó alma y le sobró retórica.",
      "Desafinado de principio a fin; no me ha gustado."
    ]
  },
  archivista: {
    gustado: [
      "Me ha gustado; merece asiento firme en los anales del Gremio.",
      "Buen orden y buen cierre: me ha gustado catalogarlo.",
      "Me ha gustado; da gusto devolverlo a su estante sin tachones."
    ],
    normal: [
      "Ha sido normal: cumple el registro sin alterar el inventario.",
      "Ficha correcta, ha sido normal; ni reliquia ni estorbo.",
      "Ha sido normal: lectura pasable para sostener la guardia."
    ],
    no_gustado: [
      "No me ha gustado; el ritmo se desordenó antes del índice.",
      "No me ha gustado: demasiadas hojas de relleno para tan poco sello.",
      "Con pesar lo anoto: no me ha gustado."
    ]
  },
  marcial: {
    gustado: [
      "Me ha gustado; golpe limpio y final a la altura del acero.",
      "Buena carga: me ha gustado cómo aguantó hasta el último asalto.",
      "Me ha gustado; salgo del tomo con el pulso arriba."
    ],
    normal: [
      "Ha sido normal: escaramuza digna, sin llegar a batalla mayor.",
      "Ha sido normal; se sostiene en pie, aunque sin épica.",
      "Paso firme pero justo: ha sido normal."
    ],
    no_gustado: [
      "No me ha gustado; demasiada charla y poco filo real.",
      "No me ha gustado: se quedó corto cuando tocaba apretar.",
      "Guardia pesada: no me ha gustado el combate final."
    ]
  },
  caotico: {
    gustado: [
      "¡Me ha gustado! Menudo giro más descarado al doblar la esquina.",
      "Me ha gustado un montón; ¡esto sí que despierta el campamento!",
      "¡Me ha gustado! Por fin algo que no huele a polvo."
    ],
    normal: [
      "Ha sido normal; ni un incendio ni una carcajada memorable.",
      "Ha sido normal: entretiene a ratos, luego se queda dormido.",
      "Té tibio: ha sido normal para lo que prometía el título."
    ],
    no_gustado: [
      "No me ha gustado; ¡hasta el equipaje bostezó en el tercer acto!",
      "No me ha gustado: demasiado previsible para mi gusto.",
      "¡Puaj, no me ha gustado! Pedía un poco más de locura."
    ]
  },
  sensible: {
    gustado: [
      "Me ha gustado; deja el corazón tibio mucho después de cerrarlo.",
      "Qué humanidad tan bien escrita: me ha gustado de verdad.",
      "Me ha gustado; hay escenas que cuesta soltar."
    ],
    normal: [
      "Ha sido normal: amable por momentos, sin calar del todo.",
      "Ha sido normal; acompaña sin romper ni enamorar.",
      "Un paseo tranquilo: ha sido normal."
    ],
    no_gustado: [
      "No me ha gustado; me ha dejado frío donde buscaba abrigo.",
      "No me ha gustado: le faltó verdad a sus afectos.",
      "Sinceramente, no me ha gustado."
    ]
  },
  general: {
    gustado: [
      "Me ha gustado; buen viaje de ida y vuelta.",
      "Me ha gustado; merece comentarse con jarra en mano.",
      "Me ha gustado más de lo que esperaba al abrirlo."
    ],
    normal: [
      "Ha sido normal; cumple el camino sin alardes.",
      "Ha sido normal: ni memorable ni para olvidar.",
      "Lectura correcta, ha sido normal."
    ],
    no_gustado: [
      "No me ha gustado; se me ha hecho cuesta arriba.",
      "No me ha gustado: esperaba más de este tomo.",
      "Esta vez no me ha gustado."
    ]
  }
};

function construirOpinionesTabernaSeguidor(seg = {}) {
  const base = FRASES_POR_ARQUETIPO[inferirArquetipoSeguidor(seg)] || FRASES_POR_ARQUETIPO.general;
  const custom = seg.opinionesTaberna || {};

  const completarPostura = (clave) => {
    const propias = Array.isArray(custom[clave]) ? custom[clave].filter(Boolean) : [];
    const respaldo = base[clave] || FRASES_POR_ARQUETIPO.general[clave];
    const combinadas = [...propias, ...respaldo];
    return combinadas.slice(0, 3);
  };

  return {
    gustado: completarPostura("gustado"),
    normal: completarPostura("normal"),
    no_gustado: completarPostura("no_gustado")
  };
}



export const BANCO_SEGUIDORES_NORMALIZADO = BANCO_SEGUIDORES.map((seg) => ({
  ...seg,
  unico: "true",
  opinionesTaberna: construirOpinionesTabernaSeguidor(seg)
}));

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

export const MAX_ACOMPANANTES_ABSOLUTO = 4;

export const TRAMOS_LIMITE_POR_PRESTIGIO = [
  { minPrestigio: 0, maxAcompanantes: 1 },
  { minPrestigio: 300, maxAcompanantes: 2 },
  { minPrestigio: 800, maxAcompanantes: 3 },
  { minPrestigio: 1500, maxAcompanantes: 4 }
];

function normalizarClaveSeguidor(seg) {
  if (!seg) return "";
  if (typeof seg === "string") return seg.trim().toLowerCase();
  return String(seg.id || seg.nombre || seg.titulo || "").trim().toLowerCase();
}

export function obtenerLimiteAcompanantesPorPrestigio(
  prestigioUsuario = 0,
  tramos = TRAMOS_LIMITE_POR_PRESTIGIO,
  topeAbsoluto = MAX_ACOMPANANTES_ABSOLUTO
) {
  const prestigio = Math.max(0, Number(prestigioUsuario) || 0);
  let limite = 1;

  for (const tramo of tramos) {
    if (prestigio >= Number(tramo.minPrestigio || 0)) {
      limite = Number(tramo.maxAcompanantes || limite);
    }
  }

  return Math.min(Math.max(1, limite), topeAbsoluto);
}

/**
 * Paso 1 al obtener un seguidor:
 * Valida prestigio, unicidad y cupo según prestigio.
 * Si hay sitio, lo añade; si está lleno, pide decidir (despedir a uno o rechazar el nuevo).
 */
export function evaluarSeguidorObtenido({
  seguidorObtenido,
  acompanantesActivos = [],
  prestigioUsuario = 0,
  nivelUsuario = null
}) {
  const actuales = Array.isArray(acompanantesActivos) ? [...acompanantesActivos] : [];
  const prestigio = Number(prestigioUsuario) || 0;
  //const limite = obtenerLimiteAcompanantesPorPrestigio(prestigio); // antiguo limite por prestigio
  const limite =
  typeof nivelUsuario === "number" || nivelUsuario
    ? obtenerLimiteAcompanantesPorNivel(nivelUsuario)
    : obtenerLimiteAcompanantesPorPrestigio(prestigioUsuario);

  if (!seguidorObtenido || typeof seguidorObtenido !== "object") {
    return {
      ok: false,
      estado: "invalido",
      limite,
      acompanantesActivos: actuales
    };
  }

  const requisito = Number(
    seguidorObtenido.prestigioRequerido ?? seguidorObtenido.minPrestigio ?? 0
  );
  if (prestigio < requisito) {
    return {
      ok: true,
      estado: "sin_prestigio_suficiente",
      prestigioRequerido: requisito,
      prestigioUsuario: prestigio,
      limite,
      acompanantesActivos: actuales
    };
  }

  const esUnico = seguidorObtenido.unico === true || seguidorObtenido.unico === "true";
  const claveNueva = normalizarClaveSeguidor(seguidorObtenido);
  const yaEstaActivo = actuales.some(
    (item) => normalizarClaveSeguidor(item) === claveNueva
  );

  if (esUnico && yaEstaActivo) {
    return {
      ok: true,
      estado: "duplicado_ignorado",
      limite,
      acompanantesActivos: actuales
    };
  }

  if (actuales.length < limite) {
    return {
      ok: true,
      estado: "anadido",
      limite,
      acompanantesActivos: [...actuales, seguidorObtenido]
    };
  }

  return {
    ok: true,
    estado: "cupo_lleno_elegir",
    limite,
    acompanantesActivos: actuales,
    candidato: seguidorObtenido
  };
}

/**
 * Paso 2 cuando estado === "cupo_lleno_elegir":
 * - Si aceptarNuevo === false: descarta el seguidor obtenido y deja el grupo igual.
 * - Si aceptarNuevo === true: despide al acompañante indicado y mete al nuevo.
 */
export function resolverEleccionEnObtencion({
  candidato,
  acompanantesActivos = [],
  prestigioUsuario = 0,
  nivelUsuario = null,
  aceptarNuevo = false,
  idAcompananteADespedir = null
}) {
  const actuales = Array.isArray(acompanantesActivos) ? [...acompanantesActivos] : [];
  // const limite = obtenerLimiteAcompanantesPorPrestigio(prestigioUsuario); //limite anterior por prestigio

  const limite =
  typeof nivelUsuario === "number" || nivelUsuario
    ? obtenerLimiteAcompanantesPorNivel(nivelUsuario)
    : obtenerLimiteAcompanantesPorPrestigio(prestigioUsuario);

  if (!aceptarNuevo) {
    return {
      ok: true,
      estado: "nuevo_descartado",
      descartado: candidato || null,
      limite,
      acompanantesActivos: actuales
    };
  }

  const claveSaliente = normalizarClaveSeguidor(idAcompananteADespedir);
  const idx = actuales.findIndex((item) => normalizarClaveSeguidor(item) === claveSaliente);

  if (idx === -1) {
    return {
      ok: false,
      estado: "acompanante_no_encontrado",
      limite,
      acompanantesActivos: actuales
    };
  }

  const [despedido] = actuales.splice(idx, 1);
  const nuevaLista = [...actuales, candidato].slice(0, limite);

  return {
    ok: true,
    estado: "reemplazo_completado",
    despedido,
    incorporado: candidato,
    limite,
    acompanantesActivos: nuevaLista
  };
}

export const TRAMOS_LIMITE_POR_NIVEL = [
  { minNivel: 1, maxAcompanantes: 1 },
  { minNivel: 4, maxAcompanantes: 2 },
  { minNivel: 8, maxAcompanantes: 3 },
  { minNivel: 12, maxAcompanantes: 4 }
];

export function obtenerLimiteAcompanantesPorNivel(
  nivelUsuario = 1,
  tramos = TRAMOS_LIMITE_POR_NIVEL,
  topeAbsoluto = MAX_ACOMPANANTES_ABSOLUTO
) {
  const nivel = Math.max(1, Number(nivelUsuario) || 1);
  let limite = 1;

  for (const tramo of tramos) {
    if (nivel >= Number(tramo.minNivel || 1)) {
      limite = Number(tramo.maxAcompanantes || limite);
    }
  }

  return Math.min(Math.max(1, limite), topeAbsoluto);
}