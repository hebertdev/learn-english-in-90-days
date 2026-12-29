import type { DayLesson } from '../types/curriculum'

export const week11Lessons: DayLesson[] = [
  {
    dayId: 68,
    date: '2027-03-09',
    month: 3,
    week: 11,
    level: 'A2+',
    category: 'software',
    title: 'Designing a Clean REST API',
    topicEs: 'Discutir posibilidades de diseño en una API',
    reading: {
      sentences: [
        {
          en: 'This morning, our backend team met to design the public REST API for a new student scheduling platform.',
          es: 'Esta mañana, nuestro equipo de backend se reunió para diseñar la API REST pública de una nueva plataforma de horarios estudiantiles.',
        },
        {
          en: 'When you design an API that other developers will consume for years, small naming mistakes could create confusion later.',
          es: 'Cuando diseñas una API que otros desarrolladores consumirán durante años, pequeños errores de nomenclatura podrían crear confusión más adelante.',
        },
        {
          en: 'First, we decided to use clear plural nouns like "/courses" and "/enrollments", because verbs inside URLs might make endpoints feel inconsistent.',
          es: 'Primero, decidimos usar sustantivos plurales claros como "/courses" y "/enrollments", porque los verbos dentro de las URL podrían hacer que los endpoints se sientan inconsistentes.',
        },
        {
          en: 'We also discussed pagination carefully, since returning five thousand records in a single response could easily overwhelm mobile clients.',
          es: 'También discutimos la paginación con cuidado, ya que devolver cinco mil registros en una sola respuesta podría saturar fácilmente a los clientes móviles.',
        },
        {
          en: 'One teammate noted that cursor-based pagination may work better than page numbers if the dataset changes every few seconds.',
          es: 'Un compañero señaló que la paginación basada en cursor puede funcionar mejor que los números de página si el conjunto de datos cambia cada pocos segundos.',
        },
        {
          en: 'For error handling, we agreed that vague messages like "Something went wrong" might frustrate frontend engineers during integration.',
          es: 'Para el manejo de errores, acordamos que mensajes vagos como "Algo salió mal" podrían frustrar a los ingenieros de frontend durante la integración.',
        },
        {
          en: 'Instead, returning consistent HTTP status codes with machine-readable error keys may cut debugging time in half.',
          es: 'En cambio, devolver códigos de estado HTTP consistentes con claves de error legibles por máquina puede reducir el tiempo de depuración a la mitad.',
        },
        {
          en: 'We might also introduce API versioning under "/v1" right away so future breaking changes do not surprise partner apps.',
          es: 'También podríamos introducir versionado de API bajo "/v1" desde el principio para que futuros cambios incompatibles no sorprendan a las aplicaciones asociadas.',
        },
        {
          en: 'Of course, adding extra abstraction too early could slow down our initial sprint if we overengineer every endpoint.',
          es: 'Por supuesto, añadir abstracción adicional demasiado pronto podría frenar nuestro sprint inicial si complicamos innecesariamente cada endpoint.',
        },
        {
          en: 'Good API design is rarely about guessing perfectly; it is about spotting what might break and keeping contracts predictable.',
          es: 'Un buen diseño de API rara vez consiste en adivinar a la perfección; consiste en detectar qué podría fallar y mantener contratos predecibles.',
        },
      ],
      glossary: [
        {
          term: 'endpoints',
          translation: 'puntos de acceso / rutas de la API',
          pronunciation: 'ÉND-points',
          usage: 'Cada URL específica que expone una API para leer o modificar un recurso.',
        },
        {
          term: 'overwhelm',
          translation: 'saturar / abrumar',
          pronunciation: 'ou-ver-UÉLM',
          usage: 'Sobrecargar la memoria, red o capacidad de un sistema (o de una persona).',
        },
        {
          term: 'cursor-based pagination',
          translation: 'paginación basada en cursor',
          pronunciation: 'KÉR-ser béist pa-yi-NÉI-shon',
          usage: 'Técnica de paginación que usa un identificador del último elemento visto para evitar duplicados en listas dinámicas.',
        },
        {
          term: 'breaking changes',
          translation: 'cambios incompatibles (que rompen clientes existentes)',
          pronunciation: 'BRÉI-king CHÉIN-yis',
          usage: 'Modificaciones en una API que obligan a los consumidores actuales a cambiar su código para seguir funcionando.',
        },
        {
          term: 'overengineer',
          translation: 'sobreingenier / complicar de más una solución',
          pronunciation: 'ou-ver-en-yi-NÍR',
          usage: 'Añadir capas o complejidad innecesaria para problemas que aún no existen.',
        },
        {
          term: 'predictable',
          translation: 'predecible / coherente',
          pronunciation: 'pri-DÍK-ta-bol',
          usage: 'Cualidad clave de una buena API: que responda siempre siguiendo las mismas convenciones.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Small naming mistakes could create confusion for other developers later.',
        es: 'Pequeños errores de nomenclatura podrían crear confusión para otros desarrolladores más adelante.',
        pronunciationTip: 'En "could" la "l" es muda (kud) y en "confusion" acentúa la segunda sílaba (kon-FIÚ-shon).',
      },
      {
        en: 'Returning five thousand records in a single response could easily overwhelm mobile clients.',
        es: 'Devolver cinco mil registros en una sola respuesta podría saturar fácilmente a los clientes móviles.',
        pronunciationTip: 'Pronuncia "overwhelm" con énfasis al final (ou-ver-UÉLM) y "clients" en dos sílabas (KLÁI-ents).',
      },
      {
        en: 'Cursor-based pagination may work better if the dataset changes every few seconds.',
        es: 'La paginación basada en cursor puede funcionar mejor si el conjunto de datos cambia cada pocos segundos.',
        pronunciationTip: 'Enlaza "may work" con suavidad y marca "KÉR-ser" y "DÉI-ta-set".',
      },
      {
        en: 'We might introduce API versioning right away to avoid breaking changes.',
        es: 'Podríamos introducir versionado de API desde el principio para evitar cambios incompatibles.',
        pronunciationTip: 'En "might" la "gh" es muda (máit) y en "versioning" pronuncia "VÉR-sho-ning".',
      },
      {
        en: 'Good API design is about spotting what might break and keeping contracts predictable.',
        es: 'Un buen diseño de API consiste en detectar qué podría fallar y mantener contratos predecibles.',
        pronunciationTip: 'Pronuncia "contracts" como sustantivo con acento inicial (KÓN-trakts) y "pri-DÍK-ta-bol".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Why did the team choose plural nouns instead of verbs inside their API URLs?',
        questionEs: '¿Por qué el equipo eligió sustantivos en plural en lugar de verbos dentro de las URL de su API?',
        hintEs: 'Mira la tercera oración sobre consistencia en los endpoints.',
        sampleAnswer: 'Because verbs inside URLs might make endpoints feel inconsistent.',
        sampleAnswerEs: 'Porque los verbos dentro de las URL podrían hacer que los endpoints se sientan inconsistentes.',
      },
      {
        id: 'q2',
        question: 'When may cursor-based pagination work better than page numbers?',
        questionEs: '¿Cuándo puede funcionar mejor la paginación basada en cursor que los números de página?',
        hintEs: 'Revisa la quinta oración sobre cómo cambia el conjunto de datos.',
        sampleAnswer: 'It may work better when the dataset changes every few seconds.',
        sampleAnswerEs: 'Puede funcionar mejor cuando el conjunto de datos cambia cada pocos segundos.',
      },
      {
        id: 'q3',
        question: 'How may consistent HTTP status codes and machine-readable error keys help the team?',
        questionEs: '¿Cómo pueden ayudar al equipo los códigos de estado HTTP consistentes y las claves de error legibles por máquina?',
        hintEs: 'Busca en la séptima oración el beneficio sobre la depuración.',
        sampleAnswer: 'They may cut debugging time in half during frontend integration.',
        sampleAnswerEs: 'Pueden reducir a la mitad el tiempo de depuración durante la integración del frontend.',
      },
      {
        id: 'q4',
        question: 'What risk could appear if the team adds extra abstraction too early?',
        questionEs: '¿Qué riesgo podría aparecer si el equipo añade abstracción adicional demasiado pronto?',
        hintEs: 'Fíjate en la novena oración sobre el sprint inicial.',
        sampleAnswer: 'Adding extra abstraction too early could slow down their initial sprint if they overengineer every endpoint.',
        sampleAnswerEs: 'Añadir abstracción adicional demasiado pronto podría frenar su sprint inicial si sobreingenian cada endpoint.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'If we skip input validation on this endpoint, invalid payloads could ___.',
        instructionEs: 'Usa "could" para señalar un riesgo técnico posible en una reunión de diseño.',
        example: 'If we skip input validation on this endpoint, invalid payloads could corrupt our billing records.',
        exampleEs: 'Si omitimos la validación de entrada en este endpoint, las cargas útiles inválidas podrían corromper nuestros registros de facturación.',
      },
      {
        id: 'p2',
        template: 'Adding caching to our read endpoints might ___, especially when ___.',
        instructionEs: 'Usa "might" para proponer una mejora de diseño con tono colaborativo y prudente.',
        example: 'Adding caching to our read endpoints might reduce database load, especially when hundreds of students check grades simultaneously.',
        exampleEs: 'Añadir caché a nuestros endpoints de lectura podría reducir la carga de la base de datos, especialmente cuando cientos de estudiantes consultan calificaciones simultáneamente.',
      },
      {
        id: 'p3',
        template: 'Using ___ may be a cleaner option if our app needs to ___.',
        instructionEs: 'Usa "may" en un registro técnico profesional para plantear una alternativa viable.',
        example: 'Using webhooks may be a cleaner option if our app needs to notify external services asynchronously.',
        exampleEs: 'Usar webhooks puede ser una opción más limpia si nuestra aplicación necesita notificar a servicios externos de forma asíncrona.',
      },
    ],
    speaking: {
      title: 'Reviewing a REST API Proposal With My Team',
      promptEs:
        "Habla durante 210 segundos simulando una revisión del diseño de una API con tu equipo de backend. Usa \"might\", \"may\" y \"could\" para explorar posibles riesgos del diseño, proponer mejoras (nombres, paginación, control de versiones y formatos de error) y equilibrar la sencillez con las necesidades futuras.",
      promptEn:
        'Speak for 210 seconds role-playing an API design review with your backend team. Use "might", "may", and "could" to explore possible design risks, propose improvements (naming, pagination, versioning, error formats), and balance simplicity against future needs.',
      durationSeconds: 210,
      guidingPoints: [
        'One naming or URL convention problem that could confuse API consumers',
        'Why pagination or rate limiting may protect mobile and backend performance',
        'How better error responses might help frontend developers debug faster',
        'One area where overengineering could slow down the current sprint',
      ],
      guidingPointsEs: [
        'Un problema de nomenclatura o convención de URL que podría confundir a quienes consumen la API',
        'Por qué la paginación o el límite de tasa pueden proteger el rendimiento móvil y del backend',
        'Cómo mejores respuestas de error podrían ayudar a los desarrolladores de frontend a depurar más rápido',
        'Un área donde la sobreingeniería podría frenar el sprint actual',
      ],
    },
    grammar: {
      title: 'Modales de posibilidad (might, may, could)',
      explanationEs:
        'En discusiones técnicas y diseño de software, usamos "might", "may" y "could" + verbo en forma base para expresar posibilidades o riesgos sin sonar absolutos ni autoritarios. "May" suena ligeramente más formal (ideal en documentos y reuniones con clientes), "might" expresa una posibilidad moderada o prudente, y "could" suele resaltar lo que podría suceder como consecuencia o alternativa viable. Recuerda: nunca llevan "to" después del modal ("might help", NO "might to help").',
      examples: [
        {
          en: 'Vague error messages might frustrate frontend developers.',
          es: 'Los mensajes de error vagos podrían frustrar a los desarrolladores de frontend.',
        },
        {
          en: 'Cursor-based pagination may perform better on live feeds.',
          es: 'La paginación basada en cursor puede rendir mejor en flujos en vivo.',
        },
        {
          en: 'Returning huge payloads could overwhelm slow mobile networks.',
          es: 'Devolver cargas enormes podría saturar redes móviles lentas.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la opción gramaticalmente correcta para expresar una posibilidad en una reunión técnica: "Exposing internal database IDs ___ create a security risk later."',
        promptEs: 'Elige la opción gramaticalmente correcta para expresar una posibilidad en una reunión técnica: "Exponer identificadores internos de la base de datos ___ crear un riesgo de seguridad más adelante."',
        options: ['might', 'might to', 'mights', 'could to'],
        answer: 'might',
        feedbackEs:
          'Los modales de posibilidad ("might", "may", "could") no se conjugan con "-s" ni llevan "to" antes del verbo base: "might create".',
      },
    },
  },
  {
    dayId: 69,
    date: '2027-03-10',
    month: 3,
    week: 11,
    level: 'A2+',
    category: 'everyday',
    title: 'Balancing Study, Work, and Rest',
    topicEs: 'Dar recomendaciones firmes pero naturales',
    reading: {
      sentences: [
        {
          en: 'Many software engineering students try to juggle university courses, part-time work, and personal projects all at the same time.',
          es: 'Muchos estudiantes de ingeniería de software intentan hacer malabares con materias universitarias, trabajo de medio tiempo y proyectos personales al mismo tiempo.',
        },
        {
          en: 'Early in my degree, I believed that sleeping five hours a night was a badge of dedication, until burnout caught up with me.',
          es: 'Al inicio de mi carrera, creía que dormir cinco horas por noche era una insignia de dedicación, hasta que el agotamiento me alcanzó.',
        },
        {
          en: 'Since then, I have realized that every student should treat rest as part of their productivity system rather than a guilty luxury.',
          es: 'Desde entonces, me he dado cuenta de que cada estudiante debería tratar el descanso como parte de su sistema de productividad y no como un lujo culposo.',
        },
        {
          en: 'In fact, we ought to schedule recovery blocks on our calendars with the same seriousness that we give to coding deadlines.',
          es: 'De hecho, deberíamos agendar bloques de recuperación en nuestros calendarios con la misma seriedad que damos a las fechas límite de programación.',
        },
        {
          en: 'When a busy week starts piling up, you had better cut low-priority commitments early before exhaustion ruins your focus.',
          es: 'Cuando una semana ocupada empieza a acumularse, más te vale recortar compromisos de baja prioridad pronto antes de que el agotamiento arruine tu concentración.',
        },
        {
          en: 'You had better not promise extra overtime during exam week if you already feel mentally drained on Monday.',
          es: 'Más te vale no prometer horas extra durante la semana de exámenes si ya te sientes mentalmente agotado el lunes.',
        },
        {
          en: 'Friends ought to remind one another to step away from screens, eat proper lunches, and walk outside for fresh air.',
          es: 'Los amigos deberían recordarse mutuamente alejarse de las pantallas, almorzar adecuadamente y caminar afuera para tomar aire fresco.',
        },
        {
          en: 'Of course, there will always be occasional crunch weeks when you should push harder to finish an important milestone.',
          es: 'Por supuesto, siempre habrá semanas puntuales de presión intensa en las que deberías esforzarte más para terminar un hito importante.',
        },
        {
          en: 'Even during intense sprints, however, you had better protect at least one screen-free evening so your brain can reset.',
          es: 'Sin embargo, incluso durante sprints intensos, más te vale proteger al menos una tarde sin pantallas para que tu cerebro pueda reiniciarse.',
        },
        {
          en: 'Sustainable careers are not built by sprinting nonstop; they are built by steady habits that respect human limits.',
          es: 'Las carreras sostenibles no se construyen corriendo al máximo sin parar; se construyen con hábitos constantes que respetan los límites humanos.',
        },
      ],
      glossary: [
        {
          term: 'juggle',
          translation: 'hacer malabares con / compaginar varias tareas',
          pronunciation: 'YÁ-gol',
          usage: 'Verbo muy idiomático para describir manejar múltiples responsabilidades exigentes a la vez.',
        },
        {
          term: 'burnout',
          translation: 'agotamiento crónico / desgaste laboral o académico',
          pronunciation: 'BÉRN-aut',
          usage: 'Estado de cansancio físico y mental extremo causado por estrés prolongado sin descanso.',
        },
        {
          term: 'piling up',
          translation: 'acumulándose',
          pronunciation: 'PÁI-ling ap',
          usage: 'Verbo frasal usado cuando tareas, correos o pendientes se amontonan rápidamente.',
        },
        {
          term: 'mentally drained',
          translation: 'mentalmente agotado / sin batería mental',
          pronunciation: 'MÉN-ta-li dréind',
          usage: 'Expresión natural para describir fatiga cognitiva después de mucho esfuerzo intelectual.',
        },
        {
          term: 'crunch weeks',
          translation: 'semanas de máxima presión antes de una entrega',
          pronunciation: 'kranch uíks',
          usage: 'Término común en tecnología para periodos cortos de trabajo intenso antes de un lanzamiento o examen.',
        },
        {
          term: 'sustainable',
          translation: 'sostenible / que se puede mantener a largo plazo',
          pronunciation: 'sos-TÉI-na-bol',
          usage: 'Se aplica a un ritmo de estudio o trabajo saludable que no termina en desgaste.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Every student should treat rest as part of their productivity system.',
        es: 'Cada estudiante debería tratar el descanso como parte de su sistema de productividad.',
        pronunciationTip: 'En "should treat" evita soltar demasiado la /d/ final de "should"; únelo suave con "treat".',
      },
      {
        en: 'We ought to schedule recovery blocks with the same seriousness we give to deadlines.',
        es: 'Deberíamos agendar bloques de recuperación con la misma seriedad que damos a las fechas límite.',
        pronunciationTip: 'Pronuncia "ought to" de forma natural como "Ó-ta" o "ÓT-tu" (la "gh" es muda).',
      },
      {
        en: 'You had better cut low-priority commitments early before exhaustion ruins your focus.',
        es: 'Más te vale recortar compromisos de baja prioridad pronto antes de que el agotamiento arruine tu concentración.',
        pronunciationTip: 'En conversación real suele decirse "You\'d better cut..." (iúd BÉ-ter kat); en "exhaustion" la "h" es muda (ig-ZÓS-chon).',
      },
      {
        en: 'You had better not promise extra overtime if you already feel mentally drained.',
        es: 'Más te vale no prometer horas extra si ya te sientes mentalmente agotado.',
        pronunciationTip: 'Nota la negación "had better not" (sin "don\'t") y acentúa "ÓU-ver-taim".',
      },
      {
        en: 'Sustainable careers are built by steady habits that respect human limits.',
        es: 'Las carreras sostenibles se construyen con hábitos constantes que respetan los límites humanos.',
        pronunciationTip: 'Pronuncia "steady" con vocal corta (STÉ-di) y acentúa "sos-TÉI-na-bol".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What mistaken belief did the speaker have early in their degree?',
        questionEs: '¿Qué creencia equivocada tenía el hablante al inicio de su carrera?',
        hintEs: 'Mira la segunda oración sobre dormir cinco horas.',
        sampleAnswer: 'They believed that sleeping five hours a night was a badge of dedication until burnout caught up with them.',
        sampleAnswerEs: 'Creía que dormir cinco horas por noche era una insignia de dedicación hasta que el agotamiento lo alcanzó.',
      },
      {
        id: 'q2',
        question: 'How does the speaker suggest scheduling recovery blocks?',
        questionEs: '¿Cómo sugiere el hablante agendar los bloques de recuperación?',
        hintEs: 'Revisa la cuarta oración donde se usa "ought to".',
        sampleAnswer: 'We ought to schedule recovery blocks on our calendars with the same seriousness that we give to coding deadlines.',
        sampleAnswerEs: 'Deberíamos agendar bloques de recuperación en nuestros calendarios con la misma seriedad que damos a las fechas límite de programación.',
      },
      {
        id: 'q3',
        question: 'What should you avoid promising during exam week if you feel drained on Monday?',
        questionEs: '¿Qué deberías evitar prometer durante la semana de exámenes si ya te sientes agotado el lunes?',
        hintEs: 'Fíjate en la sexta oración con "had better not".',
        sampleAnswer: 'You had better not promise extra overtime during exam week.',
        sampleAnswerEs: 'Más te vale no prometer horas extra durante la semana de exámenes.',
      },
      {
        id: 'q4',
        question: 'Even during intense sprints, what does the speaker advise protecting?',
        questionEs: 'Incluso durante sprints intensos, ¿qué aconseja proteger el hablante?',
        hintEs: 'Lee la penúltima oración sobre una tarde sin pantallas.',
        sampleAnswer: 'You had better protect at least one screen-free evening so your brain can reset.',
        sampleAnswerEs: 'Más te vale proteger al menos una tarde sin pantallas para que tu cerebro pueda reiniciarse.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: "When you juggle work and university, you ought to ___ every ___.",
        instructionEs: 'Usa "ought to" para dar una recomendación sensata y responsable sobre el equilibrio personal.',
        example: 'When you juggle work and university, you ought to review your weekly priorities every Sunday evening.',
        exampleEs: 'Cuando compaginas trabajo y universidad, deberías revisar tus prioridades semanales cada domingo por la tarde.',
      },
      {
        id: 'p2',
        template: 'If you start feeling burned out, you had better ___ before ___.',
        instructionEs: 'Usa "had better" para dar una advertencia firme con consecuencia clara si no se actúa.',
        example: 'If you start feeling burned out, you had better talk to your manager before your code quality drops.',
        exampleEs: 'Si empiezas a sentir agotamiento, más te vale hablar con tu líder antes de que baje la calidad de tu código.',
      },
      {
        id: 'p3',
        template: 'During a crunch week, I had better not ___, because ___.',
        instructionEs: 'Usa "had better not" para recordarte un límite personal importante.',
        example: 'During a crunch week, I had better not drink coffee after 5 PM, because it destroys my sleep quality.',
        exampleEs: 'Durante una semana de presión intensa, más me vale no tomar café después de las 5 p. m., porque destruye la calidad de mi sueño.',
      },
    ],
    speaking: {
      title: 'Practical Rules for Avoiding Student Burnout',
      promptEs:
        "Habla durante 210 segundos para aconsejar a un estudiante de ingeniería que compagina la universidad con el trabajo y empieza a sentirse agotado. Usa \"should\", \"ought to\" y \"had better / had better not\" para variar la intensidad de tus recomendaciones desde consejos amistosos hasta advertencias urgentes.",
      promptEn:
        "Speak for 210 seconds advising an engineering student who is juggling university and work and starting to feel burned out. Use \"should\", \"ought to\", and \"had better / had better not\" to vary the strength of your recommendations from friendly advice to urgent warnings.",
      durationSeconds: 210,
      guidingPoints: [
        'One general habit every busy student should adopt to protect sleep',
        'Something teammates or friends ought to remind each other about rest',
        'Two firm warnings using "had better" and "had better not" for crunch weeks',
        'Why sustainable habits beat nonstop sprinting in a tech career',
      ],
      guidingPointsEs: [
        'Un hábito general que todo estudiante ocupado debería adoptar para proteger el sueño',
        'Algo que compañeros o amigos deberían recordarse mutuamente sobre el descanso',
        'Dos advertencias firmes usando "had better" y "had better not" para semanas de máxima presión',
        'Por qué los hábitos sostenibles superan a correr sin parar en una carrera tecnológica',
      ],
    },
    grammar: {
      title: 'Modales de recomendación (should, ought to, had better)',
      explanationEs:
        'Los tres sirven para recomendar, pero con distinta intensidad: "should" es el consejo cotidiano más neutral; "ought to" es equivalente a "should" pero con un matiz de sensatez o deber moral/práctico (lleva "to" antes de otro verbo: "ought to schedule"); "had better" ("\'d better") es mucho más firme y urgente, porque implica una consecuencia negativa si no sigues el consejo. Su forma negativa es "had better not + verbo base" (NUNCA "hadn\'t better" ni "had better to").',
      examples: [
        {
          en: 'You should take a short walk between study blocks.',
          es: 'Deberías dar una caminata corta entre bloques de estudio.',
        },
        {
          en: 'We ought to schedule rest as seriously as coding deadlines.',
          es: 'Deberíamos agendar el descanso con tanta seriedad como las entregas de código.',
        },
        {
          en: 'You had better not skip sleep before a production deployment.',
          es: 'Más te vale no saltarte el sueño antes de un despliegue a producción.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa la advertencia firme en negativo: "Your laptop battery is at 3% during a database migration. You ___ (had better / not) unplug it right now!"',
        promptEs: 'Completa la advertencia firme en negativo: "La batería de tu laptop está al 3 % durante una migración de base de datos. ¡___ desenchufarla ahora mismo!"',
        answer: 'had better not',
        acceptedAnswers: ['had better not', "'d better not"],
        feedbackEs:
          'El negativo de "had better" se forma añadiendo "not" justo después de "better", seguido del verbo base sin "to": "had better not unplug".',
      },
    },
  },
  {
    dayId: 70,
    date: '2027-03-11',
    month: 3,
    week: 11,
    level: 'A2+',
    category: 'software',
    title: 'Reporting a Critical Production Incident',
    topicEs: 'Reportar un incidente técnico con precisión',
    reading: {
      sentences: [
        {
          en: 'At 2:14 PM yesterday, a critical incident was triggered in our authentication service shortly after a routine configuration update.',
          es: 'Ayer a las 2:14 p. m., se activó un incidente crítico en nuestro servicio de autenticación poco después de una actualización rutinaria de configuración.',
        },
        {
          en: 'Within three minutes, automated alerts were sent to the on-call channel because login requests were rejected across all regions.',
          es: 'En cuestión de tres minutos, se enviaron alertas automatizadas al canal de guardia porque las solicitudes de inicio de sesión eran rechazadas en todas las regiones.',
        },
        {
          en: 'Normally, every incident is handled according to a documented playbook so nobody wastes time guessing who should act first.',
          es: 'Normalmente, cada incidente se maneja según un manual documentado para que nadie pierda tiempo adivinando quién debe actuar primero.',
        },
        {
          en: 'In our company, customer-facing status pages are updated every fifteen minutes while an outage is actively investigated.',
          es: 'En nuestra empresa, las páginas de estado visibles para clientes se actualizan cada quince minutos mientras se investiga activamente una caída.',
        },
        {
          en: 'During yesterday’s triage call, the root cause was traced to an expired signing key that was accidentally loaded into production.',
          es: 'Durante la llamada de triaje de ayer, la causa raíz se rastreó hasta una clave de firma expirada que se cargó accidentalmente en producción.',
        },
        {
          en: 'Once the faulty config was identified, the previous stable snapshot was restored in less than four minutes.',
          es: 'Una vez identificada la configuración defectuosa, la instantánea estable anterior fue restaurada en menos de cuatro minutos.',
        },
        {
          en: 'By 2:31 PM, normal traffic levels were restored and no user accounts or payment records were compromised.',
          es: 'Para las 2:31 p. m., el volumen de tráfico había vuelto a la normalidad y no se vio comprometida ninguna cuenta de usuario ni ningún registro de pago.',
        },
        {
          en: 'This morning, a blameless postmortem report was published so the whole engineering team could review the timeline openly.',
          es: 'Esta mañana, se publicó un informe postmortem sin culpas para que todo el equipo de ingeniería pudiera revisar la línea de tiempo abiertamente.',
        },
        {
          en: 'From now on, all signing keys are verified automatically by our deployment pipeline before any build reaches production.',
          es: 'De ahora en adelante, todas las claves de firma son verificadas automáticamente por nuestro pipeline de despliegue antes de que cualquier compilación llegue a producción.',
        },
        {
          en: 'In addition, expiration reminders are scheduled thirty days in advance so every certificate is rotated calmly during business hours.',
          es: 'Además, los recordatorios de vencimiento se programan con treinta días de anticipación para que cada certificado se rote con calma durante el horario laboral.',
        },
        {
          en: 'Clear, objective incident reports build trust because they focus on what happened to the system rather than blaming individuals.',
          es: 'Los informes de incidentes claros y objetivos generan confianza porque se centran en lo que ocurrió en el sistema en lugar de culpar a personas.',
        },
      ],
      glossary: [
        {
          term: 'on-call',
          translation: 'de guardia (soporte ante incidentes)',
          pronunciation: 'on-KÓL',
          usage: 'Ingeniero o canal responsable de responder de inmediato cuando salta una alerta crítica.',
        },
        {
          term: 'playbook',
          translation: 'manual operativo / guía de respuesta',
          pronunciation: 'PLÉI-buk',
          usage: 'Documento paso a paso que explica cómo actuar durante emergencias técnicas.',
        },
        {
          term: 'root cause',
          translation: 'causa raíz / origen real del fallo',
          pronunciation: 'rút kóz',
          usage: 'El problema fundamental que originó el incidente, más allá de los síntomas superficiales.',
        },
        {
          term: 'snapshot',
          translation: 'instantánea / copia de estado en un punto',
          pronunciation: 'SNÁP-shot',
          usage: 'Copia exacta de una configuración, servidor o base de datos en un momento estable para poder restaurarla.',
        },
        {
          term: 'compromised',
          translation: 'comprometido / expuesto en seguridad',
          pronunciation: 'KÓM-pro-maizd',
          usage: 'Indica si datos sensibles o cuentas fueron vulnerados durante un fallo o ataque.',
        },
        {
          term: 'blameless postmortem',
          translation: 'análisis postmortem sin buscar culpables',
          pronunciation: 'BLÉIM-les pous-MÓR-tem',
          usage: 'Práctica de ingeniería que analiza fallos para mejorar procesos y sistemas en vez de señalar personas.',
        },
      ],
    },
    shadowing: [
      {
        en: 'A critical incident was triggered in our authentication service shortly after an update.',
        es: 'Se activó un incidente crítico en nuestro servicio de autenticación poco después de una actualización.',
        pronunciationTip: 'Pronuncia "triggered" como "TRÍ-gerd" (dos sílabas) y acentúa "o-then-ti-KÉI-shon".',
      },
      {
        en: 'Normally, every incident is handled according to a documented playbook.',
        es: 'Normalmente, cada incidente se maneja según un manual documentado.',
        pronunciationTip: 'Enlaza "is handled" suavemente (iz HÁN-deld) y marca las cuatro sílabas en "DÓ-kiu-men-tid".',
      },
      {
        en: 'The root cause was traced to an expired signing key loaded into production.',
        es: 'La causa raíz se rastreó hasta una clave de firma expirada cargada en producción.',
        pronunciationTip: 'Pronuncia "traced" con /t/ final (tréist) y "signing" con la "g" muda (SÁI-ning).',
      },
      {
        en: 'The previous stable snapshot was restored in less than four minutes.',
        es: 'La instantánea estable anterior fue restaurada en menos de cuatro minutos.',
        pronunciationTip: 'Cuida no añadir "e" antes de "stable" ni "snapshot" (STÉI-bol SNÁP-shot) y cierra "restored" en /d/.',
      },
      {
        en: 'From now on, all signing keys are verified automatically by our deployment pipeline.',
        es: 'De ahora en adelante, todas las claves de firma son verificadas automáticamente por nuestro pipeline de despliegue.',
        pronunciationTip: 'Pronuncia "verified" como "VÉ-ri-faid" y mantén un ritmo constante en "o-to-MÁ-ti-kli".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What symptom caused the team to receive automated alerts within three minutes of the incident?',
        questionEs: '¿Qué síntoma hizo que el equipo recibiera alertas automáticas en los tres minutos posteriores al incidente?',
        hintEs: 'Mira la segunda oración sobre las solicitudes de inicio de sesión.',
        sampleAnswer: 'Login requests were rejected across all regions.',
        sampleAnswerEs: 'Las solicitudes de inicio de sesión eran rechazadas en todas las regiones.',
      },
      {
        id: 'q2',
        question: 'What was identified as the root cause of the incident?',
        questionEs: '¿Qué se identificó como la causa raíz del incidente?',
        hintEs: 'Revisa la quinta oración sobre la clave de firma.',
        sampleAnswer: 'The root cause was traced to an expired signing key that was accidentally loaded into production.',
        sampleAnswerEs: 'La causa raíz se rastreó hasta una clave de firma expirada que se cargó accidentalmente en producción.',
      },
      {
        id: 'q3',
        question: 'How was the outage resolved, and were any user accounts compromised?',
        questionEs: '¿Cómo se resolvió la caída y resultó comprometida alguna cuenta de usuario?',
        hintEs: 'Busca en la sexta y séptima oración cómo se restauró el servicio y el impacto en usuarios.',
        sampleAnswer: 'The previous stable snapshot was restored in less than four minutes, and no user accounts or payment records were compromised.',
        sampleAnswerEs: 'La instantánea estable anterior fue restaurada en menos de cuatro minutos y no se vio comprometida ninguna cuenta de usuario ni ningún registro de pago.',
      },
      {
        id: 'q4',
        question: 'What permanent safeguard is now applied to all signing keys?',
        questionEs: '¿Qué medida de seguridad permanente se aplica ahora a todas las claves de firma?',
        hintEs: 'Lee la penúltima oración sobre el pipeline de despliegue.',
        sampleAnswer: 'All signing keys are verified automatically by the deployment pipeline before any build reaches production.',
        sampleAnswerEs: 'Todas las claves de firma son verificadas automáticamente por el pipeline de despliegue antes de que cualquier compilación llegue a producción.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'In my projects, database backups are ___ automatically every ___.',
        instructionEs: 'Usa voz pasiva en presente (is/are + participio) para describir un proceso técnico estándar.',
        example: 'In my projects, database backups are created automatically every night at midnight.',
        exampleEs: 'En mis proyectos, las copias de seguridad de la base de datos se crean automáticamente cada noche a la medianoche.',
      },
      {
        id: 'p2',
        template: 'Last month, a bug in ___ was caused by ___ and was fixed by ___.',
        instructionEs: 'Usa voz pasiva en pasado (was/were + participio) para reportar un error sin culpar a personas.',
        example: 'Last month, a bug in our checkout API was caused by a missing null check and was fixed by adding strict schema validation.',
        exampleEs: 'El mes pasado, un error en nuestra API de pagos fue causado por una falta de verificación de nulos y se corrigió añadiendo validación estricta de esquemas.',
      },
      {
        id: 'p3',
        template: 'Before code is merged into main, every pull request is ___ by ___.',
        instructionEs: 'Explica tu flujo de calidad usando voz pasiva en presente.',
        example: 'Before code is merged into main, every pull request is reviewed by at least one teammate and tested by CI.',
        exampleEs: 'Antes de fusionar código en main, cada pull request es revisado por al menos un compañero y probado por CI.',
      },
    ],
    speaking: {
      title: 'Delivering a Calm Post-Incident Summary',
      promptEs:
        "Habla durante 210 segundos para presentar a tu equipo de ingeniería un resumen claro de un incidente sin culpar a nadie. Usa la voz pasiva en pasado simple (was triggered, was traced, was fixed) para narrar la cronología y la voz pasiva en presente simple (is handled, are verified) para describir las medidas de protección vigentes.",
      promptEn:
        'Speak for 210 seconds presenting a clear, blameless incident summary to your engineering team. Use the Past Simple Passive (was triggered, was traced, was fixed) to narrate the timeline and the Present Simple Passive (is handled, are verified) to describe ongoing safeguards.',
      durationSeconds: 210,
      guidingPoints: [
        'When the incident was detected and how users were affected',
        'What root cause was identified during investigation',
        'How the system was restored and confirmed safe',
        'What permanent automated checks are now enforced in the pipeline',
      ],
      guidingPointsEs: [
        'Cuándo se detectó el incidente y cómo se vieron afectados los usuarios',
        'Qué causa raíz se identificó durante la investigación',
        'Cómo se restauró el sistema y se confirmó que estaba seguro',
        'Qué verificaciones automatizadas permanentes se aplican ahora en el pipeline',
      ],
    },
    grammar: {
      title: 'Voz pasiva en presente y pasado (is handled / was fixed)',
      explanationEs:
        'En reportes técnicos e informes de incidentes podemos usar la voz pasiva porque el foco está en el sistema, el proceso o el resultado —y no en señalar culpables ("blameless culture"). Se forma con "be" + participio pasado: en presente usamos "am/is/are + participio" para procesos habituales ("Keys are verified automatically"); en pasado usamos "was/were + participio" para hechos ocurridos ("The snapshot was restored"). Si hace falta indicar el agente, se añade "by...".',
      examples: [
        {
          en: 'Every critical alert is handled according to our playbook.',
          es: 'Cada alerta crítica se maneja según nuestro manual operativo.',
        },
        {
          en: 'The expired signing key was replaced within four minutes.',
          es: 'La clave de firma expirada fue reemplazada en menos de cuatro minutos.',
        },
        {
          en: 'No customer records were compromised during the outage.',
          es: 'Ningún registro de cliente fue comprometido durante la caída.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la forma pasiva correcta en pasado para este reporte de incidente: "All affected microservices ___ restarted after the config rollback."',
        promptEs: 'Elige la forma pasiva correcta en pasado para este reporte de incidente: "Todos los microservicios afectados ___ reiniciados después de la reversión de configuración."',
        options: ['were', 'was', 'are', 'did'],
        answer: 'were',
        feedbackEs:
          '"All affected microservices" es plural y el evento ocurrió en el pasado ("after the config rollback"), por eso usamos "were" + participio pasado: "were restarted".',
      },
    },
  },
  {
    dayId: 71,
    date: '2027-03-12',
    month: 3,
    week: 11,
    level: 'A2+',
    category: 'everyday',
    title: 'How Technology Shapes Daily Life',
    topicEs: 'Conectar descripciones con cláusulas relativas',
    reading: {
      sentences: [
        {
          en: 'From the moment our alarm rings, we interact with dozens of quiet digital tools that shape how we move, learn, and communicate.',
          es: 'Desde el momento en que suena nuestra alarma, interactuamos con docenas de herramientas digitales silenciosas que moldean cómo nos movemos, aprendemos y comunicamos.',
        },
        {
          en: 'My grandmother, who used to visit the bank in person every Friday, now pays her utility bills safely from her tablet.',
          es: 'Mi abuela, quien solía visitar el banco en persona todos los viernes, ahora paga sus facturas de servicios de forma segura desde su tableta.',
        },
        {
          en: 'Likewise, transit apps that display real-time bus locations save commuters from waiting blindly in the rain.',
          es: 'Del mismo modo, las aplicaciones de transporte que muestran la ubicación de los autobuses en tiempo real evitan que los pasajeros esperen a ciegas bajo la lluvia.',
        },
        {
          en: 'As a student who studies late at night, I rely on digital libraries which provide instant access to research papers from around the world.',
          es: 'Como estudiante que estudia hasta tarde por la noche, dependo de bibliotecas digitales que ofrecen acceso instantáneo a artículos de investigación de todo el mundo.',
        },
        {
          en: 'However, the same smartphones that connect us to distant friends can also steal our attention during dinner conversations.',
          es: 'Sin embargo, los mismos teléfonos inteligentes que nos conectan con amigos lejanos también pueden robarnos la atención durante las conversaciones en la cena.',
        },
        {
          en: 'Notifications which interrupt our focus every five minutes leave us feeling strangely busy even when we finish very little.',
          es: 'Las notificaciones que interrumpen nuestra concentración cada cinco minutos nos dejan sintiéndonos extrañamente ocupados incluso cuando terminamos muy poco.',
        },
        {
          en: 'For that reason, I admire people who design humane software that respects a user’s time instead of chasing endless clicks.',
          es: 'Por esa razón, admiro a las personas que diseñan software humano que respeta el tiempo del usuario en lugar de perseguir clics interminables.',
        },
        {
          en: 'Recently, I uninstalled two social apps that constantly pulled me into mindless scrolling before bed.',
          es: 'Recientemente, desinstalé dos aplicaciones sociales que constantemente me arrastraban a deslizar sin pensar antes de dormir.',
        },
        {
          en: 'The small habit change, which took less than thirty seconds, has already improved both my mood and my morning focus.',
          es: 'Ese pequeño cambio de hábito, que tomó menos de treinta segundos, ya ha mejorado tanto mi estado de ánimo como mi concentración matutina.',
        },
        {
          en: 'Technology works best when it stays a helpful tool that serves human goals rather than a master that controls our schedule.',
          es: 'La tecnología funciona mejor cuando sigue siendo una herramienta útil que sirve a objetivos humanos en lugar de un amo que controla nuestro horario.',
        },
      ],
      glossary: [
        {
          term: 'utility bills',
          translation: 'facturas de servicios básicos (agua, luz, gas)',
          pronunciation: 'iu-TÍ-li-ti bils',
          usage: 'Pagos mensuales de servicios del hogar; expresión muy común en inglés cotidiano.',
        },
        {
          term: 'commuters',
          translation: 'personas que se desplazan a diario al trabajo o estudio',
          pronunciation: 'ko-MIÚ-ters',
          usage: 'Quienes viajan diariamente en transporte público o auto entre casa y su destino laboral/académico.',
        },
        {
          term: 'blindly',
          translation: 'a ciegas / sin información',
          pronunciation: 'BLÁIND-li',
          usage: 'Actuar o esperar sin saber qué está pasando realmente.',
        },
        {
          term: 'humane',
          translation: 'humano / respetuoso con el bienestar de las personas',
          pronunciation: 'hiu-MÉIN',
          usage: 'En diseño ("humane software"), indica productos éticos que no explotan la adicción ni la atención.',
        },
        {
          term: 'mindless',
          translation: 'mecánico / sin pensar',
          pronunciation: 'MÁIND-les',
          usage: 'Frecuente en "mindless scrolling": realizar una acción en piloto automático sin atención consciente.',
        },
        {
          term: 'mood',
          translation: 'estado de ánimo / humor',
          pronunciation: 'múd',
          usage: 'Cómo te sientes emocionalmente durante el día ("good mood", "improve my mood").',
        },
      ],
    },
    shadowing: [
      {
        en: 'We interact with dozens of quiet digital tools that shape how we move and communicate.',
        es: 'Interactuamos con docenas de herramientas digitales silenciosas que moldean cómo nos movemos y comunicamos.',
        pronunciationTip: 'Pronuncia "dozens" con /z/ suave (DÁ-zens) y enlaza "tools that shape" con fluidez.',
      },
      {
        en: 'Transit apps that display real-time locations save commuters from waiting blindly in the rain.',
        es: 'Las aplicaciones de transporte que muestran ubicaciones en tiempo real evitan que los pasajeros esperen a ciegas bajo la lluvia.',
        pronunciationTip: 'Acentúa "TRÁN-zit", "RÍ-el-taim" y "ko-MIÚ-ters", manteniendo la entonación fluida sin pausas cortadas.',
      },
      {
        en: 'I admire people who design humane software that respects a user’s time.',
        es: 'Admiro a las personas que diseñan software humano que respeta el tiempo del usuario.',
        pronunciationTip: 'Diferencia "human" (HIÚ-man) de "humane" (hiu-MÉIN, con acento en la segunda sílaba).',
      },
      {
        en: 'I uninstalled two social apps that constantly pulled me into mindless scrolling.',
        es: 'Desinstalé dos aplicaciones sociales que constantemente me arrastraban a deslizar sin pensar.',
        pronunciationTip: 'Pronuncia "uninstalled" con /d/ final (an-in-STÓLD) y "pulled" en una sola sílaba (puld).',
      },
      {
        en: 'Technology works best when it stays a helpful tool that serves human goals.',
        es: 'La tecnología funciona mejor cuando sigue siendo una herramienta útil que sirve a objetivos humanos.',
        pronunciationTip: 'Cuida la terminación /z/ en "stays" y "serves" y redondea la vocal de "goals" (góulz).',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'How has technology made life easier for the speaker’s grandmother?',
        questionEs: '¿Cómo le ha facilitado la vida la tecnología a la abuela del hablante?',
        hintEs: 'Mira la segunda oración sobre el banco y las facturas.',
        sampleAnswer: 'She now pays her utility bills safely from her tablet instead of visiting the bank in person every Friday.',
        sampleAnswerEs: 'Ahora paga sus facturas de servicios básicos de forma segura desde su tableta en lugar de visitar el banco en persona todos los viernes.',
      },
      {
        id: 'q2',
        question: 'What negative effect do frequent notifications have according to the text?',
        questionEs: '¿Qué efecto negativo tienen las notificaciones frecuentes según el texto?',
        hintEs: 'Revisa la sexta oración sobre sentirse ocupado.',
        sampleAnswer: 'Notifications that interrupt our focus every five minutes leave us feeling strangely busy even when we finish very little.',
        sampleAnswerEs: 'Las notificaciones que interrumpen nuestra concentración cada cinco minutos nos dejan sintiéndonos extrañamente ocupados incluso cuando terminamos muy poco.',
      },
      {
        id: 'q3',
        question: 'What kind of software designers does the speaker admire?',
        questionEs: '¿Qué tipo de diseñadores de software admira el hablante?',
        hintEs: 'Busca en la séptima oración qué respeta el software humano.',
        sampleAnswer: 'The speaker admires people who design humane software that respects a user’s time instead of chasing endless clicks.',
        sampleAnswerEs: 'El hablante admira a las personas que diseñan software humano que respeta el tiempo del usuario en lugar de perseguir clics interminables.',
      },
      {
        id: 'q4',
        question: 'What positive results came from uninstalling two social apps?',
        questionEs: '¿Qué resultados positivos obtuvo al desinstalar dos aplicaciones sociales?',
        hintEs: 'Fíjate en la penúltima oración sobre el ánimo y la concentración.',
        sampleAnswer: 'That small change has already improved both the speaker’s mood and their morning focus.',
        sampleAnswerEs: 'Ese pequeño cambio ya ha mejorado tanto el estado de ánimo del hablante como su concentración matutina.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'One everyday app that genuinely saves me time is ___, which helps me ___.',
        instructionEs: 'Usa cláusulas relativas ("that" y "which") para describir una herramienta digital útil en tu rutina.',
        example: 'One everyday app that genuinely saves me time is my password manager, which helps me log in securely across devices.',
        exampleEs: 'Una aplicación cotidiana que realmente me ahorra tiempo es mi gestor de contraseñas, que me ayuda a iniciar sesión de forma segura en distintos dispositivos.',
      },
      {
        id: 'p2',
        template: 'I really respect engineers who ___ instead of ___.',
        instructionEs: 'Usa "who" para describir cualidades de personas o profesionales que admiras.',
        example: 'I really respect engineers who write clear documentation instead of keeping critical knowledge in their heads.',
        exampleEs: 'Realmente respeto a los ingenieros que escriben documentación clara en lugar de guardar conocimiento crítico en su cabeza.',
      },
      {
        id: 'p3',
        template: 'A digital distraction that used to steal my focus was ___, so I ___.',
        instructionEs: 'Combina una cláusula relativa con "that" para hablar de una distracción tecnológica que ya controlas.',
        example: 'A digital distraction that used to steal my focus was desktop chat pop-ups, so I muted non-urgent channels during study blocks.',
        exampleEs: 'Una distracción digital que solía robarme la concentración eran las ventanas emergentes del chat de escritorio, así que silencié los canales no urgentes durante mis bloques de estudio.',
      },
    ],
    speaking: {
      title: 'Digital Tools That Help Us vs Tools That Distract Us',
      promptEs:
        "Habla durante 210 segundos sobre cómo influye la tecnología en tu vida diaria, contrastando las herramientas digitales útiles con las que te distraen. Enlaza tus descripciones con naturalidad mediante oraciones de relativo con \"who\", \"which\" y \"that\".",
      promptEn:
        'Speak for 210 seconds about how technology shapes your daily life, contrasting helpful digital tools with distracting ones. Connect your descriptions naturally using relative clauses with "who", "which", and "that".',
      durationSeconds: 210,
      guidingPoints: [
        'Two everyday apps or devices that genuinely improve your life or family routine',
        'A type of digital distraction which steals focus from students or developers',
        'The kind of software engineers who inspire you with humane design',
        'One boundary you set to keep technology serving your goals',
      ],
      guidingPointsEs: [
        'Dos aplicaciones o dispositivos cotidianos que mejoren realmente tu vida o la rutina familiar',
        'Un tipo de distracción digital que roba la concentración a estudiantes o desarrolladores',
        'El tipo de ingenieros de software que te inspiran con un diseño humano',
        'Un límite que estableces para que la tecnología siga sirviendo a tus metas',
      ],
    },
    grammar: {
      title: 'Relative Clauses (who, which, that)',
      explanationEs:
        'Las cláusulas relativas unen dos ideas cortas en una oración más fluida sin repetir el sustantivo. Usamos "who" para personas ("people who design humane software"), "which" para cosas o ideas ("libraries which provide instant access"), y "that" para personas o cosas en cláusulas esenciales (sin comas). Cuando añadimos información extra entre comas (non-defining), usamos "who" o "which", pero NUNCA "that" ("My grandmother, who used to visit the bank, ...").',
      examples: [
        {
          en: 'I admire engineers who build accessible tools for everyone.',
          es: 'Admiro a los ingenieros que construyen herramientas accesibles para todos.',
        },
        {
          en: 'Transit apps that show real-time locations save commuters time.',
          es: 'Las apps de transporte que muestran ubicaciones en tiempo real ahorran tiempo a los pasajeros.',
        },
        {
          en: 'That small habit change, which took thirty seconds, improved my focus.',
          es: 'Ese pequeño cambio de hábito, que tomó treinta segundos, mejoró mi concentración.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa con el pronombre relativo correcto ("who" o "which"): "Our campus mentor, ___ has worked in cybersecurity for ten years, gave a brilliant talk today."',
        promptEs: 'Completa con el pronombre relativo correcto ("who" o "which"): "Nuestro mentor del campus, ___ ha trabajado en ciberseguridad durante diez años, dio una charla brillante hoy."',
        answer: 'who',
        acceptedAnswers: ['who'],
        feedbackEs:
          'Nos referimos a una persona ("Our campus mentor") en una cláusula entre comas, por lo que debemos usar "who" (no "which" ni "that").',
      },
    },
  },
  {
    dayId: 72,
    date: '2027-03-13',
    month: 3,
    week: 11,
    level: 'A2+',
    category: 'everyday',
    title: 'A Debate About AI in Education',
    topicEs: 'Dar tu opinión estructurada sobre un tema actual',
    reading: {
      sentences: [
        {
          en: 'Last night, our university hosted a lively panel debate about whether generative AI tools help or harm modern education.',
          es: 'Anoche, nuestra universidad organizó un animado panel de debate sobre si las herramientas de IA generativa ayudan o perjudican la educación moderna.',
        },
        {
          en: 'Several professors worried that students might outsource their critical thinking if chatbots write essays and code assignments effortlessly.',
          es: 'Varios profesores temían que los estudiantes pudieran subcontratar su pensamiento crítico si los chatbots escriben ensayos y tareas de programación sin esfuerzo.',
        },
        {
          en: 'In my opinion, that concern is completely valid whenever learners copy answers blindly without understanding a single line.',
          es: 'En mi opinión, esa preocupación es completamente válida cada vez que los estudiantes copian respuestas a ciegas sin entender una sola línea.',
        },
        {
          en: 'However, I strongly believe that banning AI altogether in classrooms is unrealistic and misses an extraordinary opportunity.',
          es: 'Sin embargo, creo firmemente que prohibir la IA por completo en las aulas es poco realista y desperdicia una oportunidad extraordinaria.',
        },
        {
          en: 'From my perspective, AI works best when it acts as a patient tutor rather than a way to take shortcuts.',
          es: 'Desde mi perspectiva, la IA funciona mejor cuando actúa como un tutor paciente en lugar de una forma de tomar atajos.',
        },
        {
          en: 'For example, when I get stuck on a tricky algorithm at midnight, an AI assistant can explain the concept step by step using fresh analogies.',
          es: 'Por ejemplo, cuando me quedo atascado en un algoritmo complicado a medianoche, un asistente de IA puede explicar el concepto paso a paso usando analogías frescas.',
        },
        {
          en: 'I also think that universities need to redesign assessments around oral explanations, live debugging, and collaborative problem-solving.',
          es: 'También pienso que las universidades necesitan rediseñar las evaluaciones en torno a explicaciones orales, depuración en vivo y resolución colaborativa de problemas.',
        },
        {
          en: 'As far as I am concerned, if a student can defend their solution aloud and adapt it under pressure, they truly own the knowledge.',
          es: 'Por lo que a mí respecta, si un estudiante puede defender su solución en voz alta y adaptarla bajo presión, realmente domina el conocimiento.',
        },
        {
          en: 'Personally, I feel optimistic because calculators did not destroy mathematics; they simply raised the level of questions students could explore.',
          es: 'Personalmente, me siento optimista porque las calculadoras no destruyeron las matemáticas; simplemente elevaron el nivel de preguntas que los estudiantes podían explorar.',
        },
        {
          en: 'Ultimately, the impact of AI in education depends less on the software itself and more on the curiosity and honesty of the learner.',
          es: 'En última instancia, el impacto de la IA en la educación depende menos del software en sí y más de la curiosidad y honestidad de quien aprende.',
        },
      ],
      glossary: [
        {
          term: 'outsource',
          translation: 'delegar / subcontratar externamente',
          pronunciation: 'ÁUT-sors',
          usage: 'En este contexto figurado ("outsource critical thinking"), significa dejar que una herramienta piense por ti.',
        },
        {
          term: 'banning',
          translation: 'prohibir / vetar',
          pronunciation: 'BÁ-ning',
          usage: 'Impedir oficialmente el uso de algo ("banning phones", "banning AI tools").',
        },
        {
          term: 'shortcut',
          translation: 'atajo',
          pronunciation: 'SHÓRT-kat',
          usage: 'Camino rápido que a veces evita el esfuerzo necesario para aprender de verdad.',
        },
        {
          term: 'assessments',
          translation: 'evaluaciones / exámenes',
          pronunciation: 'a-SÉS-ments',
          usage: 'Término académico formal para pruebas, rúbricas y métodos con los que se mide el aprendizaje.',
        },
        {
          term: 'own the knowledge',
          translation: 'dominar verdaderamente el conocimiento',
          pronunciation: 'óun de NÓ-liy',
          usage: 'Hacer tuyo un tema hasta el punto de poder explicarlo y aplicarlo sin depender de copiar.',
        },
        {
          term: 'ultimately',
          translation: 'en última instancia / al final de cuentas',
          pronunciation: 'ÁL-ti-met-li',
          usage: 'Conector elegante para introducir tu conclusión principal en un debate o ensayo.',
        },
      ],
    },
    shadowing: [
      {
        en: 'In my opinion, that concern is completely valid whenever learners copy answers blindly.',
        es: 'En mi opinión, esa preocupación es completamente válida cada vez que los estudiantes copian respuestas a ciegas.',
        pronunciationTip: 'Acentúa "o-PÍ-nion" y "VÁ-lid", y pronuncia "concern" como "kon-SÉRN".',
      },
      {
        en: 'I strongly believe that banning AI altogether in classrooms is unrealistic.',
        es: 'Creo firmemente que prohibir la IA por completo en las aulas es poco realista.',
        pronunciationTip: 'Marca el énfasis en "STRÓNG-li bi-LÍV" y pronuncia "unrealistic" como "an-ri-a-LÍS-tik".',
      },
      {
        en: 'From my perspective, AI works best when it acts as a patient tutor rather than a way to take shortcuts.',
        es: 'Desde mi perspectiva, la IA funciona mejor cuando actúa como un tutor paciente en lugar de una forma de tomar atajos.',
        pronunciationTip: 'Pronuncia "perspective" como "per-SPÉK-tiv" y "patient" como "PÉI-shent".',
      },
      {
        en: 'As far as I am concerned, defending your solution aloud proves you truly own the knowledge.',
        es: 'Por lo que a mí respecta, defender tu solución en voz alta demuestra que realmente dominas el conocimiento.',
        pronunciationTip: 'Practica la frase completa "As far as I\'m concerned" como un solo bloque fluido (az-far-az-áim-kon-SÉRND).',
      },
      {
        en: 'Ultimately, the impact of AI depends more on the curiosity and honesty of the learner.',
        es: 'En última instancia, el impacto de la IA depende más de la curiosidad y honestidad de quien aprende.',
        pronunciationTip: 'En "curiosity" acentúa la tercera sílaba (kiu-ri-Ó-si-ti) y recuerda que la "h" de "honesty" es muda.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What main concern did several professors express during the panel debate?',
        questionEs: '¿Qué preocupación principal expresaron varios profesores durante el panel de debate?',
        hintEs: 'Mira la segunda oración sobre el pensamiento crítico.',
        sampleAnswer: 'They worried that students might outsource their critical thinking if chatbots write essays and code assignments effortlessly.',
        sampleAnswerEs: 'Temían que los estudiantes pudieran delegar su pensamiento crítico si los chatbots escriben ensayos y tareas de programación sin esfuerzo.',
      },
      {
        id: 'q2',
        question: 'What role does the speaker think AI should play for students?',
        questionEs: '¿Qué papel piensa el hablante que debería cumplir la IA para los estudiantes?',
        hintEs: 'Revisa la quinta oración con "From my perspective".',
        sampleAnswer: 'AI works best when it acts as a patient tutor rather than a way to take shortcuts.',
        sampleAnswerEs: 'La IA funciona mejor cuando actúa como un tutor paciente en lugar de una forma de tomar atajos.',
      },
      {
        id: 'q3',
        question: 'How does the speaker suggest universities should redesign assessments?',
        questionEs: '¿Cómo sugiere el hablante que las universidades rediseñen las evaluaciones?',
        hintEs: 'Busca en la séptima oración los tres formatos propuestos.',
        sampleAnswer: 'Around oral explanations, live debugging, and collaborative problem-solving.',
        sampleAnswerEs: 'En torno a explicaciones orales, depuración en vivo y resolución colaborativa de problemas.',
      },
      {
        id: 'q4',
        question: 'Why does the speaker mention calculators near the end of the reading?',
        questionEs: '¿Por qué menciona el hablante las calculadoras cerca del final de la lectura?',
        hintEs: 'Lee la penúltima oración sobre las matemáticas.',
        sampleAnswer: 'To show why they feel optimistic: calculators did not destroy mathematics, they simply raised the level of questions students could explore.',
        sampleAnswerEs: 'Para mostrar por qué se siente optimista: las calculadoras no destruyeron las matemáticas, simplemente elevaron el nivel de preguntas que los estudiantes podían explorar.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'In my opinion, using AI tools for coding is helpful when ___, but harmful when ___.',
        instructionEs: 'Expresa una opinión equilibrada sobre la IA en programación usando "In my opinion".',
        example: 'In my opinion, using AI tools for coding is helpful when exploring unfamiliar error messages, but harmful when skipping fundamentals.',
        exampleEs: 'En mi opinión, usar herramientas de IA para programar es útil al explorar mensajes de error desconocidos, pero perjudicial cuando se omiten los fundamentos.',
      },
      {
        id: 'p2',
        template: 'From my perspective, university courses should focus more on ___ because ___.',
        instructionEs: 'Usa "From my perspective" para proponer una mejora en la educación tecnológica.',
        example: 'From my perspective, university courses should focus more on code reviews and architecture discussions because real teams value reasoning.',
        exampleEs: 'Desde mi perspectiva, los cursos universitarios deberían enfocarse más en revisiones de código y discusiones de arquitectura porque los equipos reales valoran el razonamiento.',
      },
      {
        id: 'p3',
        template: 'I strongly believe that ___ will matter even more in the next five years.',
        instructionEs: 'Usa "I strongly believe that..." para defender una habilidad humana clave ante el avance de la IA.',
        example: 'I strongly believe that clear English communication and systems thinking will matter even more in the next five years.',
        exampleEs: 'Creo firmemente que la comunicación clara en inglés y el pensamiento sistémico importarán aún más en los próximos cinco años.',
      },
    ],
    speaking: {
      title: 'My Take on AI in Education and Software Learning',
      promptEs:
        "Habla durante 210 segundos para presentar una opinión estructurada sobre la IA en la educación y el aprendizaje de la programación. Varía las expresiones con las que introduces tu opinión (\"In my opinion\", \"I strongly believe\", \"From my perspective\", \"As far as I am concerned\") y respalda tu postura con ejemplos concretos.",
      promptEn:
        'Speak for 210 seconds presenting a structured opinion on AI in education and learning to code. Vary your opinion starters ("In my opinion", "I strongly believe", "From my perspective", "As far as I am concerned") and support your position with concrete examples.',
      durationSeconds: 210,
      guidingPoints: [
        'One valid risk when students misuse AI tools (In my opinion...)',
        'Why banning AI completely is not the right solution (I strongly believe...)',
        'A concrete example of using AI as a tutor (From my perspective...)',
        'How exams or learning habits should evolve (As far as I am concerned...)',
      ],
      guidingPointsEs: [
        'Un riesgo válido cuando los estudiantes usan mal las herramientas de IA (In my opinion...)',
        'Por qué prohibir la IA por completo no es la solución correcta (I strongly believe...)',
        'Un ejemplo concreto de usar la IA como tutor (From my perspective...)',
        'Cómo deberían evolucionar los exámenes o hábitos de aprendizaje (As far as I am concerned...)',
      ],
    },
    grammar: {
      title: 'Expresar opiniones (In my opinion, I believe, From my perspective)',
      explanationEs:
        'Para sonar natural en nivel B1, evita repetir siempre "I think". Alterna expresiones introductorias: "In my opinion," / "From my perspective," / "As far as I am concerned," (al inicio de la oración, puedes separarlas con una coma; evita redundancias como "In my opinion, I think..."), junto con verbos de opinión como "I believe (that)...", "I strongly believe (that)...", "I feel (that)...". Recuerda también que en inglés se dice "I agree with you" (NO "I am agree").',
      examples: [
        {
          en: 'In my opinion, oral code defenses are the fairest way to assess understanding.',
          es: 'En mi opinión, las defensas orales de código son la forma más justa de evaluar comprensión.',
        },
        {
          en: 'From my perspective, AI works best as a tutor rather than a shortcut.',
          es: 'Desde mi perspectiva, la IA funciona mejor como tutor que como atajo.',
        },
        {
          en: 'I strongly believe that curiosity matters more than memorizing syntax.',
          es: 'Creo firmemente que la curiosidad importa más que memorizar sintaxis.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la frase más natural y libre de redundancias o errores:',
        promptEs: 'Elige la frase más natural y libre de redundancias o errores:',
        options: [
          'From my perspective, live debugging teaches more than memorizing definitions.',
          'In my opinion, I think that live debugging teaches more.',
          'I am agree that live debugging teaches more.',
          'According to me, live debugging teaches more.',
        ],
        answer: 'From my perspective, live debugging teaches more than memorizing definitions.',
        feedbackEs:
          '"From my perspective," es natural y preciso. Evita redundancias ("In my opinion, I think"), errores de verbo ("I am agree") y traducciones literales ("According to me").',
      },
    },
  },
  {
    dayId: 73,
    date: '2027-03-14',
    month: 3,
    week: 11,
    level: 'A2+',
    category: 'software',
    title: 'Defending a Technical Architecture Choice',
    topicEs: 'Defender una decisión técnica con matices',
    reading: {
      sentences: [
        {
          en: 'Yesterday afternoon, our capstone team debated whether to build our project as a modular monolith or split it into six microservices.',
          es: 'Ayer por la tarde, nuestro equipo de proyecto final debatió si construir el proyecto como un monolito modular o dividirlo en seis microservicios.',
        },
        {
          en: 'Although microservices look impressive on architecture diagrams, they introduce heavy operational overhead for a four-person student team.',
          es: 'Aunque los microservicios se ven impresionantes en diagramas de arquitectura, introducen una fuerte carga operativa para un equipo estudiantil de cuatro personas.',
        },
        {
          en: 'With separate services, you immediately face network latency, distributed tracing, and complex deployment pipelines.',
          es: 'Con servicios separados, enfrentas de inmediato latencia de red, trazabilidad distribuida y pipelines de despliegue complejos.',
        },
        {
          en: 'Even though two teammates initially wanted to experiment with Kubernetes clusters, I proposed starting with a well-structured modular monolith.',
          es: 'Aunque dos compañeros inicialmente querían experimentar con clústeres de Kubernetes, propuse empezar con un monolito modular bien estructurado.',
        },
        {
          en: 'In a modular monolith, each domain keeps strict internal boundaries and clean interfaces; however, the whole app deploys as a single reliable unit.',
          es: 'En un monolito modular, cada dominio mantiene límites internos estrictos e interfaces limpias; sin embargo, toda la aplicación se despliega como una sola unidad confiable.',
        },
        {
          en: 'One teammate argued that a single codebase might become messy over time if developers cross module boundaries carelessly.',
          es: 'Un compañero argumentó que una sola base de código podría volverse desordenada con el tiempo si los desarrolladores cruzan límites de módulos sin cuidado.',
        },
        {
          en: 'That risk is real; however, we can enforce module rules automatically using lint checks and clear folder conventions.',
          es: 'Ese riesgo es real; sin embargo, podemos hacer cumplir las reglas de módulos automáticamente usando verificaciones de linter y convenciones claras de carpetas.',
        },
        {
          en: 'Even though our current design runs in one repository, we can extract a standalone service later if one module faces extreme traffic.',
          es: 'Aunque nuestro diseño actual corre en un solo repositorio, podemos extraer un servicio independiente más adelante si un módulo enfrenta tráfico extremo.',
        },
        {
          en: 'Although choosing simplicity rarely sounds glamorous, it lets us ship real features weeks faster and debug errors in minutes.',
          es: 'Aunque elegir la simplicidad rara vez suena glamoroso, nos permite lanzar funcionalidades reales semanas antes y depurar errores en minutos.',
        },
        {
          en: 'By the end of the meeting, everyone agreed that architecture should match a team’s real scale rather than industry hype.',
          es: 'Al final de la reunión, todos estuvieron de acuerdo en que la arquitectura debe ajustarse a la escala real del equipo en lugar de las modas de la industria.',
        },
      ],
      glossary: [
        {
          term: 'modular monolith',
          translation: 'monolito modular',
          pronunciation: 'MÓ-diu-lar MÓ-no-lith',
          usage: 'Arquitectura desplegada como una sola aplicación, pero internamente dividida en módulos independientes y ordenados.',
        },
        {
          term: 'overhead',
          translation: 'carga adicional / sobrecosto operativo',
          pronunciation: 'ÓU-ver-hed',
          usage: 'Trabajo, complejidad o consumo de recursos extra necesario solo para mantener la infraestructura funcionando.',
        },
        {
          term: 'distributed tracing',
          translation: 'trazabilidad distribuida',
          pronunciation: 'dis-TRÍ-biu-tid TRÉI-sing',
          usage: 'Técnica para seguir el recorrido de una petición a través de múltiples microservicios distintos.',
        },
        {
          term: 'enforce',
          translation: 'hacer cumplir / aplicar automáticamente',
          pronunciation: 'en-FÓRS',
          usage: 'Garantizar que una regla técnica se respete mediante herramientas como linters o CI.',
        },
        {
          term: 'standalone',
          translation: 'independiente / autónomo',
          pronunciation: 'stánd-a-LÓUN',
          usage: 'Servicio o módulo capaz de ejecutarse y desplegarse por separado sin depender de una sola unidad.',
        },
        {
          term: 'hype',
          translation: 'moda pasajera / exageración mediática',
          pronunciation: 'háip',
          usage: 'Entusiasmo excesivo por una tecnología popular incluso cuando no encaja con el problema real.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Although microservices look impressive on diagrams, they introduce heavy operational overhead.',
        es: 'Aunque los microservicios se ven impresionantes en diagramas, introducen una fuerte carga operativa.',
        pronunciationTip: 'En "Although" la "gh" es muda (ol-DÓU) y la "th" suena vibrante como en "this".',
      },
      {
        en: 'Even though two teammates wanted Kubernetes, I proposed starting with a modular monolith.',
        es: 'Aunque dos compañeros querían Kubernetes, propuse empezar con un monolito modular.',
        pronunciationTip: 'Da énfasis a "EVEN though" para marcar un contraste fuerte y pronuncia "MÓ-no-lith" con /th/ final suave.',
      },
      {
        en: 'Each domain keeps strict boundaries; however, the whole app deploys as a single unit.',
        es: 'Cada dominio mantiene límites estrictos; sin embargo, toda la app se despliega como una sola unidad.',
        pronunciationTip: 'Haz una breve pausa antes y después de "however" (hau-É-ver) para sonar como un arquitecto claro.',
      },
      {
        en: 'Although choosing simplicity rarely sounds glamorous, it lets us ship real features weeks faster.',
        es: 'Aunque elegir la simplicidad rara vez suena glamoroso, nos permite lanzar funciones reales semanas antes.',
        pronunciationTip: 'Pronuncia "simplicity" como "sim-PLÍ-si-ti" y "glamorous" como "GLÁ-mo-rus".',
      },
      {
        en: 'Architecture should match a team’s real scale rather than industry hype.',
        es: 'La arquitectura debe ajustarse a la escala real del equipo en lugar de las modas de la industria.',
        pronunciationTip: 'Pronuncia "architecture" con sonido /k/ en "ch" (ÁR-ki-tek-cher) y "hype" como "háip".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Why does the speaker argue against six microservices for a four-person student team?',
        questionEs: '¿Por qué argumenta el hablante en contra de seis microservicios para un equipo estudiantil de cuatro personas?',
        hintEs: 'Mira la segunda y tercera oración sobre la carga operativa y los retos técnicos.',
        sampleAnswer: 'Because microservices introduce heavy operational overhead, network latency, distributed tracing, and complex deployment pipelines.',
        sampleAnswerEs: 'Porque los microservicios introducen una fuerte carga operativa, latencia de red, trazabilidad distribuida y pipelines de despliegue complejos.',
      },
      {
        id: 'q2',
        question: 'How does the team plan to prevent the modular monolith from becoming messy?',
        questionEs: '¿Cómo planea el equipo evitar que el monolito modular se vuelva desordenado?',
        hintEs: 'Revisa la séptima oración sobre herramientas automáticas y carpetas.',
        sampleAnswer: 'They can enforce module rules automatically using lint checks and clear folder conventions.',
        sampleAnswerEs: 'Pueden hacer cumplir las reglas de módulos automáticamente usando verificaciones de linter y convenciones claras de carpetas.',
      },
      {
        id: 'q3',
        question: 'What option remains open if one module later faces extreme traffic?',
        questionEs: '¿Qué opción sigue abierta si un módulo enfrenta tráfico extremo más adelante?',
        hintEs: 'Busca en la octava oración qué pueden extraer en el futuro.',
        sampleAnswer: 'They can extract a standalone service later if one module faces extreme traffic.',
        sampleAnswerEs: 'Pueden extraer un servicio independiente más adelante si un módulo enfrenta tráfico extremo.',
      },
      {
        id: 'q4',
        question: 'What principle did everyone agree on by the end of the meeting?',
        questionEs: '¿En qué principio estuvieron todos de acuerdo al final de la reunión?',
        hintEs: 'Lee la última oración sobre la escala real y las modas.',
        sampleAnswer: 'Everyone agreed that architecture should match a team’s real scale rather than industry hype.',
        sampleAnswerEs: 'Todos estuvieron de acuerdo en que la arquitectura debe ajustarse a la escala real del equipo en lugar de las modas de la industria.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Although ___ sounds exciting to try, our project benefits more from ___ because ___.',
        instructionEs: 'Usa "Although" para reconocer el atractivo de una tecnología antes de defender una alternativa más práctica.',
        example: 'Although GraphQL sounds exciting to try, our project benefits more from REST because our endpoints are simple and easy to cache.',
        exampleEs: 'Aunque GraphQL suena emocionante de probar, nuestro proyecto se beneficia más de REST porque nuestros endpoints son simples y fáciles de cachear.',
      },
      {
        id: 'p2',
        template: 'Even though ___ has a steeper learning curve, I still recommend it for ___.',
        instructionEs: 'Usa "Even though" para dar énfasis fuerte a un contraste técnico.',
        example: 'Even though TypeScript has a steeper learning curve, I still recommend it for multi-developer codebases.',
        exampleEs: 'Aunque TypeScript tiene una curva de aprendizaje más empinada, sigo recomendándolo para bases de código con varios desarrolladores.',
      },
      {
        id: 'p3',
        template: 'That library speeds up initial setup; however, ___.',
        instructionEs: 'Usa "; however," para introducir una advertencia o matiz técnico en tu segunda oración.',
        example: 'That library speeds up initial setup; however, it locks us into custom patterns that are hard to migrate later.',
        exampleEs: 'Esa librería acelera la configuración inicial; sin embargo, nos ata a patrones personalizados que son difíciles de migrar después.',
      },
    ],
    speaking: {
      title: 'Defending a Pragmatic Architecture Decision',
      promptEs:
        "Habla durante 210 segundos para defender ante tu equipo una decisión práctica de arquitectura técnica (como un monolito modular frente a microservicios o tecnologías probadas frente a otras de moda). Usa \"although\", \"even though\" y \"however\" para reconocer de forma imparcial los argumentos contrarios antes de exponer tu razonamiento.",
      promptEn:
        'Speak for 210 seconds defending a pragmatic technical architecture choice to your team (such as modular monolith vs microservices, or a proven stack vs a hyped one). Use "although", "even though", and "however" to acknowledge counterarguments fairly before presenting your reasoning.',
      durationSeconds: 210,
      guidingPoints: [
        'The two architectural options your team compared',
        'One strength of the rejected option you acknowledge fairly (Although / Even though)',
        'Operational risks or team-scale constraints (However...)',
        'How your chosen architecture stays flexible if traffic grows later',
      ],
      guidingPointsEs: [
        'Las dos opciones de arquitectura que comparó tu equipo',
        'Una fortaleza de la opción descartada que reconoces con justicia (Although / Even though)',
        'Riesgos operativos o restricciones de escala del equipo (However...)',
        'Cómo la arquitectura elegida se mantiene flexible si el tráfico crece más adelante',
      ],
    },
    grammar: {
      title: 'Conectores de contraste (although, even though, however)',
      explanationEs:
        'En debates técnicos, reconocer la otra postura antes de presentar la tuya te hace sonar maduro y convincente. "Although" y "even though" (este último más enfático) unen dos cláusulas en una misma oración y van seguidos de sujeto + verbo ("Although microservices look impressive, they add overhead"). No uses "although" y "but" para marcar el mismo contraste entre dos cláusulas. "However" (sin embargo) puede introducir una oración independiente después de un punto o un punto y coma. Al comienzo de esa oración se separa con una coma ("; however, ...").',
      examples: [
        {
          en: 'Although the framework is popular, it adds unnecessary complexity here.',
          es: 'Aunque el framework es popular, añade complejidad innecesaria aquí.',
        },
        {
          en: 'Even though we start as a monolith, we keep clean module boundaries.',
          es: 'Aunque empecemos como un monolito, mantenemos límites limpios entre módulos.',
        },
        {
          en: 'A single repository is simpler; however, it requires disciplined lint rules.',
          es: 'Un solo repositorio es más simple; sin embargo, requiere reglas estrictas de linter.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la oración con puntuación y gramática correctas:',
        promptEs: 'Elige la oración con puntuación y gramática correctas:',
        options: [
          'Although the migration took longer than expected, the database runs twice as fast now.',
          'Although the migration took longer than expected, but the database runs twice as fast now.',
          'However the migration took longer than expected, the database runs twice as fast now.',
          'Even though of the migration delay, the database runs twice as fast now.',
        ],
        answer: 'Although the migration took longer than expected, the database runs twice as fast now.',
        feedbackEs:
          '"Although" va seguido de sujeto + verbo sin combinarlo con "but". "However" no une subordinadas así, y "even though" nunca lleva "of".',
      },
    },
  },
  {
    dayId: 74,
    date: '2027-03-15',
    month: 3,
    week: 11,
    level: 'B1',
    category: 'everyday',
    title: 'Moving Abroad for a Dream Opportunity',
    topicEs: 'Sopesar retos y oportunidades en el extranjero',
    reading: {
      sentences: [
        {
          en: 'Ever since I started studying software engineering, I have quietly dreamed of spending a few years working abroad in an international tech hub.',
          es: 'Desde que empecé a estudiar ingeniería de software, he soñado en silencio con pasar algunos años trabajando en el extranjero en un centro tecnológico internacional.',
        },
        {
          en: 'Last month, a friend from my university moved to Amsterdam after landing a junior backend role with a fintech startup.',
          es: 'El mes pasado, un amigo de mi universidad se mudó a Ámsterdam tras conseguir un puesto junior de backend en una startup fintech.',
        },
        {
          en: 'Despite the excitement of his new job, he admitted that his first two weeks felt surprisingly overwhelming.',
          es: 'A pesar de la emoción por su nuevo trabajo, admitió que sus primeras dos semanas se sintieron sorprendentemente abrumadoras.',
        },
        {
          en: 'In spite of speaking fluent English at the office, he struggled with unfamiliar rental contracts, chilly weather, and opening a local bank account.',
          es: 'A pesar de hablar inglés con fluidez en la oficina, batalló con contratos de alquiler desconocidos, el clima frío y abrir una cuenta bancaria local.',
        },
        {
          en: 'Although he missed Sunday lunches with his family, he forced himself to join a cycling meetup and a local developer group.',
          es: 'Aunque extrañaba los almuerzos de domingo con su familia, se obligó a unirse a un grupo de ciclismo y a una comunidad local de desarrolladores.',
        },
        {
          en: 'Despite feeling homesick on rainy evenings, he told me he would make the exact same leap all over again.',
          es: 'A pesar de sentir nostalgia en las tardes lluviosas, me dijo que daría exactamente el mismo salto una y otra vez.',
        },
        {
          en: 'Working alongside engineers from nine different countries has stretched his perspective far beyond technical skills alone.',
          es: 'Trabajar junto a ingenieros de nueve países diferentes ha ampliado su perspectiva mucho más allá de las habilidades técnicas por sí solas.',
        },
        {
          en: 'In spite of the high cost of living in major European cities, the mentorship and global exposure are accelerating his growth every month.',
          es: 'A pesar del alto costo de vida en las grandes ciudades europeas, la mentoría y la exposición global están acelerando su crecimiento cada mes.',
        },
        {
          en: 'Although leaving your comfort zone is never painless, staying still out of fear carries its own quiet regret.',
          es: 'Aunque salir de tu zona de confort nunca es indoloro, quedarse quieto por miedo conlleva su propio arrepentimiento silencioso.',
        },
        {
          en: 'Watching his courage has convinced me that despite all the paperwork and uncertainty, preparing for global opportunities is worth every effort.',
          es: 'Ver su valentía me ha convencido de que, a pesar de todo el papeleo y la incertidumbre, prepararse para oportunidades globales vale cada esfuerzo.',
        },
      ],
      glossary: [
        {
          term: 'tech hub',
          translation: 'polo o centro tecnológico',
          pronunciation: 'tek hab',
          usage: 'Ciudad o región con alta concentración de empresas tecnológicas, talento y startups.',
        },
        {
          term: 'homesick',
          translation: 'nostálgico por casa / extrañando su país o familia',
          pronunciation: 'HÓUM-sik',
          usage: 'Sentimiento de tristeza al estar lejos de tu hogar, cultura o seres queridos.',
        },
        {
          term: 'leap',
          translation: 'salto (decisión valiente)',
          pronunciation: 'líp',
          usage: 'Se usa en "make the leap" o "take a leap": dar un gran paso profesional o personal con cierto riesgo.',
        },
        {
          term: 'stretched his perspective',
          translation: 'amplió su perspectiva',
          pronunciation: 'strecht hiz per-SPÉK-tiv',
          usage: 'Expresión nivel B1 para indicar que una experiencia te hizo pensar de forma más amplia y madura.',
        },
        {
          term: 'exposure',
          translation: 'exposición / contacto directo con un entorno',
          pronunciation: 'iks-PÓU-sher',
          usage: 'Experiencia valiosa al interactuar con mercados, estándares o equipos internacionales.',
        },
        {
          term: 'uncertainty',
          translation: 'incertidumbre',
          pronunciation: 'an-SÉR-ten-ti',
          usage: 'Falta de certeza sobre el resultado futuro al asumir un reto importante.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Despite the excitement of his new job, his first two weeks felt surprisingly overwhelming.',
        es: 'A pesar de la emoción por su nuevo trabajo, sus primeras dos semanas se sintieron sorprendentemente abrumadoras.',
        pronunciationTip: 'Acentúa la segunda sílaba en "dis-PÁIT" y pronuncia "overwhelming" como "ou-ver-UÉL-ming".',
      },
      {
        en: 'In spite of speaking fluent English at the office, he struggled with unfamiliar rental contracts.',
        es: 'A pesar de hablar inglés con fluidez en la oficina, batalló con contratos de alquiler desconocidos.',
        pronunciationTip: 'Enlaza "In spite of" suavemente (in-SPÁIT-ov) y pronuncia "struggled" en dos sílabas (STRÁ-gold).',
      },
      {
        en: 'Despite feeling homesick on rainy evenings, he would make the exact same leap again.',
        es: 'A pesar de sentir nostalgia en las tardes lluviosas, daría exactamente el mismo salto otra vez.',
        pronunciationTip: 'Nota que tras "Despite" el verbo lleva "-ing" ("feeling") y marca la vocal larga en "leap" (líp).',
      },
      {
        en: 'In spite of the high cost of living, global exposure is accelerating his growth every month.',
        es: 'A pesar del alto costo de vida, la exposición global está acelerando su crecimiento cada mes.',
        pronunciationTip: 'Pronuncia "exposure" como "iks-PÓU-sher" y "growth" con /th/ final suave (gróuth).',
      },
      {
        en: 'Although leaving your comfort zone is never painless, staying still carries its own quiet regret.',
        es: 'Aunque salir de tu zona de confort nunca es indoloro, quedarse quieto conlleva su propio arrepentimiento silencioso.',
        pronunciationTip: 'Marca la diferencia entre "Although" + cláusula completa y "Despite" + sustantivo; pronuncia "regret" como "ri-GRÉT".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What practical challenges did the speaker’s friend face during his first weeks in Amsterdam?',
        questionEs: '¿Qué retos prácticos enfrentó el amigo del hablante durante sus primeras semanas en Ámsterdam?',
        hintEs: 'Mira la cuarta oración sobre alquiler, clima y banco.',
        sampleAnswer: 'He struggled with unfamiliar rental contracts, chilly weather, and opening a local bank account.',
        sampleAnswerEs: 'Batalló con contratos de alquiler desconocidos, el clima frío y abrir una cuenta bancaria local.',
      },
      {
        id: 'q2',
        question: 'What did the friend do to cope with missing his family?',
        questionEs: '¿Qué hizo el amigo para sobrellevar el extrañar a su familia?',
        hintEs: 'Revisa la quinta oración sobre dos actividades sociales que buscó.',
        sampleAnswer: 'He forced himself to join a cycling meetup and a local developer group.',
        sampleAnswerEs: 'Se obligó a unirse a un grupo de ciclismo y a una comunidad local de desarrolladores.',
      },
      {
        id: 'q3',
        question: 'What benefits make the high cost of living worthwhile for him?',
        questionEs: '¿Qué beneficios hacen que el alto costo de vida valga la pena para él?',
        hintEs: 'Busca en la octava oración qué está acelerando su crecimiento.',
        sampleAnswer: 'The mentorship and global exposure are accelerating his growth every month.',
        sampleAnswerEs: 'La mentoría y la exposición global están acelerando su crecimiento cada mes.',
      },
      {
        id: 'q4',
        question: 'What conclusion did the speaker reach after watching their friend’s experience?',
        questionEs: '¿A qué conclusión llegó el hablante tras observar la experiencia de su amigo?',
        hintEs: 'Lee la última oración sobre prepararse para oportunidades globales.',
        sampleAnswer: 'That despite all the paperwork and uncertainty, preparing for global opportunities is worth every effort.',
        sampleAnswerEs: 'Que, a pesar de todo el papeleo y la incertidumbre, prepararse para oportunidades globales vale cada esfuerzo.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Despite the challenge of ___, moving abroad for a tech role would give me ___.',
        instructionEs: 'Usa "Despite" + sustantivo/gerundio para contrastar un reto con una recompensa.',
        example: 'Despite the challenge of adapting to a new language and winter weather, moving abroad for a tech role would give me global mentorship.',
        exampleEs: 'A pesar del reto de adaptarse a un nuevo idioma y al clima invernal, mudarme al extranjero por un puesto tecnológico me daría mentoría global.',
      },
      {
        id: 'p2',
        template: 'In spite of feeling nervous about ___, I still want to ___ within the next three years.',
        instructionEs: 'Usa "In spite of" + verbo en "-ing" para expresar determinación frente a un miedo real.',
        example: 'In spite of feeling nervous about international technical interviews, I still want to apply for roles in Europe within the next three years.',
        exampleEs: 'A pesar de sentirme nervioso por las entrevistas técnicas internacionales, todavía quiero postular a puestos en Europa en los próximos tres años.',
      },
      {
        id: 'p3',
        template: 'Although ___ would be difficult at first, I believe I could adapt by ___.',
        instructionEs: 'Usa "Although" + sujeto + verbo para mostrar cómo manejarías una transición difícil.',
        example: 'Although being far from my family would be difficult at first, I believe I could adapt by scheduling weekly video calls and joining local communities.',
        exampleEs: 'Aunque estar lejos de mi familia sería difícil al principio, creo que podría adaptarme programando videollamadas semanales y uniéndome a comunidades locales.',
      },
    ],
    speaking: {
      title: 'Weighing the Leap of Working Abroad',
      promptEs:
        "Habla durante 210 segundos para evaluar las ventajas, los retos y las emociones personales de mudarte al extranjero por una oportunidad laboral soñada en tecnología. Contrasta correctamente \"Despite / In spite of\" (+ sustantivo o forma en -ing) con \"Although\" (+ sujeto + verbo).",
      promptEn:
        'Speak for 210 seconds weighing the pros, challenges, and personal emotions of moving abroad for a dream tech opportunity. Contrast "Despite / In spite of" (+ noun or -ing) accurately against "Although" (+ subject + verb).',
      durationSeconds: 210,
      guidingPoints: [
        'One city or country where you would love to work and why',
        'Two practical challenges you would expect (Despite / In spite of + noun/-ing)',
        'How you would adapt emotionally and build community (Although + subject + verb)',
        'What career or personal growth makes preparing for global roles worthwhile',
      ],
      guidingPointsEs: [
        'Una ciudad o país donde te encantaría trabajar y por qué',
        'Dos retos prácticos que esperarías enfrentar (Despite / In spite of + sustantivo/-ing)',
        'Cómo te adaptarías emocionalmente y construirías comunidad (Although + sujeto + verbo)',
        'Qué crecimiento profesional o personal hace que valga la pena prepararse para roles globales',
      ],
    },
    grammar: {
      title: 'Despite / In spite of vs Although',
      explanationEs:
        'Los tres expresan contraste ("a pesar de" / "aunque"), pero exigen una estructura gramatical distinta: "Despite" e "In spite of" son preposiciones y van seguidas de un sustantivo, pronombre o verbo en "-ing" ("Despite the cost", "In spite of feeling tired"). ¡Regla de oro!: NUNCA digas "despite of". En cambio, "Although" es una conjunción y en el patrón que practicamos, va seguida de una cláusula con sujeto y verbo ("Although he missed his family").',
      examples: [
        {
          en: 'Despite the paperwork, moving abroad accelerated his career.',
          es: 'A pesar del papeleo, mudarse al extranjero aceleró su carrera.',
        },
        {
          en: 'In spite of feeling homesick at first, he made great friends.',
          es: 'A pesar de sentir nostalgia al principio, hizo grandes amigos.',
        },
        {
          en: 'Although the weather was chilly, he enjoyed cycling to the office.',
          es: 'Aunque el clima era frío, disfrutó ir en bicicleta a la oficina.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa con "Despite", "In spite of" o "Although": "___ having only one year of experience, she passed the interview for an international backend role."',
        promptEs: 'Completa con "Despite", "In spite of" o "Although": "___ tener solo un año de experiencia, ella superó la entrevista para un puesto internacional de backend."',
        answer: 'Despite',
        acceptedAnswers: ['Despite', 'In spite of'],
        feedbackEs:
          'Justo después del espacio viene un verbo en "-ing" ("having"), no un sujeto + verbo conjugado; por eso debemos usar "Despite" (o "In spite of").',
      },
    },
  },
  {
    dayId: 75,
    date: '2027-03-16',
    month: 3,
    week: 11,
    level: 'B1',
    category: 'software',
    title: 'SQL vs NoSQL: Trade-offs in Practice',
    topicEs: 'Analizar ventajas y desventajas en bases de datos',
    reading: {
      sentences: [
        {
          en: 'Choosing between a relational SQL database and a NoSQL store is a common trade-off in backend architecture.',
          es: 'Elegir entre una base de datos relacional SQL y un almacén NoSQL es una decisión técnica habitual que exige sopesar ventajas e inconvenientes en la arquitectura backend.',
        },
        {
          en: 'Rather than asking which technology is universally superior, experienced engineers ask which data access patterns their product actually needs.',
          es: 'En lugar de preguntar qué tecnología es universalmente superior, los ingenieros experimentados preguntan qué patrones de acceso a datos necesita realmente su producto.',
        },
        {
          en: 'On the one hand, relational databases like PostgreSQL shine whenever your application requires strict schemas, complex joins, and rock-solid transactional integrity.',
          es: 'Por un lado, las bases de datos relacionales como PostgreSQL brillan siempre que tu aplicación requiere esquemas estrictos, uniones complejas entre tablas e integridad transaccional fiable.',
        },
        {
          en: "In a booking system, for instance, ACID transactions and a unique constraint can make it impossible to double-book the same seat.",
          es: "En un sistema de reservas, por ejemplo, las transacciones ACID y una restricción de unicidad pueden hacer que sea imposible reservar dos veces el mismo asiento.",
        },
        {
          en: 'On the other hand, changing a rigid table schema across billions of rows can require careful migrations and thoughtful indexing.',
          es: 'Por otro lado, cambiar un esquema de tabla rígido que afecta a miles de millones de filas puede requerir migraciones cuidadosas e indexación bien pensada.',
        },
        {
          en: 'Meanwhile, NoSQL document stores offer impressive flexibility when each record has a different nested structure, such as varied product catalogs.',
          es: 'Mientras tanto, los almacenes de documentos NoSQL ofrecen una flexibilidad impresionante cuando cada registro tiene una estructura anidada diferente, como catálogos de productos variados.',
        },
        {
          en: 'On the one hand, NoSQL systems scale horizontally with relative ease and handle massive streams of unstructured event data smoothly.',
          es: 'Por un lado, los sistemas NoSQL escalan horizontalmente con relativa facilidad y manejan flujos masivos de datos de eventos no estructurados sin fricción.',
        },
        {
          en: 'On the other hand, lacking enforced relationships often pushes data-consistency logic back into application code, which increases maintenance risk.',
          es: 'Por otro lado, no contar con restricciones que garanticen las relaciones entre los datos suele trasladar la lógica de consistencia de datos al código de la aplicación, lo que aumenta el riesgo de mantenimiento.',
        },
        {
          en: 'In practice, many mature platforms use both: PostgreSQL for core transactional records, Redis for caching, and MongoDB for logs with varying formats.',
          es: 'En la práctica, muchas plataformas maduras usan ambos: PostgreSQL para los registros de las transacciones principales, Redis para la caché y MongoDB para registros de distintos formatos.',
        },
        {
          en: 'Mastering trade-offs means explaining both sides objectively so your team picks the right database for the problem at hand.',
          es: 'Dominar los compromisos técnicos significa explicar ambos lados con objetividad para que tu equipo elija la base de datos adecuada para el problema concreto.',
        },
      ],
      glossary: [
        {
          term: 'trade-offs',
          translation: 'compromisos técnicos / pros y contras',
          pronunciation: 'TRÉID-ofs',
          usage: 'Palabra estrella en entrevistas de system design: lo que ganas y lo que sacrificas al elegir una opción.',
        },
        {
          term: 'transactional integrity',
          translation: 'integridad transaccional',
          pronunciation: 'tran-ZÁK-sho-nal in-TÉ-gri-ti',
          usage: 'Garantía de que una operación crítica se completa por entero o se revierte sin dejar datos corruptos a medias.',
        },
        {
          term: 'double-book',
          translation: 'reservar dos veces el mismo recurso',
          pronunciation: 'DÁ-bol buk',
          usage: 'Error clásico de concurrencia cuando dos usuarios compran el último asiento o cita simultáneamente.',
        },
        {
          term: 'nested',
          translation: 'anidado (objetos dentro de objetos)',
          pronunciation: 'NÉS-tid',
          usage: 'Describe estructuras JSON o documentos que contienen subniveles jerárquicos internos.',
        },
        {
          term: 'scale horizontally',
          translation: 'escalar horizontalmente (añadiendo más servidores)',
          pronunciation: 'skéil ho-ri-ZÓN-ta-li',
          usage: 'Distribuir carga entre múltiples máquinas en vez de simplemente agrandar un solo servidor.',
        },
        {
          term: 'at hand',
          translation: 'entre manos / específico del momento',
          pronunciation: 'at hánd',
          usage: 'Expresión formal en "the problem at hand": el problema concreto que estamos resolviendo ahora.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Choosing between SQL and NoSQL is a common trade-off in backend architecture.',
        es: 'Elegir entre SQL y NoSQL es una decisión técnica habitual que exige sopesar ventajas e inconvenientes en la arquitectura backend.',
        pronunciationTip: 'Puedes pronunciar SQL como "SÍ-kuel" o letra por letra ("es-kiú-el"); marca fuerte "TRÉID-ofs".',
      },
      {
        en: 'On the one hand, relational databases shine whenever your application requires strict schemas and transactional integrity.',
        es: 'Por un lado, las bases de datos relacionales brillan siempre que tu aplicación requiere esquemas estrictos e integridad transaccional.',
        pronunciationTip: 'Pronuncia "schemas" con /sk/ (SKÍ-mas, sin "e" inicial) y marca una pausa limpia tras "On the one hand".',
      },
      {
        en: 'On the other hand, changing a rigid table schema across billions of rows requires careful migrations.',
        es: 'Por otro lado, cambiar un esquema de tabla rígido que afecta a miles de millones de filas requiere migraciones cuidadosas.',
        pronunciationTip: 'Pronuncia "rigid" como "RÍ-yid" y enlaza "On the other hand" como un bloque fluido.',
      },
      {
        en: 'NoSQL systems scale horizontally with relative ease and handle massive streams of event data.',
        es: 'Los sistemas NoSQL escalan horizontalmente con relativa facilidad y manejan flujos masivos de datos de eventos.',
        pronunciationTip: 'Empieza "scale" directo con /s/ (skéil) y acentúa la tercera sílaba en "ho-ri-ZÓN-ta-li".',
      },
      {
        en: 'Mastering trade-offs means explaining both sides objectively for the problem at hand.',
        es: 'Dominar los compromisos técnicos significa explicar ambos lados con objetividad para el problema concreto.',
        pronunciationTip: 'Acentúa "ob-YÉK-tiv-li" y cierra con claridad en "the problem at HAND".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What question do experienced engineers ask instead of looking for a universally superior database?',
        questionEs: '¿Qué pregunta hacen los ingenieros experimentados en lugar de buscar una base de datos universalmente superior?',
        hintEs: 'Mira la segunda oración sobre los patrones de acceso a datos.',
        sampleAnswer: 'They ask which data access patterns their product actually needs.',
        sampleAnswerEs: 'Preguntan qué patrones de acceso a datos necesita realmente su producto.',
      },
      {
        id: 'q2',
        question: "What helps prevent double bookings in the example?",
        questionEs: "¿Qué ayuda a evitar las reservas duplicadas en el ejemplo?",
        hintEs: "Busca las dos medidas que se mencionan en el ejemplo de la reserva de asientos.",
        sampleAnswer: "ACID transactions and a unique constraint help prevent double bookings.",
        sampleAnswerEs: "Las transacciones ACID y una restricción de unicidad ayudan a evitar las reservas duplicadas.",
      },
      {
        id: 'q3',
        question: 'What downside of NoSQL is mentioned regarding data consistency?',
        questionEs: '¿Qué desventaja de NoSQL se menciona respecto a la consistencia de los datos?',
        hintEs: 'Busca en la octava oración dónde termina viviendo la lógica de consistencia.',
        sampleAnswer: 'Lacking enforced relationships often pushes data-consistency logic back into application code, which increases maintenance risk.',
        sampleAnswerEs: 'No contar con restricciones que garanticen las relaciones entre los datos suele trasladar la lógica de consistencia de datos al código de la aplicación, lo que aumenta el riesgo de mantenimiento.',
      },
      {
        id: 'q4',
        question: 'How do many mature platforms combine SQL and NoSQL in practice?',
        questionEs: '¿Cómo combinan SQL y NoSQL muchas plataformas maduras en la práctica?',
        hintEs: 'Lee la penúltima oración sobre PostgreSQL, Redis y MongoDB.',
        sampleAnswer: 'They use PostgreSQL for core transactional records, Redis for caching, and MongoDB for logs with varying formats.',
        sampleAnswerEs: 'Usan PostgreSQL para los registros de las transacciones principales, Redis para la caché y MongoDB para registros de distintos formatos.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'On the one hand, ___ gives our team ___; on the other hand, it requires ___.',
        instructionEs: 'Usa el par "On the one hand... on the other hand..." para analizar una herramienta de tu stack.',
        example: 'On the one hand, PostgreSQL gives our team strong relational integrity; on the other hand, it requires disciplined schema migrations.',
        exampleEs: 'Por un lado, PostgreSQL le da a nuestro equipo una sólida integridad relacional; por otro lado, requiere migraciones de esquemas disciplinadas.',
      },
      {
        id: 'p2',
        template: 'For a project like ___, I would choose ___ because the main priority is ___.',
        instructionEs: 'Justifica una decisión de base de datos para un caso de uso concreto.',
        example: 'For a project like an e-commerce checkout system, I would choose SQL because the main priority is accurate inventory and payment transactions.',
        exampleEs: 'Para un proyecto como un sistema de pagos de comercio electrónico, elegiría SQL porque la prioridad principal es la precisión del inventario y de las transacciones de pago.',
      },
      {
        id: 'p3',
        template: 'In practice, combining ___ with ___ makes sense when ___.',
        instructionEs: 'Explica cuándo tiene sentido usar una arquitectura híbrida de persistencia.',
        example: 'In practice, combining PostgreSQL with Redis makes sense when you need durable records plus ultra-fast session caching.',
        exampleEs: 'En la práctica, combinar PostgreSQL con Redis tiene sentido cuando necesitas registros duraderos además de una caché de sesiones ultrarrápida.',
      },
    ],
    speaking: {
      title: 'Explaining SQL vs NoSQL Trade-offs in an Interview',
      promptEs:
        "Imagina que en una entrevista técnica te preguntan: «¿Elegirías SQL o NoSQL para una plataforma nueva?». Habla durante 210 segundos para presentar un análisis equilibrado de ventajas e inconvenientes de nivel B1 usando \"On the one hand... on the other hand...\", casos de uso concretos y una recomendación clara de arquitectura.",
      promptEn:
        'Imagine a technical interviewer asks: "Would you choose SQL or NoSQL for a new platform?" Speak for 210 seconds presenting a balanced B1 trade-off analysis using "On the one hand... on the other hand...", concrete use cases, and a clear architectural recommendation.',
      durationSeconds: 210,
      guidingPoints: [
        'Why there is no universally superior database without knowing access patterns',
        'Strengths and trade-offs of SQL (On the one hand... on the other hand...)',
        'Strengths and trade-offs of NoSQL for flexible schemas or high-volume events',
        'When combining both tools in one architecture is the smartest choice',
      ],
      guidingPointsEs: [
        'Por qué no existe una base de datos universalmente superior sin conocer los patrones de acceso',
        'Fortalezas y compromisos de SQL (On the one hand... on the other hand...)',
        'Fortalezas y compromisos de NoSQL para esquemas flexibles o eventos de alto volumen',
        'Cuándo combinar ambas herramientas en una sola arquitectura es la decisión más inteligente',
      ],
    },
    grammar: {
      title: 'Presentar pros y contras (On the one hand... on the other hand...)',
      explanationEs:
        'Para analizar ventajas y desventajas con tono objetivo (clave en entrevistas de system design y nivel B1), usamos el par "On the one hand, ... On the other hand, ...". Siempre van seguidos de coma y presentan dos caras del mismo tema. Fíjate en el artículo exacto: es "On THE one hand" (NO "In one hand") y "On THE other hand" (NO "In the other hand"). Puedes reforzar el balance con "In practice," o "Rather than..." para cerrar con tu recomendación.',
      examples: [
        {
          en: 'On the one hand, SQL enforces strict data integrity. On the other hand, rigid schemas require careful migrations.',
          es: 'Por un lado, SQL garantiza estricta integridad de datos. Por otro lado, los esquemas rígidos requieren migraciones cuidadosas.',
        },
        {
          en: 'On the one hand, NoSQL scales horizontally with ease; on the other hand, consistency logic often moves into application code.',
          es: 'Por un lado, NoSQL escala horizontalmente con facilidad; por otro lado, la lógica de consistencia suele pasar al código de la aplicación.',
        },
        {
          en: 'Rather than picking one blindly, many teams combine both databases in practice.',
          es: 'En lugar de elegir una a ciegas, muchos equipos combinan ambas bases de datos en la práctica.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige el conector exacto para presentar el segundo lado de un análisis de pros y contras: "On the one hand, serverless functions reduce idle costs. ___, cold starts can increase latency."',
        promptEs: 'Elige el conector exacto para presentar el segundo lado de un análisis de pros y contras: "Por un lado, las funciones serverless reducen los costos por inactividad. ___, los arranques en frío pueden aumentar la latencia."',
        options: [
          'On the other hand',
          'In the other hand',
          'On another side',
          'By the other hand',
        ],
        answer: 'On the other hand',
        feedbackEs:
          'La expresión fija correcta en inglés es siempre "On the one hand ... On the other hand" (con la preposición "On" y el artículo "the").',
      },
    },
  },
]
