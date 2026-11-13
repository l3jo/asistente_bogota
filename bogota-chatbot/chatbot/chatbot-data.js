/* Base de conocimiento del asistente. Solo da información: no navega ni busca en internet.
   Edita este archivo para ajustar respuestas a lo que dice TU página.
   (Es .js y no .json a propósito: los navegadores bloquean fetch() de archivos
   locales, y así el sitio sigue funcionando al abrir index.html directamente.)
   - palabras_clave: sin tildes, en minúscula. Cuantas más coincidan, mejor respuesta.
   - enlace: ancla de tu página (ej. "#museo"). Solo se muestra si mostrarEnlaces es true.
   - PRECIOS Y HORARIOS: consultados en noviembre de 2026. Cambian; actualízalos aquí. */
window.CHATBOT_DATA = {
  nombre: "Guía de Bogotá",
  actualizado: "noviembre de 2026",
  mostrarEnlaces: false,
  bienvenida:
    "¡Hola! Soy la guía virtual de Bogotá en el Tiempo. Te cuento cómo cambió la ciudad entre 2020 y 2026, te hablo de sus lugares (Museo del Oro, Plaza de Bolívar, Monserrate y Parque Simón Bolívar) y te armo opciones de tour con costos, días y temporadas.",
  sinRespuesta:
    "Eso todavía no lo tengo. Solo comparto la información de este sitio; prueba con otras palabras o elige uno de los temas de abajo.",
  sugerencias: [
    "Tours y costos",
    "Temporada alta y baja",
    "Bogotá 2020–2026",
    "Museo del Oro",
    "Plaza de Bolívar",
    "Monserrate",
    "Parque Simón Bolívar"
  ],
  faqs: [
    {
      pregunta: "Hola",
      respuesta: "¡Hola! ¿Quieres saber de los lugares, de los cambios de Bogotá desde 2020 o de tours con costos?",
      palabras_clave: ["hola", "buenas", "buenos", "saludos", "hey"],
      enlace: ""
    },
    {
      pregunta: "Gracias",
      respuesta: "¡Con gusto! Si quieres, pregúntame por otro lugar, un tour o la mejor temporada para viajar.",
      palabras_clave: ["gracias", "listo", "perfecto", "genial"],
      enlace: ""
    },
    {
      pregunta: "¿De qué trata este sitio?",
      respuesta:
        "Bogotá en el Tiempo es un recorrido interactivo por la historia, el patrimonio y cuatro lugares representativos de la ciudad: el Museo del Oro, la Plaza de Bolívar, Monserrate y el Parque Metropolitano Simón Bolívar. Este asistente además resume cómo cambió Bogotá entre 2020 y 2026 y propone tours.",
      palabras_clave: ["sitio", "pagina", "web", "proyecto", "trata", "objetivo", "asistente"],
      enlace: "#inicio"
    },

    /* ---------- LUGARES ---------- */
    {
      pregunta: "¿Qué es el Museo del Oro?",
      respuesta:
        "El Museo del Oro, del Banco de la República, guarda una de las colecciones de orfebrería prehispánica más grandes del mundo. Muestra cómo las sociedades indígenas de Colombia trabajaron el oro con sentido ritual, social y simbólico, más que como simple riqueza. Está en el centro histórico, junto al Parque de Santander.",
      palabras_clave: ["museo", "oro", "orfebreria", "prehispanico", "dorado", "balsa"],
      enlace: "#museo"
    },
    {
      pregunta: "¿Cuánto cuesta el Museo del Oro y cuál es su horario?",
      respuesta:
        "Entrada general: $5.000 (dato de noviembre de 2026). Los domingos la entrada es gratis para todos y, según información publicada del museo, también para menores de 12 y mayores de 60 (verifica que siga vigente). Abre de martes a sábado desde las 9:00 a. m., con último ingreso hacia las 6:00 p. m., y domingos y festivos de 10:00 a. m. a 4:00 p. m. Cierra los lunes, incluso festivos. La audioguía cuesta cerca de $8.000. Confirma en la página oficial del museo (BanRep Cultural) antes de ir.",
      palabras_clave: ["museo", "oro", "cuesta", "costo", "precio", "tarifa", "entrada", "boleta", "horario", "hora", "abren", "gratis", "domingo", "lunes", "audioguia"],
      enlace: "#museo"
    },
    {
      pregunta: "¿Qué es la Plaza de Bolívar?",
      respuesta:
        "Es la plaza principal del centro histórico de Bogotá. A su alrededor están el Capitolio Nacional, la Catedral Primada, el Palacio de Justicia y el Palacio Liévano (sede de la Alcaldía). Ha sido escenario de actos cívicos, celebraciones y momentos decisivos del país. Recorrerla no cuesta nada.",
      palabras_clave: ["plaza", "bolivar", "centro", "candelaria", "capitolio", "catedral", "palacio"],
      enlace: "#plaza"
    },
    {
      pregunta: "¿De quién es la estatua de la Plaza de Bolívar?",
      respuesta:
        "En el centro de la plaza hay una estatua de Simón Bolívar, obra del escultor italiano Pietro Tenerani, inaugurada en 1846.",
      palabras_clave: ["estatua", "escultura", "tenerani", "monumento", "escultor"],
      enlace: "#plaza"
    },
    {
      pregunta: "¿Qué es Monserrate?",
      respuesta:
        "Monserrate es el cerro tutelar de Bogotá, a más de 3.100 metros de altura. En la cima hay un santuario dedicado al Señor Caído y un mirador con vista a toda la ciudad.",
      palabras_clave: ["monserrate", "cerro", "santuario", "caido", "mirador", "cima"],
      enlace: "#monserrate"
    },
    {
      pregunta: "¿Cómo subo a Monserrate y cuánto cuesta?",
      respuesta:
        "Hay tres formas: a pie por el sendero (gratis, con horario limitado y cierre por mantenimiento algunos días, por lo general los martes), en funicular o en teleférico. Tarifas de lunes a sábado y festivos en 2026: ida y regreso $35.000, un trayecto $21.000 y adulto mayor $29.500. Los domingos y días especiales (como Jueves y Viernes Santo) pueden variar. El ascenso en funicular o teleférico dura unos 5 minutos. Confirma horarios y tarifas en el sitio oficial de Monserrate antes de ir.",
      palabras_clave: ["subir", "subo", "funicular", "teleferico", "caminar", "sendero", "llegar", "pie", "cuesta", "costo", "precio", "tarifa", "horario", "ida", "regreso", "boleta"],
      enlace: "#monserrate"
    },
    {
      pregunta: "¿Qué es el Parque Metropolitano Simón Bolívar?",
      respuesta:
        "Es uno de los parques urbanos más grandes de Bogotá: un gran pulmón verde para el deporte, el descanso y los eventos al aire libre, con lago y ciclorrutas. El ingreso al parque es libre; los eventos especiales pueden tener boletería.",
      palabras_clave: ["parque", "simon", "metropolitano", "bolivar", "lago", "verde", "ciclorruta"],
      enlace: ""
    },

    /* ---------- HISTORIA (contexto) ---------- */
    {
      pregunta: "¿Cuándo se fundó Bogotá?",
      respuesta:
        "Bogotá fue fundada el 6 de agosto de 1538 por Gonzalo Jiménez de Quesada, en territorio muisca.",
      palabras_clave: ["fundacion", "fundo", "fundada", "fundador", "1538", "quesada", "origen"],
      enlace: ""
    },
    {
      pregunta: "¿Cómo es la historia de Bogotá en resumen?",
      respuesta:
        "Va del territorio muisca (Bacatá), pasa por la fundación española de 1538, la Colonia y la independencia, hasta la metrópoli actual. La línea del tiempo del sitio recorre cada época con cinco pestañas.",
      palabras_clave: ["historia", "historico", "evolucion", "resumen", "pasado", "tiempo"],
      enlace: ""
    },
    {
      pregunta: "¿Quiénes eran los muiscas?",
      respuesta:
        "Antes de la llegada de los españoles, el altiplano era territorio muisca, un conjunto de pueblos agricultores y orfebres. Bacatá era uno de sus centros principales.",
      palabras_clave: ["muisca", "indigena", "bacata", "zipa", "territorio"],
      enlace: ""
    },
    {
      pregunta: "¿Cómo era Bogotá en la época colonial?",
      respuesta:
        "Durante la Colonia, Santafé de Bogotá fue capital del Virreinato de la Nueva Granada: centro político, religioso y administrativo, con plaza mayor, iglesias y conventos.",
      palabras_clave: ["colonia", "colonial", "virreinato", "santafe", "espanol", "virrey"],
      enlace: ""
    },
    {
      pregunta: "¿Qué pasó en el siglo XIX?",
      respuesta:
        "El 20 de julio de 1810 ocurrió el Grito de Independencia, que abrió el camino a la independencia. Después, Bogotá se consolidó como capital de la república.",
      palabras_clave: ["xix", "independencia", "1810", "grito", "republica"],
      enlace: ""
    },
    {
      pregunta: "¿Qué pasó en el siglo XX?",
      respuesta:
        "Bogotá creció y se modernizó rápidamente. Un hito fue el 9 de abril de 1948, el Bogotazo, tras el asesinato de Jorge Eliécer Gaitán, que transformó el centro de la ciudad.",
      palabras_clave: ["xx", "bogotazo", "1948", "gaitan", "modernizacion", "crecimiento"],
      enlace: ""
    },
    {
      pregunta: "¿Cómo es Bogotá hoy?",
      respuesta:
        "Hoy Bogotá es la capital de Colombia y una metrópoli que combina rascacielos, patrimonio histórico, universidades, museos y una intensa vida cultural. Pregúntame por sus cambios entre 2020 y 2026.",
      palabras_clave: ["actualidad", "hoy", "actual", "moderna", "capital", "ahora"],
      enlace: ""
    },

    /* ---------- CAMBIOS 2020–2026 ---------- */
    {
      pregunta: "¿Qué cambió en Bogotá entre 2020 y 2026?",
      respuesta:
        "En resumen:\n• 2020: la pandemia detiene la ciudad y el turismo.\n• 2021–2022: reapertura por etapas y arranque de la recuperación.\n• 2024–2025: el turismo se recupera con fuerza; en 2025 llegan cerca de 14 millones de visitantes.\n• 2026: la Línea 1 del Metro supera el 83 % de avance (operación prevista para marzo de 2028) y sube el pasaje de TransMilenio.\nPregúntame por cada tema: pandemia, reapertura, turismo, metro, transporte o precios.",
      palabras_clave: ["cambio", "transformacion", "2020", "2026", "pospandemia", "despues", "novedades"],
      enlace: ""
    },
    {
      pregunta: "¿Cómo vivió Bogotá la pandemia en 2020?",
      respuesta:
        "En marzo de 2020 Bogotá entró en cuarentena por la covid-19: museos, Monserrate y los sitios turísticos cerraron y el turismo se frenó casi por completo. Hubo cuarentenas por localidades, protocolos de bioseguridad, reapertura gradual y ciclovías temporales para descongestionar el transporte público.",
      palabras_clave: ["pandemia", "covid", "coronavirus", "cuarentena", "confinamiento", "encierro", "2020", "bioseguridad", "ciclovia"],
      enlace: ""
    },
    {
      pregunta: "¿Cómo fue la reapertura en 2021 y 2022?",
      respuesta:
        "En 2021 llegaron la vacunación y la reapertura por etapas; por ejemplo, el Museo del Oro pedía reserva previa para entrar. Desde 2022 el turismo en Bogotá se recuperó de forma sostenida, impulsado por la vuelta de los vuelos.",
      palabras_clave: ["reapertura", "reabrir", "2021", "2022", "vacuna", "vacunacion", "reabrieron"],
      enlace: ""
    },
    {
      pregunta: "¿Cómo está el turismo en Bogotá después de la pandemia?",
      respuesta:
        "Se recuperó y creció. En 2024 el empleo en turismo de la ciudad llegó al 97,8 % del nivel de 2019, y en 2025 Bogotá recibió cerca de 14 millones de visitantes, más de 1,9 millones de ellos internacionales (entre los que más llegan: Estados Unidos, Venezuela y México). También crecieron los planes urbanos y las experiencias locales.",
      palabras_clave: ["turismo", "turistas", "visitantes", "recuperacion", "2024", "2025", "empleo", "extranjeros", "cifras", "millones", "internacionales"],
      enlace: ""
    },
    {
      pregunta: "¿Cómo va el Metro de Bogotá?",
      respuesta:
        "La Línea 1 del Metro alcanzó 83,73 % de avance al cierre de septiembre de 2026. Tendrá 16 estaciones y su operación comercial está prevista para marzo de 2028. Mientras tanto hay obras y cierres viales, sobre todo sobre la avenida Caracas.",
      palabras_clave: ["metro", "estaciones", "caracas", "viaducto", "trenes", "tren", "2028", "obras", "avance"],
      enlace: ""
    },
    {
      pregunta: "¿Cuánto cuesta el pasaje de TransMilenio en 2026?",
      respuesta:
        "Desde el 14 de enero de 2026 el pasaje de TransMilenio, el SITP zonal y TransMiCable cuesta $3.550 por viaje; en 2025 costaba $3.200. Es la forma más práctica de moverte entre los lugares del sitio.",
      palabras_clave: ["transmilenio", "sitp", "pasaje", "bus", "buses", "transporte", "tarifa", "transmicable", "moverse", "precio", "costo", "cuesta"],
      enlace: ""
    },
    {
      pregunta: "¿Cómo cambiaron los precios desde la pandemia?",
      respuesta:
        "Algunos ejemplos: el Museo del Oro costaba $4.000 en 2021 y hoy cuesta $5.000; subir a Monserrate (ida y regreso, lunes a sábado) pasó de $32.000 en 2025 a $35.000 en 2026; y el pasaje de TransMilenio subió de $3.200 a $3.550 en enero de 2026.",
      palabras_clave: ["subieron", "subio", "aumento", "aumentaron", "cambiaron", "inflacion", "caro", "mas"],
      enlace: ""
    },

    /* ---------- TOURS, COSTOS Y DÍAS ---------- */
    {
      pregunta: "¿Qué tours me recomiendan y cuánto cuestan?",
      respuesta:
        "Te propongo tres tours por los lugares del sitio (valores por persona, solo entradas y transporte en TransMilenio):\n• 1 día (exprés): ≈ $54.200\n• 2 días: ≈ $68.400\n• 3 días (tranquilo): ≈ $82.600\nNo incluyen comida, hospedaje ni guía. Escribe «tour 1 día», «tour 2 días» o «tour 3 días» para ver el detalle. Valores de referencia (noviembre de 2026): confírmalos antes de ir.",
      palabras_clave: ["tour", "tours", "tuor", "paquete", "itinerario", "ruta", "plan", "costos", "costo", "presupuesto", "paseo", "opciones", "recorrido"],
      enlace: ""
    },
    {
      pregunta: "Tour de 1 día",
      respuesta:
        "TOUR EXPRÉS · 1 día · ≈ $54.200 por persona\n• Mañana: Plaza de Bolívar (gratis) y Museo del Oro ($5.000).\n• Tarde: Monserrate en funicular o teleférico, ida y regreso ($35.000).\n• Transporte: ≈ 4 viajes en TransMilenio ($14.200).\nMejor de miércoles a viernes: el museo cierra los lunes, el sendero de Monserrate suele cerrar los martes y los fines de semana hay más gente. El Parque Simón Bolívar queda para otro día.",
      palabras_clave: ["tour", "tuor", "1", "dia", "expres", "rapido", "corto"],
      enlace: ""
    },
    {
      pregunta: "Tour de 2 días",
      respuesta:
        "TOUR DE 2 DÍAS · ≈ $68.400 por persona\n• Día 1 (centro histórico): Plaza de Bolívar (gratis) y Museo del Oro ($5.000).\n• Día 2: Monserrate por la mañana, ida y regreso ($35.000), y Parque Metropolitano Simón Bolívar por la tarde (gratis).\n• Transporte: ≈ 8 viajes en TransMilenio ($28.400).\nLleva ropa de abrigo para Monserrate (hace frío arriba) y agenda el día 1 de martes a sábado o en domingo, cuando el museo es gratis.",
      palabras_clave: ["tour", "tuor", "2", "dos", "dia"],
      enlace: ""
    },
    {
      pregunta: "Tour de 3 días",
      respuesta:
        "TOUR TRANQUILO · 3 días · ≈ $82.600 por persona\n• Día 1: Plaza de Bolívar y La Candelaria a pie (gratis) y Museo del Oro ($5.000).\n• Día 2: Monserrate, ida y regreso ($35.000).\n• Día 3: Parque Metropolitano Simón Bolívar con calma: caminar, bici o picnic (gratis).\n• Transporte: ≈ 12 viajes en TransMilenio ($42.600).\nSi quieres ahorrar, sube Monserrate a pie y baja en funicular o teleférico ($21.000 un trayecto): ahorras unos $14.000.",
      palabras_clave: ["tour", "tuor", "3", "tres", "dia", "tranquilo", "relajado", "calma"],
      enlace: ""
    },
    {
      pregunta: "¿Cuántos días necesito para conocer estos lugares?",
      respuesta:
        "Para lo esencial alcanza 1 día (Plaza de Bolívar, Museo del Oro y Monserrate). Con 2 días sumas el Parque Simón Bolívar sin afán y con 3 días lo recorres todo con calma. Escribe «tour 1 día», «tour 2 días» o «tour 3 días» para ver costos.",
      palabras_clave: ["cuanto", "dia", "necesito", "duracion", "alcanza", "tardo"],
      enlace: ""
    },

    /* ---------- TEMPORADAS ---------- */
    {
      pregunta: "¿Cuándo es temporada alta y temporada baja en Bogotá?",
      respuesta:
        "Temporada alta: Semana Santa, mitad de año (junio y julio) y de diciembre a principios de febrero, además de puentes festivos y la semana de receso escolar de octubre. Hay más gente, filas en Monserrate y hoteles y vuelos más caros.\nTemporada baja: febrero a mayo (salvo Semana Santa) y septiembre a noviembre (salvo la semana de receso). Hay menos gente y mejores precios, aunque llueve más en abril–mayo y octubre–noviembre. Según la fuente, las fechas varían un poco.",
      palabras_clave: ["temporada", "alta", "baja", "alto", "bajo", "santa", "semana", "vacaciones", "receso", "diciembre", "julio"],
      enlace: ""
    },
    {
      pregunta: "¿Cuál es la mejor época para viajar a Bogotá?",
      respuesta:
        "Depende de qué priorices. Para pagar menos y encontrar menos gente, la temporada baja (febrero a mayo y septiembre a noviembre). Febrero y marzo suelen combinar temporada baja con pocas lluvias. Si prefieres ambiente de fiestas y no te importan los precios, diciembre y principios de enero. Lleva siempre paraguas y capas: el clima cambia en el día.",
      palabras_clave: ["mejor", "epoca", "viajar", "clima", "lluvia", "llueve", "mes", "meses", "cuando", "frio"],
      enlace: ""
    },
    {
      pregunta: "¿Qué días hay menos gente?",
      respuesta:
        "Entre semana (de miércoles a viernes) hay menos gente. Los domingos y festivos el centro y Monserrate se llenan y hay filas. El Museo del Oro cierra los lunes y los domingos es gratis, por eso también va más lleno. En temporada alta, madruga: abren desde la mañana y el ambiente es más tranquilo.",
      palabras_clave: ["gente", "llena", "lleno", "multitud", "aglomeracion", "fila", "filas", "concurrido", "tranquilo", "finde"],
      enlace: ""
    },

    /* ---------- CÓMO USAR EL SITIO ---------- */
    {
      pregunta: "¿Cómo funciona la línea del tiempo?",
      respuesta:
        "La línea del tiempo, justo después de la introducción, tiene cinco pestañas: territorio muisca, época colonial, siglo XIX, siglo XX y actualidad. Elige una para ver su descripción.",
      palabras_clave: ["linea", "pestana", "timeline", "cronologia", "epocas"],
      enlace: ""
    },
    {
      pregunta: "¿Qué es el comparador visual?",
      respuesta:
        "Te deja alternar entre dos imágenes con tarjetas. Ojo: no siempre son comparaciones históricas fechadas; el propio sitio lo aclara.",
      palabras_clave: ["comparador", "comparar", "comparacion", "imagenes", "antes", "despues"],
      enlace: ""
    },
    {
      pregunta: "¿Cómo veo las fotos en grande?",
      respuesta:
        "Haz clic en cualquier foto de las galerías para abrir el visor. Cambias de foto con las flechas, los botones o deslizando con el dedo, y lo cierras con Escape, el botón o tocando el fondo.",
      palabras_clave: ["foto", "fotografia", "galeria", "visor", "imagen", "ampliar", "grande"],
      enlace: ""
    },
    {
      pregunta: "¿Cómo funciona el cuestionario?",
      respuesta:
        "El cuestionario (antes del cierre) tiene cinco preguntas de selección única. Cada respuesta se explica, llevas tu puntaje y puedes reintentar al terminar.",
      palabras_clave: ["cuestionario", "quiz", "preguntas", "puntaje", "prueba", "test", "juego"],
      enlace: ""
    },
    {
      pregunta: "¿Qué me recomiendan ver primero?",
      respuesta:
        "Si es tu primera vez: la Plaza de Bolívar y La Candelaria para el centro histórico, el Museo del Oro para la época prehispánica y Monserrate para la vista de la ciudad. Escribe «tours y costos» para armar el recorrido.",
      palabras_clave: ["recomiendan", "recomendacion", "primero", "empezar", "imperdible", "turismo", "conocer"],
      enlace: ""
    },
    {
      pregunta: "¿Puedes buscar en internet?",
      respuesta:
        "No: solo comparto la información que tengo en este sitio y no navego ni busco páginas en vivo. Los precios y horarios son de referencia (noviembre de 2026); para confirmarlos, usa los sitios oficiales del Museo del Oro y de Monserrate.",
      palabras_clave: ["internet", "buscar", "busca", "google", "navegar", "navega", "online", "enlinea"],
      enlace: ""
    }
  ]
};
