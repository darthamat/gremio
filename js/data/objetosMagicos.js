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

export const OBJETOS_LEGENDARIOS_MAGICOS = BANCO_OBJETOS_MAGICOS.filter(
  (obj) => String(obj.rareza || "").toLowerCase() === "legendaria"
);