import type { DayLesson } from '../types/curriculum'

export const week7Lessons: DayLesson[] = [
  {
    dayId: 39,
    date: '2027-02-08',
    month: 2,
    week: 7,
    level: 'A2',
    category: 'everyday',
    title: 'Losing My Keys Before Class',
    topicEs: 'Explicar causa y consecuencia en el pasado',
    reading: {
      sentences: [
        {
          en: 'Monday morning started poorly because I forgot to set my backup alarm on Sunday night.',
          es: 'El lunes por la mañana empezó mal porque olvidé poner mi alarma de respaldo el domingo por la noche.',
        },
        {
          en: 'I woke up twenty minutes late, so I skipped breakfast and got dressed in a hurry.',
          es: 'Me desperté veinte minutos tarde, así que me salté el desayuno y me vestí con prisa.',
        },
        {
          en: 'When I reached the front door, I checked my pockets and realized my apartment keys were missing.',
          es: 'Cuando llegué a la puerta principal, revisé mis bolsillos y me di cuenta de que mis llaves del apartamento no estaban.',
        },
        {
          en: 'I couldn’t leave the door unlocked, so I searched the kitchen table, the sofa, and my desk.',
          es: 'No podía dejar la puerta sin seguro, así que busqué en la mesa de la cocina, el sofá y mi escritorio.',
        },
        {
          en: 'I felt really nervous because my software engineering lecture started at eight sharp.',
          es: 'Me sentí muy nervioso porque mi clase de ingeniería de software empezaba a las ocho en punto.',
        },
        {
          en: 'Ten minutes later, I checked the bathroom shelf and finally spotted the keychain behind my toothbrush cup.',
          es: 'Diez minutos después revisé la repisa del baño y por fin vi el llavero detrás del vaso de mi cepillo de dientes.',
        },
        {
          en: 'The regular bus had already left, so I ran six blocks to catch the express route.',
          es: 'El autobús normal ya se había ido, así que corrí seis cuadras para alcanzar la ruta exprés.',
        },
        {
          en: 'I arrived five minutes late, but my professor smiled because I apologized quietly from the back row.',
          es: 'Llegué cinco minutos tarde, pero mi profesor sonrió porque me disculpé en voz baja desde la última fila.',
        },
        {
          en: 'That evening, I put a small bowl near the door, so now my keys always stay in one visible spot.',
          es: 'Esa tarde puse un tazón pequeño cerca de la puerta, así que ahora mis llaves siempre se quedan en un lugar visible.',
        },
      ],
      glossary: [
        {
          term: 'skipped',
          translation: 'se saltó / omitió',
          pronunciation: 'skipt',
          usage: 'Muy usado para saltarse una comida ("skip breakfast"), un paso o un episodio.',
        },
        {
          term: 'in a hurry',
          translation: 'con prisa / apurado',
          pronunciation: 'in a JÉ-ri',
          usage: 'Expresión fija para describir cuando haces algo rápido porque tienes poco tiempo.',
        },
        {
          term: 'unlocked',
          translation: 'sin seguro / sin llave',
          pronunciation: 'an-LÓKT',
          usage: 'Lo opuesto de "locked"; el prefijo "un-" invierte el significado.',
        },
        {
          term: 'lecture',
          translation: 'clase magistral / cátedra universitaria',
          pronunciation: 'LÉK-chur',
          usage: 'En inglés no significa "lectura" (falso amigo), sino una clase o charla académica.',
        },
        {
          term: 'keychain',
          translation: 'llavero',
          pronunciation: 'KÍ-chein',
          usage: 'Aro o accesorio donde llevas juntas tus llaves.',
        },
        {
          term: 'apologized',
          translation: 'se disculpó / pidió perdón',
          pronunciation: 'a-PÓ-lo-yaizd',
          usage: 'Forma cortés y natural de decir "pedí disculpas" en pasado.',
        },
      ],
    },
    shadowing: [
      {
        en: 'I woke up twenty minutes late, so I skipped breakfast and got dressed in a hurry.',
        es: 'Me desperté veinte minutos tarde, así que me salté el desayuno y me vestí con prisa.',
        pronunciationTip: '"Skipped" y "dressed" terminan en sonido /t/ (skipt, drest), sin agregar sílaba extra.',
      },
      {
        en: 'I couldn’t leave the door unlocked, so I searched the kitchen table and my desk.',
        es: 'No podía dejar la puerta sin seguro, así que busqué en la mesa de la cocina y mi escritorio.',
        pronunciationTip: 'En "couldn’t" la "l" es muda (KÚ-dnt) y "searched" suena en una sola sílaba: sércht.',
      },
      {
        en: 'I felt really nervous because my software engineering lecture started at eight sharp.',
        es: 'Me sentí muy nervioso porque mi clase de ingeniería de software empezaba a las ocho en punto.',
        pronunciationTip: 'Marca la diferencia entre "lecture" (LÉK-chur) y "reading"; "eight sharp" significa exactamente a las ocho.',
      },
      {
        en: 'The regular bus had already left, so I ran six blocks to catch the express route.',
        es: 'El autobús normal ya se había ido, así que corrí seis cuadras para alcanzar la ruta exprés.',
        pronunciationTip: 'Pronuncia "route" como "ráut" o "rut" y enlaza "ran six blocks" con ritmo firme.',
      },
      {
        en: 'I put a small bowl near the door, so now my keys always stay in one visible spot.',
        es: 'Puse un tazón pequeño cerca de la puerta, así que ahora mis llaves siempre se quedan en un lugar visible.',
        pronunciationTip: 'En "bowl" usa un diptongo claro /oʊ/ (bóul) para no confundirlo con "ball" (bol).',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Why did Monday morning start poorly for the speaker?',
        questionEs: '¿Por qué empezó mal el lunes por la mañana para quien habla?',
        hintEs: 'Mira la primera oración después de "because".',
        sampleAnswer: 'Because the speaker forgot to set their backup alarm on Sunday night.',
        sampleAnswerEs: 'Porque olvidó poner su alarma de respaldo el domingo por la noche.',
      },
      {
        id: 'q2',
        question: 'Where did the speaker finally find the apartment keys?',
        questionEs: '¿Dónde encontró finalmente las llaves del apartamento?',
        hintEs: 'Revisa la sexta oración sobre el baño.',
        sampleAnswer: 'They found the keychain on the bathroom shelf behind their toothbrush cup.',
        sampleAnswerEs: 'Encontró el llavero en la repisa del baño, detrás del vaso de su cepillo de dientes.',
      },
      {
        id: 'q3',
        question: 'What did the speaker do after the regular bus left?',
        questionEs: '¿Qué hizo después de que el autobús normal se fue?',
        hintEs: 'Lee la séptima oración después del conector "so".',
        sampleAnswer: 'They ran six blocks to catch the express route.',
        sampleAnswerEs: 'Corrió seis cuadras para alcanzar la ruta exprés.',
      },
      {
        id: 'q4',
        question: 'What habit did the speaker create that evening to avoid losing the keys again?',
        questionEs: '¿Qué hábito creó esa tarde para evitar perder las llaves de nuevo?',
        hintEs: 'Fíjate en la última oración del texto.',
        sampleAnswer: 'They put a small bowl near the door so their keys always stay in one visible spot.',
        sampleAnswerEs: 'Puso un tazón pequeño cerca de la puerta para que sus llaves siempre queden en un lugar visible.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Last week, I arrived late because ___, so I ___.',
        instructionEs: 'Usa "because" para la causa y "so" para el resultado en una misma historia.',
        example: 'Last week, I arrived late because the train stopped twice, so I emailed my professor from the station.',
        exampleEs: 'La semana pasada llegué tarde porque el tren se detuvo dos veces, así que le escribí un correo a mi profesor desde la estación.',
      },
      {
        id: 'p2',
        template: 'I couldn’t find my ___, so I searched ___.',
        instructionEs: 'Cuenta qué objeto perdiste alguna vez y qué hiciste como consecuencia.',
        example: 'I couldn’t find my laptop charger, so I searched my backpack and both study desks.',
        exampleEs: 'No podía encontrar el cargador de mi laptop, así que busqué en mi mochila y en ambos escritorios de estudio.',
      },
      {
        id: 'p3',
        template: 'Now I always ___ because I don’t want to ___.',
        instructionEs: 'Describe un buen hábito que adoptaste para evitar un problema repetido.',
        example: 'Now I always pack my backpack at night because I don’t want to rush in the morning.',
        exampleEs: 'Ahora siempre preparo mi mochila por la noche porque no quiero correr por la mañana.',
      },
    ],
    speaking: {
      title: 'A Chaotic Morning Story',
      promptEs:
        "Cuenta en 100 segundos una historia sobre una mañana ajetreada o un pequeño contratiempo que viviste. Usa \"because\" para las causas y \"so\" para los resultados, al menos dos veces cada uno.",
      promptEn:
        'Tell a 100-second story about a rushed morning or a small mishap you experienced. Use "because" for causes and "so" for results at least twice each.',
      durationSeconds: 100,
      guidingPoints: [
        'Why the morning started late (because...)',
        'What problem happened and what you did next (so...)',
        'How you solved it or got to class/work',
        'One habit you changed afterward (so now...)',
      ],
      guidingPointsEs: [
        'Por qué la mañana empezó tarde (because...)',
        'Qué problema ocurrió y qué hiciste después (so...)',
        'Cómo lo resolviste o cómo llegaste a clase/trabajo',
        'Un hábito que cambiaste después (so now...)',
      ],
    },
    grammar: {
      title: 'Conector so (resultado) vs because (causa)',
      explanationEs:
        'Ambos conectores unen causa y efecto, pero en orden inverso: "because" introduce la CAUSA ("I felt nervous because class started at eight"), mientras que "so" introduce el RESULTADO o consecuencia ("I woke up late, so I skipped breakfast"). No uses "because" y "so" para enlazar la misma causa con el mismo resultado ("Because I woke up late, so I ran" es incorrecto).',
      examples: [
        {
          en: 'I woke up twenty minutes late, so I skipped breakfast.',
          es: 'Me desperté veinte minutos tarde, así que me salté el desayuno.',
        },
        {
          en: 'I felt really nervous because my lecture started at eight sharp.',
          es: 'Me sentí muy nervioso porque mi clase empezaba a las ocho en punto.',
        },
        {
          en: 'The regular bus had left, so I ran six blocks.',
          es: 'El autobús normal se había ido, así que corrí seis cuadras.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige el conector que introduce el resultado: "I couldn’t leave the door unlocked, ___ I searched the entire apartment for my keys."',
        promptEs: 'Elige el conector que introduce el resultado: "No podía dejar la puerta sin seguro, ___ busqué las llaves por todo el apartamento."',
        options: ['because', 'so', 'but', 'while'],
        answer: 'so',
        feedbackEs:
          'Buscar por todo el apartamento es la consecuencia de no poder dejar la puerta sin seguro, por eso usamos "so" (así que).',
      },
    },
  },
  {
    dayId: 40,
    date: '2027-02-09',
    month: 2,
    week: 7,
    level: 'A2',
    category: 'software',
    title: 'Explaining a Pull Request',
    topicEs: 'Narrar los pasos de un Pull Request en orden',
    reading: {
      sentences: [
        {
          en: 'Yesterday afternoon, I opened a pull request to add a dark mode toggle to our campus web app.',
          es: 'Ayer por la tarde abrí un pull request para agregar un interruptor de modo oscuro a nuestra aplicación web del campus.',
        },
        {
          en: 'Before asking for a code review, I wrote a clear description explaining every step I took.',
          es: 'Antes de pedir una revisión de código, escribí una descripción clara explicando cada paso que seguí.',
        },
        {
          en: 'First, I created a new feature branch from main so I would not break anyone else’s work.',
          es: 'Primero creé una nueva rama de funcionalidad desde main para no romper el trabajo de nadie más.',
        },
        {
          en: 'Then, I defined CSS color variables for both light and dark themes inside the stylesheet.',
          es: 'Luego definí variables de color CSS tanto para el tema claro como para el oscuro dentro de la hoja de estilos.',
        },
        {
          en: 'After that, I built a small toggle button in the header and saved the user preference in local storage.',
          es: 'Después de eso construí un pequeño botón para cambiar de tema en el encabezado y guardé la preferencia del usuario en el almacenamiento local.',
        },
        {
          en: 'Next, I ran the automated test suite and checked keyboard navigation across three different browsers.',
          es: 'A continuación ejecuté la batería de pruebas automatizadas y revisé la navegación con teclado en tres navegadores diferentes.',
        },
        {
          en: 'I also attached two clean screenshots to the pull request so reviewers could verify the contrast immediately.',
          es: 'También adjunté dos capturas de pantalla limpias al pull request para que los revisores pudieran verificar el contraste de inmediato.',
        },
        {
          en: 'My lead reviewer left one helpful comment about button contrast, and I pushed a quick fix ten minutes later.',
          es: 'Mi revisor principal dejó un comentario útil sobre el contraste del botón, y subí una corrección rápida diez minutos después.',
        },
        {
          en: 'Finally, she approved the changes and merged my branch into main without a single conflict.',
          es: 'Finalmente, ella aprobó los cambios y fusionó mi rama con main sin un solo conflicto.',
        },
      ],
      glossary: [
        {
          term: 'pull request',
          translation: 'solicitud de integración / revisión de cambios (PR)',
          pronunciation: 'pul ri-KUÉST',
          usage: 'Propuesta formal en GitHub o GitLab para revisar y fusionar tus cambios en la rama principal.',
        },
        {
          term: 'toggle',
          translation: 'interruptor / botón alternador',
          pronunciation: 'TÓ-gol',
          usage: 'Control que alterna entre dos estados, como modo claro y modo oscuro.',
        },
        {
          term: 'feature branch',
          translation: 'rama de funcionalidad',
          pronunciation: 'FÍ-chur branch',
          usage: 'Rama separada en Git creada para desarrollar una tarea específica de forma segura.',
        },
        {
          term: 'local storage',
          translation: 'almacenamiento local del navegador',
          pronunciation: 'LÓU-kal STÓ-ridy',
          usage: 'API web que recuerda preferencias del usuario aunque cierre la pestaña.',
        },
        {
          term: 'screenshots',
          translation: 'capturas de pantalla',
          pronunciation: 'SKRÍN-shots',
          usage: 'Imágenes de la interfaz que aceleran mucho una revisión de código frontend.',
        },
        {
          term: 'merged',
          translation: 'fusionó / integró (una rama)',
          pronunciation: 'meryd',
          usage: 'Pasado de "merge": unir los commits de tu rama en la rama principal.',
        },
      ],
    },
    shadowing: [
      {
        en: 'First, I created a new feature branch from main.',
        es: 'Primero creé una nueva rama de funcionalidad desde main.',
        pronunciationTip: 'Haz una breve pausa tras "First" y pronuncia "created" en tres sílabas: kri-ÉI-ted.',
      },
      {
        en: 'Then, I defined CSS color variables for both light and dark themes.',
        es: 'Luego definí variables de color CSS para los temas claro y oscuro.',
        pronunciationTip: 'En "themes" saca suavemente la lengua entre los dientes para el sonido /θ/: zíms.',
      },
      {
        en: 'After that, I built a small toggle button and saved the user preference in local storage.',
        es: 'Después de eso construí un pequeño botón para cambiar de tema y guardé la preferencia del usuario en el almacenamiento local.',
        pronunciationTip: '"Built" suena corto como "bilt" (la "u" no se pronuncia) y "saved" termina en /d/: séivd.',
      },
      {
        en: 'I attached two clean screenshots so reviewers could verify the contrast immediately.',
        es: 'Adjunté dos capturas de pantalla limpias para que los revisores pudieran verificar el contraste de inmediato.',
        pronunciationTip: '"Attached" termina en /t/ (a-TÁCHT) y "contrast" como sustantivo lleva acento al inicio: KÓN-trast.',
      },
      {
        en: 'Finally, she approved the changes and merged my branch into main.',
        es: 'Finalmente, ella aprobó los cambios y fusionó mi rama en main.',
        pronunciationTip: 'Tanto "approved" (a-PRÚVD) como "merged" (meryd) cierran con sonido /d/, sin sílaba extra.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What feature did the speaker add in their pull request?',
        questionEs: '¿Qué funcionalidad agregó quien habla en su pull request?',
        hintEs: 'Mira la primera oración para ver qué funcionalidad agregaron.',
        sampleAnswer: 'They added a dark mode toggle to their campus web app.',
        sampleAnswerEs: 'Agregó un interruptor de modo oscuro a su aplicación web del campus.',
      },
      {
        id: 'q2',
        question: 'Why did the speaker create a new feature branch from main first?',
        questionEs: '¿Por qué creó primero una nueva rama de funcionalidad desde main?',
        hintEs: 'Revisa la tercera oración después de "so".',
        sampleAnswer: 'So they would not break anyone else’s work.',
        sampleAnswerEs: 'Para no romper el trabajo de nadie más.',
      },
      {
        id: 'q3',
        question: 'Why did the speaker attach two screenshots to the pull request?',
        questionEs: '¿Por qué adjuntó dos capturas de pantalla al pull request?',
        hintEs: 'Busca la palabra "screenshots" en la séptima oración.',
        sampleAnswer: 'So reviewers could verify the contrast immediately.',
        sampleAnswerEs: 'Para que los revisores pudieran verificar el contraste de inmediato.',
      },
      {
        id: 'q4',
        question: 'What happened after the lead reviewer left a comment about button contrast?',
        questionEs: '¿Qué pasó después de que la revisora principal dejó un comentario sobre el contraste del botón?',
        hintEs: 'Lee las dos últimas oraciones sobre la corrección y la aprobación.',
        sampleAnswer: 'The speaker pushed a quick fix ten minutes later, and the reviewer approved and merged the branch.',
        sampleAnswerEs: 'Subió una corrección rápida diez minutos después, y la revisora aprobó y fusionó la rama.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'First, I created a branch for ___, and then I updated ___.',
        instructionEs: 'Narra los dos primeros pasos de un cambio real en Git o en tu proyecto.',
        example: 'First, I created a branch for the search filter, and then I updated the API query hook.',
        exampleEs: 'Primero creé una rama para el filtro de búsqueda y luego actualicé el hook de consulta a la API.',
      },
      {
        id: 'p2',
        template: 'After that, I tested ___ and attached ___ to the PR.',
        instructionEs: 'Usa "After that" para describir cómo validaste y documentaste tu trabajo.',
        example: 'After that, I tested the form on mobile and attached a short demo clip to the PR.',
        exampleEs: 'Después de eso probé el formulario en móvil y adjunté un breve video de demostración al PR.',
      },
      {
        id: 'p3',
        template: 'Finally, my teammate reviewed the code and ___.',
        instructionEs: 'Cierra tu secuencia usando "Finally" para explicar el resultado final.',
        example: 'Finally, my teammate reviewed the code and merged the pull request into main.',
        exampleEs: 'Finalmente, mi compañero revisó el código y fusionó el pull request en main.',
      },
    ],
    speaking: {
      title: 'Walking Through My Pull Request',
      promptEs:
        "Explica paso a paso a un compañero, en 100 segundos, una solicitud de incorporación de cambios que creaste (o que piensas crear). Organiza la explicación con claridad usando conectores de secuencia: First, Then, After that, Next y Finally.",
      promptEn:
        'Walk a teammate through a pull request you created (or plan to create) for 100 seconds. Structure your explanation clearly using sequence connectors: First, Then, After that, Next, and Finally.',
      durationSeconds: 100,
      guidingPoints: [
        'Goal of the pull request in one sentence',
        'First & Then: branch setup and core code changes',
        'After that & Next: testing and screenshots/docs',
        'Finally: review feedback and merge result',
      ],
      guidingPointsEs: [
        'Objetivo del pull request en una sola oración',
        'First & Then: creación de la rama y cambios principales de código',
        'After that & Next: pruebas y capturas de pantalla o documentación',
        'Finally: comentarios de la revisión y resultado de la fusión',
      ],
    },
    grammar: {
      title: 'Conectores de secuencia (First, then, after that, finally)',
      explanationEs:
        'Cuando explicas un proceso técnico, una receta o un Pull Request, los conectores de secuencia ordenan tu discurso para que el oyente no se pierda: "First," abre el primer paso; "Then," / "Next," / "After that," introducen los pasos intermedios; y "Finally," marca el cierre.',
      examples: [
        {
          en: 'First, I created a new feature branch from main.',
          es: 'Primero creé una nueva rama de funcionalidad desde main.',
        },
        {
          en: 'After that, I built a toggle button and saved the user preference.',
          es: 'Después de eso construí un botón interruptor y guardé la preferencia del usuario.',
        },
        {
          en: 'Finally, she approved the changes and merged my branch.',
          es: 'Finalmente, ella aprobó los cambios y fusionó mi rama.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa el conector que cierra la secuencia: "First, I ran the tests. Then, I pushed a fix. ___, she merged my branch."',
        promptEs: 'Completa el conector que cierra la secuencia: "Primero ejecuté las pruebas. Luego subí una corrección. ___, ella fusionó mi rama."',
        answer: 'Finally',
        acceptedAnswers: ['Finally', 'finally'],
        feedbackEs:
          '"Finally" indica el último paso de una secuencia ordenada de acciones.',
      },
    },
  },
  {
    dayId: 41,
    date: '2027-02-10',
    month: 2,
    week: 7,
    level: 'A2',
    category: 'everyday',
    title: 'A Long Conversation with My Mentor',
    topicEs: 'Describir acciones en progreso en el pasado',
    reading: {
      sentences: [
        {
          en: 'Yesterday at five o’clock, I was sitting at a quiet campus cafe with my mentor Elena.',
          es: 'Ayer a las cinco en punto estaba sentado en una cafetería tranquila del campus con mi mentora Elena.',
        },
        {
          en: 'Outside the window, light rain was falling, and students were walking quickly toward the bus stops.',
          es: 'Fuera de la ventana estaba cayendo una lluvia ligera, y los estudiantes estaban caminando rápido hacia las paradas de autobús.',
        },
        {
          en: 'Inside, soft jazz music was playing while the barista was steaming milk for evening lattes.',
          es: 'Adentro estaba sonando música de jazz suave mientras el barista calentaba leche con vapor para los lattes de la tarde.',
        },
        {
          en: 'We were drinking green tea and talking honestly about my goals for my first software internship.',
          es: 'Estábamos tomando té verde y hablando con sinceridad sobre mis metas para mi primera pasantía de software.',
        },
        {
          en: 'At that time, I was feeling unsure about my resume because I only had academic projects.',
          es: 'En ese momento no me sentía seguro de mi currículum porque solo tenía proyectos académicos.',
        },
        {
          en: 'Elena was taking notes on a napkin and highlighting the strongest skills from my recent classes.',
          es: 'Elena estaba tomando notas en una servilleta y resaltando mis mejores habilidades adquiridas en las últimas clases.',
        },
        {
          en: 'She reminded me that recruiters care about curiosity, clean teamwork, and clear communication in English.',
          es: 'Ella me recordó que a los reclutadores les importa la curiosidad, el buen trabajo en equipo y la comunicación clara en inglés.',
        },
        {
          en: 'Around six o’clock, we were sketching a realistic study plan for technical interviews this spring.',
          es: 'Alrededor de las seis en punto estábamos bosquejando un plan de estudio realista para entrevistas técnicas esta primavera.',
        },
        {
          en: 'When we left the cafe, I was smiling again because her advice gave me real direction.',
          es: 'Cuando salimos de la cafetería, volvía a sonreír porque su consejo me ayudó a saber por dónde empezar.',
        },
      ],
      glossary: [
        {
          term: 'internship',
          translation: 'pasantía / prácticas profesionales',
          pronunciation: 'ÍN-tern-ship',
          usage: 'Experiencia laboral temporal para estudiantes que quieren entrar a la industria tech.',
        },
        {
          term: 'unsure',
          translation: 'inseguro / indeciso',
          pronunciation: 'an-SHÚR',
          usage: 'Expresa duda sobre una decisión o habilidad, más natural que "not sure" en descripciones.',
        },
        {
          term: 'resume',
          translation: 'currículum vitae (CV)',
          pronunciation: 'RÉ-zu-mei',
          usage: 'En inglés americano se pronuncia con tres sílabas (RÉ-zu-mei) para distinguirlo del verbo "resume" (reanudar).',
        },
        {
          term: 'napkin',
          translation: 'servilleta',
          pronunciation: 'NÁP-kin',
          usage: 'Papel o tela que usas en la mesa de un café o restaurante.',
        },
        {
          term: 'recruiters',
          translation: 'reclutadores / personal de selección',
          pronunciation: 'ri-KRÚ-ters',
          usage: 'Personas que revisan currículums y coordinan entrevistas en empresas.',
        },
        {
          term: 'sketching',
          translation: 'bosquejando / dibujando un borrador',
          pronunciation: 'SKÉ-ching',
          usage: 'Del verbo "sketch": trazar una idea rápida de un plan o interfaz en papel.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Yesterday at five o’clock, I was sitting at a quiet campus cafe with my mentor.',
        es: 'Ayer a las cinco en punto estaba sentado en una cafetería tranquila del campus con mi mentora.',
        pronunciationTip: 'Reduce "was" a un sonido suave "uəz" antes de "sitting": "ai uəz SÍ-ting".',
      },
      {
        en: 'Light rain was falling, and students were walking quickly toward the bus stops.',
        es: 'Estaba cayendo una lluvia ligera, y los estudiantes estaban caminando rápido hacia las paradas.',
        pronunciationTip: 'En "walking" la "l" es muda (UÓ-king) y en "were" mantén el sonido corto "uér".',
      },
      {
        en: 'We were drinking green tea and talking honestly about my goals.',
        es: 'Estábamos tomando té verde y hablando con sinceridad sobre mis metas.',
        pronunciationTip: 'La "h" de "honestly" es totalmente muda: Ó-nest-li.',
      },
      {
        en: 'Elena was taking notes on a napkin and highlighting the strongest skills.',
        es: 'Elena estaba tomando notas en una servilleta y resaltando las habilidades más fuertes.',
        pronunciationTip: 'Pronuncia "highlighting" con "h" aspirada y "gh" muda: JÁI-lai-ting.',
      },
      {
        en: 'Around six o’clock, we were sketching a realistic study plan for technical interviews.',
        es: 'Alrededor de las seis en punto estábamos bosquejando un plan de estudio realista para entrevistas técnicas.',
        pronunciationTip: 'No agregues una "e" antes de "sk" en "sketching" ni antes de "st" en "study": SKÉ-ching, STÁ-di.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What was happening outside the cafe window at five o’clock?',
        questionEs: '¿Qué estaba pasando fuera de la ventana de la cafetería a las cinco en punto?',
        hintEs: 'Mira la segunda oración sobre el clima y los estudiantes.',
        sampleAnswer: 'Light rain was falling, and students were walking quickly toward the bus stops.',
        sampleAnswerEs: 'Estaba cayendo una lluvia ligera y los estudiantes estaban caminando rápido hacia las paradas de autobús.',
      },
      {
        id: 'q2',
        question: 'Why was the speaker feeling unsure about their resume?',
        questionEs: '¿Por qué se estaba sintiendo inseguro sobre su currículum?',
        hintEs: 'Revisa la quinta oración después de "because".',
        sampleAnswer: 'Because they only had academic projects on their resume.',
        sampleAnswerEs: 'Porque solo tenía proyectos académicos en su currículum.',
      },
      {
        id: 'q3',
        question: 'According to Elena, what three qualities do recruiters care about?',
        questionEs: 'Según Elena, ¿qué tres cualidades les importan a los reclutadores?',
        hintEs: 'Busca la séptima oración sobre los reclutadores.',
        sampleAnswer: 'Recruiters care about curiosity, clean teamwork, and clear communication in English.',
        sampleAnswerEs: 'A los reclutadores les importan la curiosidad, el buen trabajo en equipo y la comunicación clara en inglés.',
      },
      {
        id: 'q4',
        question: 'What were the speaker and Elena doing around six o’clock?',
        questionEs: '¿Qué estaban haciendo quien habla y Elena alrededor de las seis en punto?',
        hintEs: 'Lee la penúltima oración sobre el plan que estaban preparando.',
        sampleAnswer: 'They were sketching a realistic study plan for technical interviews this spring.',
        sampleAnswerEs: 'Estaban bosquejando un plan de estudio realista para las entrevistas técnicas de esta primavera.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Yesterday at ___ o’clock, I was ___ at ___.',
        instructionEs: 'Describe qué estabas haciendo a una hora exacta ayer usando "was + verbo-ing".',
        example: 'Yesterday at seven o’clock, I was practicing TypeScript exercises at my desk.',
        exampleEs: 'Ayer a las siete en punto estaba practicando ejercicios de TypeScript en mi escritorio.',
      },
      {
        id: 'p2',
        template: "While I was ___, my ___ were ___.",
        instructionEs: 'Usa "was + -ing" y "were + -ing" para describir dos acciones simultáneas en el pasado.',
        example: 'While I was reviewing Git commands, my teammates were preparing the presentation slides.',
        exampleEs: 'Mientras yo repasaba comandos de Git, mis compañeros estaban preparando las diapositivas de la presentación.',
      },
      {
        id: 'p3',
        template: 'At that moment, I was feeling ___ about ___.',
        instructionEs: 'Comparte cómo te estabas sintiendo respecto a una meta de estudios o carrera.',
        example: 'At that moment, I was feeling excited about applying for my first summer internship.',
        exampleEs: 'En ese momento me estaba sintiendo emocionado por postularme a mi primera pasantía de verano.',
      },
    ],
    speaking: {
      title: 'Setting a Scene in the Past',
      promptEs:
        "Describe en 100 segundos una conversación significativa o una tarde memorable con un mentor, profesor o amigo. Usa el pasado continuo (was/were + -ing) para situar la escena y describir acciones en curso.",
      promptEn:
        'Describe a meaningful conversation or memorable afternoon with a mentor, teacher, or friend for 100 seconds. Use Past Continuous (was/were + -ing) to set the scene and describe actions in progress.',
      durationSeconds: 100,
      guidingPoints: [
        'Time and place (At five o’clock, I was sitting...)',
        'Background atmosphere (weather, music, other people)',
        'What you and the other person were talking about',
        'How you were feeling by the end of the talk',
      ],
      guidingPointsEs: [
        'Hora y lugar (At five o’clock, I was sitting...)',
        'Ambiente de fondo (clima, música, otras personas)',
        'Sobre qué estaban hablando tú y la otra persona',
        'Cómo te estabas sintiendo al final de la charla',
      ],
    },
    grammar: {
      title: 'Past Continuous (was / were + -ing)',
      explanationEs:
        'El Past Continuous (was / were + verbo-ing) describe acciones que estaban en progreso en un momento específico del pasado o pinta el ambiente de fondo de una historia. Usa "was + -ing" con I/he/she/it y "were + -ing" con you/we/they.',
      examples: [
        {
          en: 'Yesterday at five o’clock, I was sitting at a quiet campus cafe.',
          es: 'Ayer a las cinco en punto estaba sentado en una cafetería tranquila del campus.',
        },
        {
          en: 'Students were walking quickly toward the bus stops.',
          es: 'Los estudiantes estaban caminando rápido hacia las paradas de autobús.',
        },
        {
          en: 'We were sketching a realistic study plan for technical interviews.',
          es: 'Estábamos bosquejando un plan de estudio realista para entrevistas técnicas.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Completa en Past Continuous: "At 6 PM yesterday, Elena and I ___ a study plan at the cafe."',
        promptEs: 'Completa en Past Continuous: "Ayer a las 6 p. m., Elena y yo ___ un plan de estudio en la cafetería."',
        options: ['was sketching', 'were sketching', 'are sketching', 'sketched'],
        answer: 'were sketching',
        feedbackEs:
          'Con un sujeto plural ("Elena and I" = we) y una acción en progreso a una hora exacta del pasado, usamos "were sketching".',
      },
    },
  },
  {
    dayId: 42,
    date: '2027-02-11',
    month: 2,
    week: 7,
    level: 'A2',
    category: 'everyday',
    title: 'Fixing Something Broken at Home',
    topicEs: 'Interrupciones en el pasado al contar historias',
    reading: {
      sentences: [
        {
          en: 'Last Saturday morning, my desk lamp stopped turning on right when I needed to finish my reading.',
          es: 'El sábado pasado por la mañana, mi lámpara de escritorio dejó de encenderse justo cuando necesitaba terminar mi lectura.',
        },
        {
          en: 'Instead of buying a new one immediately, I decided to repair the loose switch myself.',
          es: 'En lugar de comprar una nueva de inmediato, decidí reparar el interruptor flojo yo mismo.',
        },
        {
          en: 'While I was looking for a small screwdriver in the closet, a box of old cables fell onto my foot.',
          es: 'Mientras estaba buscando un destornillador pequeño en el armario, una caja de cables viejos me cayó en el pie.',
        },
        {
          en: 'I laughed at myself, picked up the cables, and spread a towel across the kitchen table.',
          es: 'Me reí de mí mismo, recogí los cables y extendí una toalla sobre la mesa de la cocina.',
        },
        {
          en: 'I unplugged the lamp carefully and opened the plastic base to check the tiny wires inside.',
          es: 'Desenchufé la lámpara con cuidado y abrí la base de plástico para revisar los cables diminutos del interior.',
        },
        {
          en: 'While I was tightening a metal screw, my roommate Mateo walked into the kitchen and offered to hold the flashlight.',
          es: 'Mientras estaba apretando un tornillo de metal, mi compañero de piso Mateo entró a la cocina y se ofreció a sostener la linterna.',
        },
        {
          en: 'We were watching a short repair tutorial on my phone when the screen suddenly went black because the battery died.',
          es: 'Estábamos viendo un tutorial corto de reparación en mi teléfono cuando la pantalla de repente se quedó negra porque se agotó la batería.',
        },
        {
          en: 'Luckily, we had already seen the final step, so I reconnected the copper wire and closed the cover.',
          es: 'Por suerte ya habíamos visto el paso final, así que reconecté el cable de cobre y cerré la tapa.',
        },
        {
          en: 'When I plugged the lamp back in and pressed the switch, the warm light turned on smoothly.',
          es: 'Cuando volví a enchufar la lámpara y presioné el interruptor, la luz cálida se encendió sin problemas.',
        },
      ],
      glossary: [
        {
          term: 'switch',
          translation: 'interruptor / apagador',
          pronunciation: 'suich',
          usage: 'Botón o palanca para encender o apagar una lámpara o dispositivo.',
        },
        {
          term: 'screwdriver',
          translation: 'destornillador / desarmador',
          pronunciation: 'SKRÚ-drai-ver',
          usage: 'Herramienta manual usada para apretar o aflojar tornillos.',
        },
        {
          term: 'unplugged',
          translation: 'desenchufó / desconectó de la corriente',
          pronunciation: 'an-PLÁGD',
          usage: 'Regla de oro antes de reparar cualquier aparato eléctrico; su opuesto es "plugged in".',
        },
        {
          term: 'tightening',
          translation: 'apretando / ajustando',
          pronunciation: 'TÁI-te-ning',
          usage: 'Del verbo "tighten" (apretar un tornillo o tuerca). La "gh" es muda.',
        },
        {
          term: 'flashlight',
          translation: 'linterna',
          pronunciation: 'FLÁSH-lait',
          usage: 'En inglés americano se dice "flashlight" (en británico es "torch").',
        },
        {
          term: 'copper wire',
          translation: 'cable de cobre',
          pronunciation: 'KÓ-per uáier',
          usage: 'Hilo metálico conductor dentro de los cables eléctricos.',
        },
      ],
    },
    shadowing: [
      {
        en: 'While I was looking for a small screwdriver, a box of old cables fell onto my foot.',
        es: 'Mientras estaba buscando un destornillador pequeño, una caja de cables viejos me cayó en el pie.',
        pronunciationTip: 'Pronuncia "while" con "w" suave (uáil) y haz una pausa ligera en la coma antes de la interrupción "fell".',
      },
      {
        en: 'I unplugged the lamp carefully and opened the plastic base.',
        es: 'Desenchufé la lámpara con cuidado y abrí la base de plástico.',
        pronunciationTip: '"Unplugged" termina en /d/ suave (an-PLÁGD), igual que "opened" (ÓU-pend).',
      },
      {
        en: 'While I was tightening a metal screw, my roommate walked into the kitchen.',
        es: 'Mientras estaba apretando un tornillo de metal, mi compañero de piso entró a la cocina.',
        pronunciationTip: 'En "tightening" ignora la "gh" (TÁI-te-ning) y en "walked" ignora la "l" (uókt).',
      },
      {
        en: 'We were watching a short tutorial when the screen suddenly went black.',
        es: 'Estábamos viendo un tutorial corto cuando la pantalla de repente se puso negra.',
        pronunciationTip: 'Marca el contraste de ritmo: "were watching" fluye largo, y "when the screen suddenly went black" suena ágil y sorpresivo.',
      },
      {
        en: 'When I plugged the lamp back in, the warm light turned on smoothly.',
        es: 'Cuando volví a enchufar la lámpara, la luz cálida se encendió sin problemas.',
        pronunciationTip: 'Enlaza el phrasal verb "turned on" como "térn-don" y suaviza la "th" de "smoothly" (SMÚD-li).',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What broke on Saturday morning, and what did the speaker decide to do?',
        questionEs: '¿Qué se dañó el sábado por la mañana y qué decidió hacer quien habla?',
        hintEs: 'Mira las dos primeras oraciones sobre la lámpara.',
        sampleAnswer: 'Their desk lamp stopped turning on, and they decided to repair the loose switch themselves.',
        sampleAnswerEs: 'Su lámpara de escritorio dejó de encenderse y decidió reparar el interruptor flojo por su cuenta.',
      },
      {
        id: 'q2',
        question: 'What happened while the speaker was looking for a screwdriver in the closet?',
        questionEs: '¿Qué pasó mientras estaba buscando un destornillador en el armario?',
        hintEs: 'Revisa la tercera oración para ver la interrupción.',
        sampleAnswer: 'A box of old cables fell onto their foot.',
        sampleAnswerEs: 'Una caja de cables viejos le cayó en el pie.',
      },
      {
        id: 'q3',
        question: 'How did Mateo help while the speaker was tightening a metal screw?',
        questionEs: '¿Cómo ayudó Mateo mientras estaba apretando un tornillo de metal?',
        hintEs: 'Busca el nombre de Mateo en la sexta oración.',
        sampleAnswer: 'Mateo walked into the kitchen and offered to hold the flashlight.',
        sampleAnswerEs: 'Mateo entró a la cocina y se ofreció a sostener la linterna.',
      },
      {
        id: 'q4',
        question: 'What interrupted the repair tutorial on the phone, and why was it still okay?',
        questionEs: '¿Qué interrumpió el tutorial de reparación en el teléfono y por qué aun así estuvo bien?',
        hintEs: 'Lee las oraciones siete y ocho sobre la pantalla y el paso final.',
        sampleAnswer: 'The phone screen went black because the battery died, but they had already seen the final step.',
        sampleAnswerEs: 'La pantalla del teléfono se quedó negra porque se agotó la batería, pero ya habían visto el paso final.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: "While I was ___, suddenly ___.",
        instructionEs: 'Combina "While + Past Continuous" con una interrupción en Past Simple.',
        example: 'While I was installing a Linux update, suddenly the power went out in my building.',
        exampleEs: 'Mientras estaba instalando una actualización de Linux, de repente se fue la luz en mi edificio.',
      },
      {
        id: 'p2',
        template: "I was ___ when my ___ ___.",
        instructionEs: 'Usa "Past Continuous + when + Past Simple" para narrar una interrupción cotidiana.',
        example: 'I was assembling my new desk chair when my neighbor knocked on the door.',
        exampleEs: 'Estaba armando mi nueva silla de escritorio cuando mi vecino tocó la puerta.',
      },
      {
        id: 'p3',
        template: "When I finally ___, it ___.",
        instructionEs: 'Cuenta el resultado final de algo que reparaste en casa o en tu equipo.',
        example: 'When I finally replaced the keyboard battery, it connected immediately.',
        exampleEs: 'Cuando por fin reemplacé la batería del teclado, se conectó de inmediato.',
      },
    ],
    speaking: {
      title: 'A Story with Interruptions',
      promptEs:
        "Cuenta en 100 segundos una historia sobre una ocasión en que reparaste algo en casa (o trabajaste en una tarea) y sufriste pequeñas interrupciones. Combina el pasado continuo y el pasado simple con \"while\" y \"when\".",
      promptEn:
        'Tell a 100-second story about a time you fixed something broken at home (or worked on a task) and experienced small interruptions. Combine Past Continuous and Past Simple with "while" and "when".',
      durationSeconds: 100,
      guidingPoints: [
        'What broke and why you decided to fix it',
        'First interruption using "While I was..., ... happened"',
        'Second interruption using "We were ... when..."',
        'How the repair ended and how you felt',
      ],
      guidingPointsEs: [
        'Qué se rompió y por qué decidiste repararlo',
        'Primera interrupción usando "While I was..., ... happened"',
        'Segunda interrupción usando "We were ... when..."',
        'Cómo terminó la reparación y cómo te sentiste',
      ],
    },
    grammar: {
      title: 'Past Continuous + Past Simple con when / while',
      explanationEs:
        'Para contar historias con interrupciones combinamos dos tiempos: el Past Continuous (was/were + -ing) muestra la acción larga que ya estaba ocurriendo, y el Past Simple muestra la acción corta que la interrumpe. Usualmente "while" acompaña la acción larga (While I was tightening...) y "when" introduce la interrupción corta (...when the screen went black).',
      examples: [
        {
          en: 'While I was looking for a screwdriver, a box fell onto my foot.',
          es: 'Mientras estaba buscando un destornillador, una caja me cayó en el pie.',
        },
        {
          en: 'While I was tightening a screw, Mateo walked into the kitchen.',
          es: 'Mientras estaba apretando un tornillo, Mateo entró a la cocina.',
        },
        {
          en: 'We were watching a tutorial when the screen suddenly went black.',
          es: 'Estábamos viendo un tutorial cuando la pantalla de repente se puso negra.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa la interrupción en Past Simple: "We were watching a repair video when the phone screen suddenly ___ (go) black."',
        promptEs: 'Completa la interrupción en Past Simple: "Estábamos viendo un video de reparación cuando la pantalla del teléfono de repente ___ (ponerse) negra."',
        answer: 'went',
        acceptedAnswers: ['went'],
        feedbackEs:
          'La acción corta que interrumpe el Past Continuous ("were watching") va en Past Simple: el pasado de "go" es "went".',
      },
    },
  },
  {
    dayId: 43,
    date: '2027-02-12',
    month: 2,
    week: 7,
    level: 'A2',
    category: 'software',
    title: 'Comparing Two JavaScript Frameworks',
    topicEs: 'Comparar herramientas y frameworks técnicos',
    reading: {
      sentences: [
        {
          en: 'This week, our university web team compared React and Vue before starting our new student portal.',
          es: 'Esta semana, nuestro equipo web universitario comparó React y Vue antes de comenzar nuestro nuevo portal estudiantil.',
        },
        {
          en: 'Both frameworks are modern and reliable, so we built a tiny prototype in each one to test them fairly.',
          es: 'Ambos frameworks son modernos y confiables, así que construimos un pequeño prototipo en cada uno para probarlos de forma justa.',
        },
        {
          en: 'In our first test, Vue felt simpler than React for beginners because its template syntax looks closer to plain HTML.',
          es: 'En nuestra primera prueba, Vue se sintió más simple que React para principiantes porque su sintaxis de plantillas se parece más al HTML puro.',
        },
        {
          en: 'The official Vue guide was also clearer and faster to read during our first two hours of setup.',
          es: 'La guía oficial de Vue también fue más clara y más rápida de leer durante nuestras primeras dos horas de configuración.',
        },
        {
          en: 'However, React had a bigger ecosystem and far more third-party libraries for charts and complex tables.',
          es: 'Sin embargo, React tenía un ecosistema más grande y muchas más librerías de terceros para gráficos y tablas complejas.',
        },
        {
          en: 'We also noticed that React was more popular in local internship job postings than Vue.',
          es: 'También notamos que React era más popular en las ofertas locales de pasantías que Vue.',
        },
        {
          en: 'For managing complex application state, React felt more flexible, though its initial configuration was slightly harder for new teammates.',
          es: 'Para gestionar estados complejos de la aplicación, React parecía más flexible, aunque su configuración inicial fue ligeramente más difícil para compañeros nuevos.',
        },
        {
          en: 'Our bundle size was smaller with Vue, yet both prototypes loaded quickly on older campus laptops.',
          es: 'Nuestro tamaño de paquete fue más pequeño con Vue, pero ambos prototipos cargaron rápido en laptops antiguas del campus.',
        },
        {
          en: 'In the end, we chose React because learning it seemed more valuable for our upcoming technical interviews.',
          es: 'Al final elegimos React porque aprenderlo parecía más valioso para nuestras próximas entrevistas técnicas.',
        },
      ],
      glossary: [
        {
          term: 'reliable',
          translation: 'confiable / estable',
          pronunciation: 'ri-LÁI-a-bol',
          usage: 'Adjetivo clave para evaluar software, servidores o herramientas que fallan poco.',
        },
        {
          term: 'prototype',
          translation: 'prototipo',
          pronunciation: 'PRÓU-to-taip',
          usage: 'Versión pequeña y rápida de una app hecha para probar una idea o tecnología.',
        },
        {
          term: 'ecosystem',
          translation: 'ecosistema (herramientas, comunidad y paquetes)',
          pronunciation: 'Í-kou-sis-tem',
          usage: 'En desarrollo de software describe todo el conjunto de librerías, plugins y soporte alrededor de una herramienta.',
        },
        {
          term: 'third-party libraries',
          translation: 'librerías de terceros',
          pronunciation: 'zerd PÁR-ti LÁI-bre-riz',
          usage: 'Paquetes externos creados por la comunidad que instalas para no reinventar todo.',
        },
        {
          term: 'application state',
          translation: 'estado de la aplicación',
          pronunciation: '/ˌæplɪˈkeɪʃən steɪt/',
          usage: 'Datos que describen la situación de la aplicación en un momento dado, como la vista abierta o las opciones seleccionadas.',
        },
        {
          term: 'bundle size',
          translation: 'tamaño del paquete compilado',
          pronunciation: 'BÁN-dol saiz',
          usage: 'Peso total del JavaScript y CSS que el navegador descarga al abrir tu sitio.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Vue felt simpler than React for beginners because its syntax looks closer to plain HTML.',
        es: 'Vue se sintió más simple que React para principiantes porque su sintaxis se parece más al HTML puro.',
        pronunciationTip: 'En "than" pronuncia una vocal corta y relajada (/ðən/, dan), nunca fuerte como "then".',
      },
      {
        en: 'React had a bigger ecosystem and far more third-party libraries.',
        es: 'React tenía un ecosistema más grande y muchas más librerías de terceros.',
        pronunciationTip: 'Acentúa "bigger" (BÍ-ger) y "libraries" en la primera sílaba (LÁI-bre-riz).',
      },
      {
        en: 'React was more popular in local internship job postings than Vue.',
        es: 'React era más popular en las ofertas locales de pasantías que Vue.',
        pronunciationTip: 'En "popular" acentúa la primera sílaba (PÓ-piu-lar) y une "more popular" con fluidez.',
      },
      {
        en: 'React felt more flexible, though its initial configuration was slightly harder.',
        es: 'React parecía más flexible, aunque su configuración inicial fue ligeramente más difícil.',
        pronunciationTip: 'En "though" la "gh" es muda (dóu) y en "slightly" también (SLÁIT-li).',
      },
      {
        en: 'Learning it seemed more valuable for our upcoming technical interviews.',
        es: 'Aprenderlo parecía más valioso para nuestras próximas entrevistas técnicas.',
        pronunciationTip: '"Seemed" termina en sonido /d/ (símd) y "valuable" suena en tres sílabas: VÁL-iu-bol.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'How did the team test React and Vue fairly before choosing one?',
        questionEs: '¿Cómo probó el equipo React y Vue de forma justa antes de elegir uno?',
        hintEs: 'Mira la segunda oración sobre lo que construyeron.',
        sampleAnswer: 'They built a tiny prototype in each framework.',
        sampleAnswerEs: 'Construyeron un pequeño prototipo en cada framework.',
      },
      {
        id: 'q2',
        question: 'Why did Vue feel simpler than React for beginners?',
        questionEs: '¿Por qué Vue se sintió más simple que React para principiantes?',
        hintEs: 'Revisa la tercera oración sobre su sintaxis de plantillas.',
        sampleAnswer: 'Because its template syntax looks closer to plain HTML.',
        sampleAnswerEs: 'Porque su sintaxis de plantillas se parece más al HTML puro.',
      },
      {
        id: 'q3',
        question: 'What advantages did React have according to the team’s comparison?',
        questionEs: '¿Qué ventajas tenía React según la comparación del equipo?',
        hintEs: 'Mira las oraciones cinco, seis y siete sobre ecosistema, ofertas y flexibilidad.',
        sampleAnswer: 'React had a bigger ecosystem, more third-party libraries, more popularity in local internship postings, and felt more flexible for managing complex application state.',
        sampleAnswerEs: 'React tenía un ecosistema más grande, más librerías de terceros, mayor popularidad en ofertas locales de pasantías y parecía más flexible para gestionar estados complejos de la aplicación.',
      },
      {
        id: 'q4',
        question: 'Why did the team finally choose React for the student portal?',
        questionEs: '¿Por qué eligió finalmente el equipo React para el portal estudiantil?',
        hintEs: 'Lee la última oración del texto.',
        sampleAnswer: 'Because learning React seemed more valuable for their upcoming technical interviews.',
        sampleAnswerEs: 'Porque aprender React parecía más valioso para sus próximas entrevistas técnicas.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'For my projects, ___ is ___ than ___ because ___.',
        instructionEs: 'Usa un comparativo corto, como "faster" o "simpler", para comparar dos herramientas o lenguajes que conozcas. Explica la razón.',
        example: 'For my projects, Python is simpler than Java because it needs less boilerplate code.',
        exampleEs: 'Para mis proyectos, Python es más simple que Java porque necesita menos código repetitivo.',
      },
      {
        id: 'p2',
        template: 'In my opinion, ___ is more ___ than ___ for beginners.',
        instructionEs: 'Usa un comparativo largo (more + adjetivo + than) para dar tu criterio técnico.',
        example: 'In my opinion, VS Code is more comfortable than Vim for beginners.',
        exampleEs: 'En mi opinión, VS Code es más cómodo que Vim para principiantes.',
      },
      {
        id: 'p3',
        template: "Although ___ is easier to ___, ___ is more useful for ___.",
        instructionEs: 'Practica una comparación equilibrada mostrando ventajas de ambas opciones.',
        example: 'Although SQLite is easier to set up, PostgreSQL is more useful for production apps.',
        exampleEs: 'Aunque SQLite es más fácil de configurar, PostgreSQL es más útil para aplicaciones en producción.',
      },
    ],
    speaking: {
      title: 'Comparing Two Tech Tools',
      promptEs:
        "Compara durante 100 segundos dos herramientas tecnológicas, lenguajes o frameworks que conozcas (por ejemplo, Python y JavaScript, Linux y Windows o React y Vue). Usa tanto comparativos cortos (-er than) como largos (more ... than).",
      promptEn:
        'Compare two tech tools, languages, or frameworks you know for 100 seconds (for example: Python vs JavaScript, Linux vs Windows, or React vs Vue). Use both short comparatives (-er than) and long comparatives (more ... than).',
      durationSeconds: 100,
      guidingPoints: [
        'Which two tools you are comparing and why',
        'Two short comparatives (faster, simpler, bigger, smaller)',
        'Two long comparatives (more popular, more flexible, more useful)',
        'Which one you prefer right now and your main reason',
      ],
      guidingPointsEs: [
        'Qué dos herramientas estás comparando y por qué',
        'Dos comparativos cortos (faster, simpler, bigger, smaller)',
        'Dos comparativos largos (more popular, more flexible, more useful)',
        'Cuál prefieres ahora mismo y tu razón principal',
      ],
    },
    grammar: {
      title: 'Comparativos (-er than / more ... than)',
      explanationEs:
        'Para comparar dos cosas en inglés: con adjetivos cortos (1 sílaba o 2 terminados en "-y") agregamos "-er" (fast → faster, big → bigger, easy → easier). Con la mayoría de los adjetivos de dos sílabas y con los de tres o más usamos "more + adjetivo" (more popular, more flexible, more valuable). Para introducir aquello con lo que comparamos, usamos "than" (que), no "that".',
      examples: [
        {
          en: 'Vue felt simpler than React for beginners.',
          es: 'Vue se sintió más simple que React para principiantes.',
        },
        {
          en: 'React had a bigger ecosystem and a wider library selection.',
          es: 'React tenía un ecosistema más grande y una selección más amplia de librerías.',
        },
        {
          en: 'React was more popular in local internship postings than Vue.',
          es: 'React era más popular en las ofertas locales de pasantías que Vue.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: "Elige el comparativo de “safe” formado con el sufijo -r y seguido de “than”: \"For large projects, TypeScript is ___ JavaScript.\"",
        promptEs: "Elige el comparativo de “safe” formado con el sufijo -r y seguido de “than”: \"Para proyectos grandes, TypeScript es ___ JavaScript.\"",
        options: ['more safe than', 'safer that', 'safer than', 'more safer than'],
        answer: 'safer than',
        feedbackEs:
          '"Safe" es un adjetivo corto de una sílaba, así que forma el comparativo con "-r" ("safer") seguido de "than". Nunca combines "more" + "-er".',
      },
    },
  },
  {
    dayId: 44,
    date: '2027-02-13',
    month: 2,
    week: 7,
    level: 'A2',
    category: 'everyday',
    title: 'Choosing a Better Laptop',
    topicEs: 'Elegir la mejor opción usando superlativos',
    reading: {
      sentences: [
        {
          en: 'After saving money for ten months, I finally went shopping for a new laptop for university.',
          es: 'Después de ahorrar dinero durante diez meses, por fin fui a comprar una nueva laptop para la universidad.',
        },
        {
          en: 'My old computer was the slowest device in our lab, and its fan sounded like a small airplane.',
          es: 'Mi computadora vieja era el dispositivo más lento de nuestro laboratorio, y su ventilador sonaba como un pequeño avión.',
        },
        {
          en: 'At the electronics store, I tested three solid models within my student budget.',
          es: 'En la tienda de electrónica probé tres modelos sólidos dentro de mi presupuesto estudiantil.',
        },
        {
          en: 'The first laptop was the lightest option on the table, so carrying it in a backpack felt effortless.',
          es: 'La primera laptop era la opción más liviana de la mesa, así que llevarla en una mochila se sentía sin esfuerzo.',
        },
        {
          en: 'The second model had the brightest screen and the most comfortable keyboard for typing long essays and code.',
          es: 'El segundo modelo tenía la pantalla más brillante y el teclado más cómodo para escribir ensayos largos y código.',
        },
        {
          en: 'Meanwhile, the third machine was the most powerful of the three, with sixteen gigabytes of memory and fast storage.',
          es: 'Mientras tanto, la tercera máquina era la más potente de las tres, con dieciséis gigabytes de memoria y almacenamiento rápido.',
        },
        {
          en: 'Unfortunately, it was also the heaviest and the most expensive model in that section.',
          es: 'Desafortunadamente, también era el modelo más pesado y más caro de esa sección.',
        },
        {
          en: 'Battery life was the most important factor for me because the power outlets on campus are always in use.',
          es: 'La duración de la batería era el factor más importante para mí porque los tomacorrientes del campus siempre están ocupados.',
        },
        {
          en: 'In the end, I bought the second laptop because it offered the best balance of speed, battery, and price.',
          es: 'Al final compré la segunda laptop porque ofrecía el mejor equilibrio entre velocidad, batería y precio.',
        },
      ],
      glossary: [
        {
          term: 'fan',
          translation: 'ventilador (interno de la computadora)',
          pronunciation: 'fan',
          usage: 'Pieza que enfría el procesador; suele hacer ruido cuando corres programas pesados.',
        },
        {
          term: 'effortless',
          translation: 'sin esfuerzo / muy fácil',
          pronunciation: 'É-fort-les',
          usage: 'El sufijo "-less" significa "sin"; ideal para describir algo liviano o cómodo.',
        },
        {
          term: 'storage',
          translation: 'almacenamiento (disco SSD/HDD)',
          pronunciation: 'STÓ-ridy',
          usage: 'Espacio donde guardas archivos, proyectos y sistema operativo.',
        },
        {
          term: 'outlets',
          translation: 'tomacorrientes / enchufes de pared',
          pronunciation: 'ÁUT-lets',
          usage: 'Puntos eléctricos donde conectas tu cargador en la universidad o una cafetería.',
        },
        {
          term: 'balance',
          translation: 'equilibrio / balance',
          pronunciation: 'BÁ-lans',
          usage: 'Combinación adecuada entre dos o más factores, como precio y rendimiento.',
        },
      ],
    },
    shadowing: [
      {
        en: 'My old computer was the slowest device in our lab.',
        es: 'Mi computadora vieja era el dispositivo más lento de nuestro laboratorio.',
        pronunciationTip: 'No olvides "the" antes de todo superlativo: "de SLÓU-est di-VÁIS".',
      },
      {
        en: 'The first laptop was the lightest option on the table.',
        es: 'La primera laptop era la opción más liviana de la mesa.',
        pronunciationTip: 'En "lightest" la "gh" es muda (LÁI-test) y marca bien la "t" final.',
      },
      {
        en: 'The second model had the brightest screen and the most comfortable keyboard.',
        es: 'El segundo modelo tenía la pantalla más brillante y el teclado más cómodo.',
        pronunciationTip: 'Pronuncia "comfortable" en tres sílabas naturales: KÁMF-ter-bol, no "com-for-ta-ble".',
      },
      {
        en: 'Battery life was the most important factor for me.',
        es: 'La duración de la batería era el factor más importante para mí.',
        pronunciationTip: 'Pronuncia "battery" rápido en dos o tres sílabas suaves (BÁ-te-ri) y enfatiza "most important".',
      },
      {
        en: 'It offered the best balance of speed, battery, and price.',
        es: 'Ofrecía el mejor equilibrio entre velocidad, batería y precio.',
        pronunciationTip: '"Best" es el superlativo irregular de "good"; enlaza "offered the best" con suavidad.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'How long did the speaker save money before buying a new laptop?',
        questionEs: '¿Durante cuánto tiempo ahorró dinero antes de comprar una nueva laptop?',
        hintEs: 'Mira la primera oración para encontrar el tiempo.',
        sampleAnswer: 'The speaker saved money for ten months.',
        sampleAnswerEs: 'Ahorró dinero durante diez meses.',
      },
      {
        id: 'q2',
        question: 'What were the strengths and drawbacks of the third laptop model?',
        questionEs: '¿Cuáles eran los puntos fuertes y las desventajas del tercer modelo de laptop?',
        hintEs: 'Revisa las oraciones seis y siete sobre potencia, peso y precio.',
        sampleAnswer: 'It was the most powerful with 16 GB of memory and fast storage, but it was also the heaviest and most expensive.',
        sampleAnswerEs: 'Era la más potente, con 16 GB de memoria y almacenamiento rápido, pero también era la más pesada y la más cara.',
      },
      {
        id: 'q3',
        question: 'Why was battery life the most important factor for the speaker?',
        questionEs: '¿Por qué la duración de la batería era el factor más importante para quien habla?',
        hintEs: 'Busca la octava oración después de "because".',
        sampleAnswer: 'Because the power outlets on campus are always in use.',
        sampleAnswerEs: 'Porque los tomacorrientes del campus siempre están ocupados.',
      },
      {
        id: 'q4',
        question: 'Which laptop did the speaker buy, and why?',
        questionEs: '¿Qué laptop compró y por qué?',
        hintEs: 'Lee la última oración del texto.',
        sampleAnswer: 'They bought the second laptop because it offered the best balance of speed, battery, and price.',
        sampleAnswerEs: 'Compró la segunda laptop porque ofrecía el mejor equilibrio entre velocidad, batería y precio.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'For studying software engineering, the most important laptop feature is ___ because ___.',
        instructionEs: 'Usa un superlativo largo ("the most + adjetivo") para expresar tu prioridad.',
        example: 'For studying software engineering, the most important laptop feature is RAM memory because Docker containers use a lot of it.',
        exampleEs: 'Para estudiar ingeniería de software, la característica más importante de una laptop es la memoria RAM porque los contenedores de Docker usan mucha.',
      },
      {
        id: 'p2',
        template: 'The ___ device I own is ___.',
        instructionEs: 'Usa un superlativo corto, como "fastest", "lightest" o "cheapest", para describir un dispositivo que tienes.',
        example: 'The lightest device I own is my e-reader, which I carry everywhere.',
        exampleEs: 'El dispositivo más liviano que tengo es mi lector electrónico, que llevo a todas partes.',
      },
      {
        id: 'p3',
        template: 'The best purchase I made last year was ___ because ___.',
        instructionEs: 'Usa el superlativo irregular "the best" para recomendar algo que compraste.',
        example: 'The best purchase I made last year was a mechanical keyboard because typing feels much nicer.',
        exampleEs: 'La mejor compra que hice el año pasado fue un teclado mecánico porque escribir se siente mucho mejor.',
      },
    ],
    speaking: {
      title: 'Recommending the Best Option',
      promptEs:
        "Habla durante 100 segundos sobre cómo eliges el mejor portátil, teléfono o lugar de estudio entre tres opciones. Usa superlativos cortos (the lightest, the fastest), superlativos largos (the most important, the most comfortable) y \"the best\".",
      promptEn:
        'Speak for 100 seconds about how you choose the best laptop, phone, or study spot among three options. Use short superlatives (the lightest, the fastest), long superlatives (the most important, the most comfortable), and "the best".',
      durationSeconds: 100,
      guidingPoints: [
        'What item you were comparing and why you needed it',
        'One superlative about Option A (e.g., the lightest or cheapest)',
        'One superlative about Option B (e.g., the most powerful or expensive)',
        'Your final pick and why it is the best balance for you',
      ],
      guidingPointsEs: [
        'Qué artículo estabas comparando y por qué lo necesitabas',
        'Un superlativo sobre la Opción A (por ejemplo, la más liviana o más barata)',
        'Un superlativo sobre la Opción B (por ejemplo, la más potente o más cara)',
        'Tu elección final y por qué ofrece el mejor equilibrio para ti',
      ],
    },
    grammar: {
      title: 'Superlativos (the -est / the most ...)',
      explanationEs:
        'Usamos superlativos para destacar la opción que más destaca por una cualidad dentro de un grupo. Con adjetivos cortos agregamos "the + -est" (the slowest, the lightest, the heaviest); con adjetivos largos usamos "the most + adjetivo" (the most comfortable, the most powerful, the most important). Recuerda dos irregulares clave: good → the best, bad → the worst.',
      examples: [
        {
          en: 'The first laptop was the lightest option on the table.',
          es: 'La primera laptop era la opción más liviana de la mesa.',
        },
        {
          en: 'Battery life was the most important factor for me.',
          es: 'La duración de la batería era el factor más importante para mí.',
        },
        {
          en: 'It offered the best balance of speed, battery, and price.',
          es: 'Ofrecía el mejor equilibrio entre velocidad, batería y precio.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Completa la oración con el superlativo correcto: "That model had ___ keyboard in the entire store."',
        promptEs: 'Completa la oración con el superlativo correcto: "Ese modelo tenía ___ teclado de toda la tienda."',
        options: [
          'the comfortablest',
          'more comfortable',
          'the most comfortable',
          'most comfortable',
        ],
        answer: 'the most comfortable',
        feedbackEs:
          '"Comfortable" es un adjetivo largo, así que para este superlativo usamos "the most": "the most comfortable".',
      },
    },
  },
  {
    dayId: 45,
    date: '2027-02-14',
    month: 2,
    week: 7,
    level: 'A2',
    category: 'software',
    title: 'Planning Our Sprint Backlog',
    topicEs: 'Hablar de planes concretos para el sprint',
    reading: {
      sentences: [
        {
          en: 'Next Monday, our team is going to start Sprint Four for our campus study-tracker application.',
          es: 'El próximo lunes, nuestro equipo va a comenzar el Sprint Cuatro para nuestra aplicación universitaria de seguimiento de estudio.',
        },
        {
          en: 'This morning, we met for thirty minutes to organize our sprint backlog and assign realistic tickets.',
          es: 'Esta mañana nos reunimos durante treinta minutos para organizar nuestro backlog del sprint y asignar tareas que podamos completar.',
        },
        {
          en: 'I am going to build the weekly progress chart so students can see their study streaks visually.',
          es: 'Voy a construir el gráfico de progreso semanal para que los estudiantes puedan ver sus rachas de estudio visualmente.',
        },
        {
          en: 'My teammate Carla is going to design the empty states and improve the mobile navigation bar.',
          es: 'Mi compañera Carla va a diseñar los estados vacíos y mejorar la barra de navegación móvil.',
        },
        {
          en: 'Diego and Luis are going to optimize the database queries because the history page still loads slowly.',
          es: 'Diego y Luis van a optimizar las consultas de la base de datos porque la página de historial todavía carga lento.',
        },
        {
          en: 'We are not going to add social features in this sprint because our deadline is only two weeks away.',
          es: 'No vamos a agregar funciones sociales en este sprint porque nuestra fecha límite está a solo dos semanas.',
        },
        {
          en: 'Instead, we are going to focus on stability, automated tests, and clear feedback for users.',
          es: 'En cambio, nos vamos a enfocar en la estabilidad, pruebas automatizadas y mensajes claros para los usuarios.',
        },
        {
          en: 'On Wednesday afternoon, we are going to run a mid-sprint check to catch blockers early.',
          es: 'El miércoles por la tarde vamos a hacer una revisión a mitad de sprint para detectar bloqueos temprano.',
        },
        {
          en: 'At the end of the sprint, we are going to deploy a live demo and invite five classmates to test it.',
          es: 'Al final del sprint vamos a desplegar una demostración en vivo e invitar a cinco compañeros a probarla.',
        },
      ],
      glossary: [
        {
          term: 'sprint backlog',
          translation: 'lista de tareas del sprint',
          pronunciation: 'sprint BÁK-log',
          usage: 'Conjunto priorizado de tareas que un equipo se compromete a completar durante un sprint.',
        },
        {
          term: 'tickets',
          translation: 'tareas / incidencias registradas (en Jira, Linear o GitHub Issues)',
          pronunciation: 'TÍ-kets',
          usage: 'Cada unidad concreta de trabajo asignada a un desarrollador.',
        },
        {
          term: 'streaks',
          translation: 'rachas (días consecutivos)',
          pronunciation: 'striks',
          usage: 'Número de días seguidos cumpliendo un hábito de estudio o programación.',
        },
        {
          term: 'empty states',
          translation: 'estados vacíos (pantallas sin datos todavía)',
          pronunciation: 'ÉMP-ti stéits',
          usage: 'Diseño útil que aparece cuando un usuario aún no tiene registros creados.',
        },
        {
          term: 'queries',
          translation: 'consultas (a base de datos)',
          pronunciation: 'KUÍ-riz',
          usage: 'Peticiones SQL o NoSQL para leer o filtrar información almacenada.',
        },
        {
          term: 'deploy',
          translation: 'desplegar / publicar en producción o pruebas',
          pronunciation: 'di-PLÓI',
          usage: 'Subir una aplicación a un servidor real para que los usuarios puedan usarla.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Next Monday, our team is going to start Sprint Four.',
        es: 'El próximo lunes, nuestro equipo va a comenzar el Sprint Cuatro.',
        pronunciationTip: 'En inglés hablado natural, "going to" suele sonar fluido y compacto antes de otro verbo; primero domínalo claro: GÓU-ing tu.',
      },
      {
        en: 'I am going to build the weekly progress chart so students can see their study streaks.',
        es: 'Voy a construir el gráfico de progreso semanal para que los estudiantes puedan ver sus rachas de estudio.',
        pronunciationTip: 'Marca la "i" larga en "weekly" y "streaks" (UÍK-li, striks), y corta en "build" (bild).',
      },
      {
        en: 'Diego and Luis are going to optimize the database queries.',
        es: 'Diego y Luis van a optimizar las consultas de la base de datos.',
        pronunciationTip: 'Pronuncia "optimize" acentuando la primera sílaba (ÓP-ti-maiz) y "queries" como KUÍ-riz.',
      },
      {
        en: 'We are not going to add social features in this sprint.',
        es: 'No vamos a agregar funciones sociales en este sprint.',
        pronunciationTip: 'Pronuncia "features" como FÍ-churz y evita decir "es-print": empieza directo en /s/: sprint.',
      },
      {
        en: 'At the end of the sprint, we are going to deploy a live demo.',
        es: 'Al final del sprint vamos a desplegar una demostración en vivo.',
        pronunciationTip: 'En "live demo", "live" como adjetivo se pronuncia LÁIV (en vivo), no "liv".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What feature is the speaker going to build during Sprint Four?',
        questionEs: '¿Qué funcionalidad va a desarrollar quien habla durante el Sprint Cuatro?',
        hintEs: 'Mira la tercera oración sobre el gráfico y las rachas.',
        sampleAnswer: 'The speaker is going to build the weekly progress chart so students can see their study streaks.',
        sampleAnswerEs: 'Va a construir el gráfico de progreso semanal para que los estudiantes puedan ver sus rachas de estudio.',
      },
      {
        id: 'q2',
        question: 'Why are Diego and Luis going to optimize the database queries?',
        questionEs: '¿Por qué Diego y Luis van a optimizar las consultas de la base de datos?',
        hintEs: 'Revisa la quinta oración después de "because".',
        sampleAnswer: 'Because the history page still loads slowly.',
        sampleAnswerEs: 'Porque la página de historial todavía carga lento.',
      },
      {
        id: 'q3',
        question: 'What is the team NOT going to add in this sprint, and why?',
        questionEs: '¿Qué NO va a agregar el equipo en este sprint y por qué?',
        hintEs: 'Lee la sexta oración sobre las funciones sociales y el plazo.',
        sampleAnswer: 'They are not going to add social features because their deadline is only two weeks away.',
        sampleAnswerEs: 'No van a agregar funciones sociales porque su fecha límite está a solo dos semanas.',
      },
      {
        id: 'q4',
        question: 'What is the team going to do at the end of the sprint?',
        questionEs: '¿Qué va a hacer el equipo al final del sprint?',
        hintEs: 'Fíjate en la última oración del texto.',
        sampleAnswer: 'They are going to deploy a live demo and invite five classmates to test it.',
        sampleAnswerEs: 'Van a desplegar una demostración en vivo e invitar a cinco compañeros a probarla.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Next week, I am going to build ___ for my ___.',
        instructionEs: 'Usa "am going to + verbo base" para expresar un plan concreto de programación o estudio.',
        example: 'Next week, I am going to build a REST endpoint for my personal budget tracker.',
        exampleEs: 'La próxima semana voy a construir un endpoint REST para mi rastreador personal de presupuesto.',
      },
      {
        id: 'p2',
        template: 'I am not going to ___ this week because ___.',
        instructionEs: 'Practica la forma negativa de "be going to" para definir qué dejarás fuera de alcance.',
        example: 'I am not going to redesign the logo this week because I need to finish the unit tests first.',
        exampleEs: 'No voy a rediseñar el logotipo esta semana porque primero necesito terminar las pruebas unitarias.',
      },
      {
        id: 'p3',
        template: 'At the end of the month, I am going to ___.',
        instructionEs: 'Comparte una meta realista para fin de mes. Si hablas de tu equipo, puedes usar "my team is going to".',
        example: 'At the end of the month, I am going to deploy my portfolio site on Vercel.',
        exampleEs: 'A finales de mes voy a desplegar mi sitio de portafolio en Vercel.',
      },
    ],
    speaking: {
      title: 'Presenting Our Sprint Plan',
      promptEs:
        "Presenta en 100 segundos un plan de sprint (o un plan personal de estudio de dos semanas) usando \"be going to\" en afirmativo y en negativo. Explica qué vas a construir, qué no vas a incluir todavía y cómo vas a probarlo o desplegarlo.",
      promptEn:
        'Present a 100-second sprint plan (or personal two-week study plan) using "be going to" in both affirmative and negative forms. Explain what you are going to build, what you are not going to include yet, and how you are going to test or deploy it.',
      durationSeconds: 100,
      guidingPoints: [
        'Main goal of your next two-week sprint',
        'Two concrete tasks you (or teammates) are going to build',
        'One thing you are NOT going to do yet and why',
        'How you are going to test or demo the final work',
      ],
      guidingPointsEs: [
        'Meta principal de tu próximo sprint de dos semanas',
        'Dos tareas concretas que tú (o tus compañeros) van a construir',
        'Una cosa que NO vas a hacer todavía y por qué',
        'Cómo vas a probar o demostrar el trabajo final',
      ],
    },
    grammar: {
      title: 'Futuro con be going to (planes e intenciones)',
      explanationEs:
        'Usamos "am / is / are + going to + verbo base" para hablar de planes concretos e intenciones que ya decidimos antes de hablar (como las tareas de un sprint). En negativo solo agregamos "not" después del verbo to be ("We are not going to add...").',
      examples: [
        {
          en: 'I am going to build the weekly progress chart.',
          es: 'Voy a construir el gráfico de progreso semanal.',
        },
        {
          en: 'Diego and Luis are going to optimize the database queries.',
          es: 'Diego y Luis van a optimizar las consultas de la base de datos.',
        },
        {
          en: 'We are not going to add social features in this sprint.',
          es: 'No vamos a agregar funciones sociales en este sprint.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa el plan futuro con "be going to": "Next Monday, Carla ___ (design) the empty states for the mobile app."',
        promptEs: 'Completa el plan futuro con "be going to": "El próximo lunes, Carla ___ (diseñar) los estados vacíos para la aplicación móvil."',
        answer: 'is going to design',
        acceptedAnswers: ['is going to design', "'s going to design"],
        feedbackEs:
          'Con sujeto singular ("Carla" = she), la estructura completa es "is going to" + verbo en forma base ("design").',
      },
    },
  },
]
