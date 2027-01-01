import type { DayLesson } from '../types/curriculum'

export const week2Lessons: DayLesson[] = [
  {
    dayId: 8,
    date: '2027-01-08',
    month: 1,
    week: 2,
    level: 'A1',
    category: 'everyday',
    title: 'My Commute to University',
    topicEs: 'El trayecto diario a la universidad',
    reading: {
      sentences: [
        {
          en: 'My commute to university takes about thirty-five minutes each way.',
          es: 'Mi trayecto a la universidad dura unos treinta y cinco minutos, tanto de ida como de vuelta.',
        },
        {
          en: 'On Mondays and Wednesdays, I leave home at seven fifteen in the morning.',
          es: 'Los lunes y miércoles salgo de casa a las siete y cuarto de la mañana.',
        },
        {
          en: 'I walk five minutes to the bus stop and wait with other students.',
          es: 'Camino cinco minutos hasta la parada de autobús y espero con otros estudiantes.',
        },
        {
          en: 'The bus is usually full at rush hour, so I stand near the window.',
          es: 'El autobús normalmente está lleno en hora pico, así que voy de pie cerca de la ventana.',
        },
        {
          en: 'During the ride, I put on my headphones and listen to short English podcasts.',
          es: 'Durante el viaje me pongo los audífonos y escucho pódcasts cortos en inglés.',
        },
        {
          en: 'In January, the weather is cold, so I always wear a warm jacket.',
          es: 'En enero hace frío, así que siempre uso una chaqueta abrigada.',
        },
        {
          en: 'I arrive on campus at seven fifty, just in time for my first lecture.',
          es: 'Llego al campus a las siete y cincuenta, justo a tiempo para mi primera clase.',
        },
      ],
      glossary: [
        {
          term: 'commute',
          translation: 'trayecto diario entre casa y el trabajo o el lugar de estudio',
          pronunciation: '/kəˈmjuːt/',
          usage: 'My morning commute is short and easy. (Por la mañana, el trayecto es corto y sencillo.)',
        },
        {
          term: 'bus stop',
          translation: 'parada de autobús',
          pronunciation: '/ˈbʌs stɒp/',
          usage: 'Meet me at the bus stop at eight. (Nos vemos en la parada de autobús a las ocho.)',
        },
        {
          term: 'rush hour',
          translation: 'hora pico / hora punta',
          pronunciation: '/ˈrʌʃ aʊər/',
          usage: 'Traffic is slow during rush hour. (El tráfico avanza lento en hora pico.)',
        },
        {
          term: 'headphones',
          translation: 'audífonos / auriculares',
          pronunciation: '/ˈhedfəʊnz/',
          usage: 'I use headphones to listen to English audio. (Uso audífonos para escuchar audio en inglés.)',
        },
        {
          term: 'arrive',
          translation: 'llegar',
          pronunciation: '/əˈraɪv/',
          usage: 'We arrive at the lab before nine. (Llegamos al laboratorio antes de las nueve.)',
        },
        {
          term: 'lecture',
          translation: 'clase universitaria / conferencia',
          pronunciation: '/ˈlektʃər/',
          usage: 'The database lecture starts at ten. (La clase de bases de datos empieza a las diez.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'My commute to university takes about thirty-five minutes.',
        es: 'Mi trayecto a la universidad dura unos treinta y cinco minutos.',
        pronunciationTip: 'Acentúa la segunda sílaba de "com-MUTE" (/kəˈmjuːt/) y marca la "-s" de "takes".',
      },
      {
        en: 'On Mondays and Wednesdays, I leave home at seven fifteen.',
        es: 'Los lunes y miércoles salgo de casa a las siete y cuarto.',
        pronunciationTip: 'En "Wednesdays", la primera "d" es muda: WENZ-deiz (/ˈwenzdeɪz/).',
      },
      {
        en: 'I put on my headphones and listen to short English podcasts.',
        es: 'Me pongo los audífonos y escucho pódcasts cortos en inglés.',
        pronunciationTip: 'En "listen", la "t" es completamente muda: LI-sen (/ˈlɪsən/).',
      },
      {
        en: 'I arrive on campus at seven fifty, just in time.',
        es: 'Llego al campus a las siete y cincuenta, justo a tiempo.',
        pronunciationTip: 'Acentúa la segunda sílaba de "a-RRIVE" (/əˈraɪv/) y enlaza "just in time".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'How long does the commute to university take?',
        questionEs: '¿Cuánto tiempo dura el trayecto a la universidad?',
        hintEs: 'Busca cuánto dura el trayecto en la primera oración.',
        sampleAnswer: 'The commute takes about thirty-five minutes each way.',
        sampleAnswerEs: 'El trayecto dura unos treinta y cinco minutos, tanto de ida como de vuelta.',
      },
      {
        id: 'q2',
        question: 'What time does the speaker leave home on Mondays and Wednesdays?',
        questionEs: '¿A qué hora sale de casa el hablante los lunes y miércoles?',
        hintEs: 'Mira la hora mencionada en la segunda oración.',
        sampleAnswer: 'The speaker leaves home at seven fifteen in the morning.',
        sampleAnswerEs: 'El hablante sale de casa a las siete y cuarto de la mañana.',
      },
      {
        id: 'q3',
        question: 'What does the speaker do during the bus ride?',
        questionEs: '¿Qué hace el hablante durante el viaje en autobús?',
        hintEs: 'Revisa la quinta oración sobre los audífonos.',
        sampleAnswer: 'During the ride, the speaker listens to short English podcasts.',
        sampleAnswerEs: 'Durante el viaje, el hablante escucha pódcasts cortos en inglés.',
      },
      {
        id: 'q4',
        question: 'Why does the speaker wear a warm jacket in January?',
        questionEs: '¿Por qué el hablante usa una chaqueta abrigada en enero?',
        hintEs: 'Fíjate en la sexta oración.',
        sampleAnswer: 'Because the weather is cold in January.',
        sampleAnswerEs: 'Porque en enero hace frío.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'On ___, I leave home at ___ in the morning.',
        instructionEs: 'Usa "on" para días de la semana y "at" para la hora exacta.',
        example: 'On Tuesdays, I leave home at eight thirty in the morning.',
        exampleEs: 'Los martes salgo de casa a las ocho y media de la mañana.',
      },
      {
        id: 'p2',
        template: 'During my commute, I listen to ___ on my headphones.',
        instructionEs: 'Cuenta qué escuchas de camino al trabajo o a clases.',
        example: 'During my commute, I listen to tech podcasts on my headphones.',
        exampleEs: 'Durante mi trayecto escucho pódcasts de tecnología con mis audífonos.',
      },
      {
        id: 'p3',
        template: 'In ___, the weather in my city is ___.',
        instructionEs: 'Usa "in" con un mes o estación del año y describe el clima.',
        example: 'In January, the weather in my city is cool and sunny.',
        exampleEs: 'En enero, en mi ciudad hace fresco y hay sol.',
      },
    ],
    speaking: {
      title: 'My Daily Commute (50s)',
      promptEs:
        'Durante 50 segundos, describe tu trayecto habitual o cómo te desplazas cada día. Usa "at", "on" e "in" para hablar de días, fechas u horas.',
      promptEn:
        'Describe your commute or daily travel routine for 50 seconds using "at", "on", and "in" for time.',
      durationSeconds: 50,
      guidingPoints: [
        'Say how long your commute takes and how you travel',
        'Mention what time you leave using "at"',
        'Mention specific days using "on"',
        'Say what you do during the trip or what you wear in January',
      ],
      guidingPointsEs: [
        'Di cuánto dura tu trayecto y cómo te trasladas',
        'Menciona a qué hora sales usando "at"',
        'Menciona días específicos usando "on"',
        'Di qué haces durante el viaje o qué ropa usas en enero',
      ],
    },
    grammar: {
      title: 'Preposiciones de tiempo (at, on, in)',
      explanationEs:
        'Usa "at" para horas exactas y momentos puntuales (at 7:15, at noon). Usa "on" para días de la semana y fechas (on Mondays, on January 8). Usa "in" para meses, años y partes del día (in January, in the morning).',
      examples: [
        {
          en: 'I leave home at seven fifteen.',
          es: 'Salgo de casa a las siete y cuarto.',
        },
        {
          en: 'On Mondays and Wednesdays, I take the early bus.',
          es: 'Los lunes y miércoles tomo el autobús que sale temprano.',
        },
        {
          en: 'In January, the weather is cold in the morning.',
          es: 'En enero hace frío por la mañana.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Completa la oración: "My English study session starts ___ 7:00 AM."',
        promptEs: 'Completa la oración: "Mi sesión de estudio de inglés empieza ___ las 7:00 AM."',
        options: ['in', 'on', 'at', 'to'],
        answer: 'at',
        feedbackEs:
          '¡Excelente! Para horas exactas siempre usamos la preposición "at": "at 7:00 AM".',
      },
    },
  },
  {
    dayId: 9,
    date: '2027-01-09',
    month: 1,
    week: 2,
    level: 'A1',
    category: 'software',
    title: 'Reading Documentation Without Fear',
    topicEs: 'Leer documentación técnica básica en inglés',
    reading: {
      sentences: [
        {
          en: 'Many beginner developers feel nervous when they open official documentation.',
          es: 'A muchos desarrolladores que están empezando les da nervios abrir la documentación oficial.',
        },
        {
          en: 'I do not translate every single word anymore because that takes too long.',
          es: 'Ya no traduzco palabra por palabra porque tardo demasiado.',
        },
        {
          en: 'Instead, I scan the headings first and look for clear code examples.',
          es: 'En vez de eso, primero les echo un vistazo a los títulos y busco ejemplos de código claros.',
        },
        {
          en: 'Good documentation does not hide the main idea; it shows steps in order.',
          es: 'La buena documentación no oculta la idea principal; muestra los pasos en orden.',
        },
        {
          en: 'When I see a new technical word, I check the context before opening a dictionary.',
          es: 'Cuando veo una palabra técnica nueva, reviso el contexto antes de abrir un diccionario.',
        },
        {
          en: 'My friend Luis does not fear English docs now because he reads one page every day.',
          es: 'Mi amigo Luis ya no le teme a la documentación en inglés porque lee una página cada día.',
        },
        {
          en: 'With patience, reading technical guides becomes easier every single week.',
          es: 'Con paciencia, leer guías técnicas se vuelve más fácil cada semana.',
        },
      ],
      glossary: [
        {
          term: 'beginner',
          translation: 'principiante',
          pronunciation: '/bɪˈɡɪnər/',
          usage: 'This Python guide is great for a beginner. (Esta guía de Python es genial para un principiante.)',
        },
        {
          term: 'documentation',
          translation: 'documentación técnica',
          pronunciation: '/ˌdɒkjumenˈteɪʃən/',
          usage: 'Read the documentation before asking for help. (Lee la documentación antes de pedir ayuda.)',
        },
        {
          term: 'scan',
          translation: 'echar un vistazo / revisar por encima',
          pronunciation: '/skæn/',
          usage: 'I scan the page to find the right function. (Reviso por encima la página para encontrar la función que necesito.)',
        },
        {
          term: 'headings',
          translation: 'encabezados / títulos de sección',
          pronunciation: '/ˈhedɪŋz/',
          usage: 'Clear headings make long articles easy to read. (Con títulos claros, los artículos largos son más fáciles de leer.)',
        },
        {
          term: 'context',
          translation: 'contexto',
          pronunciation: '/ˈkɒntekst/',
          usage: 'You can guess new words from the context. (Puedes deducir el significado de palabras nuevas por el contexto.)',
        },
        {
          term: 'guides',
          translation: 'guías',
          pronunciation: '/ɡaɪdz/',
          usage: 'Official guides include useful code snippets. (Las guías oficiales incluyen fragmentos de código útiles.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'I do not translate every single word anymore.',
        es: 'Ya no traduzco palabra por palabra.',
        pronunciationTip: 'Acentúa la segunda sílaba de "trans-LATE" (/trænzˈleɪt/) y pronuncia "anymore" con claridad.',
      },
      {
        en: 'I scan the headings first and look for clear code examples.',
        es: 'Primero les echo un vistazo a los títulos y busco ejemplos de código claros.',
        pronunciationTip: 'Empieza "scan" en /s/ sin "e" y enlaza "look for".',
      },
      {
        en: 'Good documentation does not hide the main idea.',
        es: 'La buena documentación no oculta la idea principal.',
        pronunciationTip: 'Pronuncia "does" como /dʌz/, con el mismo sonido vocálico de "bus", y marca el diptongo /aɪ/ de "hide".',
      },
      {
        en: 'Reading technical guides becomes easier every single week.',
        es: 'Leer guías técnicas se vuelve más fácil cada semana.',
        pronunciationTip: 'En "guides", la "u" es muda (/ɡaɪdz/); suena como "gaidz".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Why does the speaker not translate every single word anymore?',
        questionEs: '¿Por qué el hablante ya no traduce palabra por palabra?',
        hintEs: 'Mira la segunda oración después de "because".',
        sampleAnswer: 'Because translating every single word takes too long.',
        sampleAnswerEs: 'Porque traducir palabra por palabra lleva demasiado tiempo.',
      },
      {
        id: 'q2',
        question: 'What does the speaker look at first in documentation?',
        questionEs: '¿Qué mira primero el hablante en la documentación?',
        hintEs: 'Revisa la tercera oración.',
        sampleAnswer: 'The speaker scans the headings first and looks for clear code examples.',
        sampleAnswerEs: 'El hablante primero les echa un vistazo a los títulos y busca ejemplos de código claros.',
      },
      {
        id: 'q3',
        question: 'What does the speaker check before opening a dictionary?',
        questionEs: '¿Qué revisa el hablante antes de abrir un diccionario?',
        hintEs: 'Busca la quinta oración sobre palabras técnicas nuevas.',
        sampleAnswer: 'The speaker checks the context before opening a dictionary.',
        sampleAnswerEs: 'El hablante revisa el contexto antes de abrir un diccionario.',
      },
      {
        id: 'q4',
        question: 'Why does Luis not fear English documentation now?',
        questionEs: '¿Por qué Luis ya no le teme a la documentación en inglés?',
        hintEs: 'Lee la sexta oración.',
        sampleAnswer: 'Because he reads one page of English docs every day.',
        sampleAnswerEs: 'Porque lee una página de documentación en inglés cada día.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'When I read documentation, I do not ___; I ___ instead.',
        instructionEs: 'Usa "do not" o "don’t" para decir qué evitas y qué haces en su lugar.',
        example: 'When I read documentation, I do not panic; I look at the examples instead.',
        exampleEs: 'Cuando leo documentación, no entro en pánico; mejor miro los ejemplos.',
      },
      {
        id: 'p2',
        template: 'Good documentation does not ___, it shows ___.',
        instructionEs: 'Usa "does not" para describir qué hace una buena guía técnica.',
        example: 'Good documentation does not skip steps; it shows clear commands.',
        exampleEs: 'La buena documentación no se salta pasos; muestra comandos claros.',
      },
      {
        id: 'p3',
        template: 'My favorite technical docs are for ___ because ___.',
        instructionEs: 'Nombra un lenguaje o librería cuya documentación te guste leer.',
        example: 'My favorite technical docs are for MDN Web Docs because the examples are simple.',
        exampleEs: 'Mi documentación técnica favorita es MDN Web Docs porque los ejemplos son sencillos.',
      },
    ],
    speaking: {
      title: 'How I Read Technical Docs (50s)',
      promptEs:
        'En 50 segundos, explica cómo lees documentación técnica en inglés. Usa oraciones negativas en presente simple.',
      promptEn:
        'Explain your strategy for reading English technical documentation for 50 seconds using negative Present Simple sentences.',
      durationSeconds: 50,
      guidingPoints: [
        'Say what documentation you read for coding',
        'Mention one thing you don’t do anymore (like translating every word)',
        'Explain what you scan first (headings, code examples)',
        'Say what good documentation doesn’t do',
      ],
      guidingPointsEs: [
        'Di qué documentación lees para programar',
        'Menciona algo que ya no haces (como traducir cada palabra)',
        'Explica a qué le echas un vistazo primero (títulos, ejemplos de código)',
        'Di qué no hace una buena documentación',
      ],
    },
    grammar: {
      title: "Present Simple negativo (don't / doesn't)",
      explanationEs:
        'Para negar verbos de acción en Present Simple, usa "do not / don’t" con I, you, we, they, y "does not / doesn’t" con he, she, it. Importante: después de "doesn’t", el verbo vuelve a su forma base sin "-s" (he doesn’t fear, NO "he doesn’t fears").',
      examples: [
        {
          en: 'I do not translate every single word anymore.',
          es: 'Ya no traduzco palabra por palabra.',
        },
        {
          en: 'Good documentation does not hide the main idea.',
          es: 'La buena documentación no oculta la idea principal.',
        },
        {
          en: 'Luis doesn’t fear English docs now.',
          es: 'Luis ya no le teme a la documentación en inglés.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: "Completa con el auxiliar negativo en presente simple: \"My classmate ___ fear technical English anymore.\"",
        promptEs: "Completa con el auxiliar negativo en presente simple: \"Mi compañero ya no le teme al inglés técnico.\"",
        answer: "doesn't",
        acceptedAnswers: ["doesn't", 'does not'],
        feedbackEs:
          '¡Correcto! Con "my classmate" (he/she) usamos "doesn’t" (o "does not") y el verbo principal se queda en su forma base.',
      },
    },
  },
  {
    dayId: 10,
    date: '2027-01-10',
    month: 1,
    week: 2,
    level: 'A1',
    category: 'everyday',
    title: 'A Quiet Sunday Afternoon',
    topicEs: 'Una tarde tranquila de domingo',
    reading: {
      sentences: [
        {
          en: 'Sunday afternoon is my favorite time to rest and recharge my batteries.',
          es: 'La tarde del domingo es mi momento favorito para descansar y recargar energías.',
        },
        {
          en: 'I never set an alarm on Sunday, so I usually sleep until eight thirty.',
          es: 'Nunca pongo la alarma el domingo, así que normalmente duermo hasta las ocho y media.',
        },
        {
          en: 'After lunch, I always tidy my room and prepare my clothes for Monday.',
          es: 'Después del almuerzo, siempre ordeno mi cuarto y preparo mi ropa para el lunes.',
        },
        {
          en: 'Then I often walk to a nearby park and sit under a big tree.',
          es: 'Después suelo caminar hasta un parque cercano y sentarme debajo de un árbol grande.',
        },
        {
          en: 'Sometimes I bring a paperback book, and sometimes I just listen to music.',
          es: 'A veces llevo un libro de tapa blanda y a veces solo escucho música.',
        },
        {
          en: 'I rarely open my work laptop on Sunday afternoons because my brain needs a break.',
          es: 'Casi nunca abro la laptop del trabajo los domingos por la tarde porque necesito despejarme.',
        },
        {
          en: 'When evening comes, I feel calm and ready for a productive week.',
          es: 'Cuando llega la noche, me siento tranquilo y listo para una semana productiva.',
        },
      ],
      glossary: [
        {
          term: 'recharge',
          translation: 'recargar (energía / batería)',
          pronunciation: '/ˌriːˈtʃɑːrdʒ/',
          usage: 'A quiet walk helps me recharge after exams. (Una caminata tranquila me ayuda a recargar energías después de los exámenes.)',
        },
        {
          term: 'tidy',
          translation: 'ordenar / arreglar',
          pronunciation: '/ˈtaɪdi/',
          usage: 'I tidy my desk before going to bed. (Ordeno mi escritorio antes de acostarme.)',
        },
        {
          term: 'nearby',
          translation: 'cercano / cerca de aquí',
          pronunciation: '/ˌnɪərˈbaɪ/',
          usage: 'There is a great coffee shop nearby. (Hay una excelente cafetería cerca.)',
        },
        {
          term: 'rarely',
          translation: 'rara vez / casi nunca',
          pronunciation: '/ˈreərli/',
          usage: 'I rarely drink coffee late at night. (Casi nunca tomo café tarde en la noche.)',
        },
        {
          term: 'break',
          translation: 'descanso / pausa',
          pronunciation: '/breɪk/',
          usage: 'Take a five-minute break every hour. (Toma un descanso de cinco minutos cada hora.)',
        },
        {
          term: 'productive',
          translation: 'productivo',
          pronunciation: '/prəˈdʌktɪv/',
          usage: 'Sleep makes your week more productive. (Dormir hace que tu semana sea más productiva.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'Sunday afternoon is my favorite time to rest and recharge.',
        es: 'La tarde del domingo es mi momento favorito para descansar y recargar energías.',
        pronunciationTip: 'En "afternoon" acentúa el final: af-ter-NOON. En "recharge" marca la "ch": ri-CHARDZH.',
      },
      {
        en: 'I never set an alarm on Sunday.',
        es: 'Nunca pongo la alarma el domingo.',
        pronunciationTip: 'Enlaza "set an alarm" como "se-ta-na-larm" con fluidez.',
      },
      {
        en: 'After lunch, I always tidy my room.',
        es: 'Después del almuerzo, siempre ordeno mi cuarto.',
        pronunciationTip: 'Pronuncia "always" como OL-weiz (/ˈɔːlweɪz/) y "tidy" como TAI-di.',
      },
      {
        en: 'I rarely open my laptop because my brain needs a break.',
        es: 'Casi nunca abro mi laptop porque necesito despejarme.',
        pronunciationTip: 'En "break" pronuncia el diptongo /eɪ/ (como "breik"), no como "brik".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Why does the speaker usually sleep until eight thirty on Sunday?',
        questionEs: '¿Por qué el hablante normalmente duerme hasta las ocho y media el domingo?',
        hintEs: 'Revisa la primera parte de la segunda oración.',
        sampleAnswer: 'Because the speaker never sets an alarm on Sunday.',
        sampleAnswerEs: 'Porque el hablante nunca pone la alarma el domingo.',
      },
      {
        id: 'q2',
        question: 'What does the speaker always do after lunch on Sunday?',
        questionEs: '¿Qué hace siempre el hablante después del almuerzo el domingo?',
        hintEs: 'Mira la tercera oración.',
        sampleAnswer: 'After lunch, the speaker always tidies their room and prepares clothes for Monday.',
        sampleAnswerEs: 'Después del almuerzo, el hablante siempre ordena su cuarto y prepara su ropa para el lunes.',
      },
      {
        id: 'q3',
        question: 'What does the speaker sometimes do at the nearby park?',
        questionEs: '¿Qué hace a veces el hablante en el parque que queda cerca?',
        hintEs: 'Fíjate en la quinta oración.',
        sampleAnswer: 'Sometimes the speaker brings a paperback book, and sometimes just listens to music.',
        sampleAnswerEs: 'A veces el hablante lleva un libro de tapa blanda y a veces solo escucha música.',
      },
      {
        id: 'q4',
        question: 'Why does the speaker rarely open their work laptop on Sunday afternoons?',
        questionEs: '¿Por qué el hablante casi nunca abre la laptop del trabajo los domingos por la tarde?',
        hintEs: 'Lee la sexta oración después de "because".',
        sampleAnswer: 'Because the speaker’s brain needs a break.',
        sampleAnswerEs: 'Porque necesita despejar la mente.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'On Sundays, I always ___ and I never ___.',
        instructionEs: 'Usa "always" y "never" antes del verbo principal para describir tu domingo.',
        example: 'On Sundays, I always call my family and I never wake up at six.',
        exampleEs: 'Los domingos siempre llamo a mi familia y nunca me despierto a las seis.',
      },
      {
        id: 'p2',
        template: 'In the afternoon, I usually ___ or sometimes ___.',
        instructionEs: 'Cuenta tus actividades típicas de descanso usando "usually" y "sometimes".',
        example: 'In the afternoon, I usually watch a movie or sometimes go for a walk.',
        exampleEs: 'Por la tarde normalmente veo una película o a veces salgo a caminar.',
      },
      {
        id: 'p3',
        template: 'I rarely ___ on weekends because my brain needs ___.',
        instructionEs: 'Describe algo que evitas el fin de semana para descansar mejor.',
        example: 'I rarely debug complex code on weekends because my brain needs rest.',
        exampleEs: 'Casi nunca depuro código complejo los fines de semana porque necesito despejarme.',
      },
    ],
    speaking: {
      title: 'My Typical Sunday (50s)',
      promptEs:
        'En 50 segundos, cuenta cómo sueles pasar la tarde del domingo. Usa adverbios de frecuencia (always, usually, sometimes, never).',
      promptEn:
        'Describe your typical Sunday afternoon for 50 seconds using frequency adverbs (always, usually, sometimes, never).',
      durationSeconds: 50,
      guidingPoints: [
        'Say what time you usually wake up on Sunday',
        'Mention something you always do to prepare for Monday',
        'Mention something you sometimes do to relax',
        'Mention something you never or rarely do on Sunday',
      ],
      guidingPointsEs: [
        'Di a qué hora te despiertas normalmente el domingo',
        'Menciona algo que siempre haces para prepararte para el lunes',
        'Menciona algo que a veces haces para relajarte',
        'Menciona algo que nunca o casi nunca haces los domingos',
      ],
    },
    grammar: {
      title: 'Adverbios de frecuencia (always, usually, sometimes, never)',
      explanationEs:
        'Los adverbios de frecuencia indican qué tan seguido ocurre una acción (de mayor a menor frecuencia: always, usually, often, sometimes, rarely y never). Normalmente van antes del verbo principal ("I always tidy"), pero DESPUÉS del verbo "to be" ("I am always calm").',
      examples: [
        {
          en: 'I never set an alarm on Sunday.',
          es: 'Nunca pongo la alarma el domingo.',
        },
        {
          en: 'I always tidy my room after lunch.',
          es: 'Siempre ordeno mi cuarto después del almuerzo.',
        },
        {
          en: 'Sometimes I listen to music in the park.',
          es: 'A veces escucho música en el parque.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la oración con el orden correcto de las palabras:',
        promptEs: 'Elige la oración con el orden correcto de las palabras ("Siempre estudio inglés los domingos"):',
        options: [
          'I study always English on Sunday.',
          'I always study English on Sunday.',
          'Always I am study English on Sunday.',
          'I study English on always Sunday.',
        ],
        answer: 'I always study English on Sunday.',
        feedbackEs:
          '¡Perfecto! El adverbio de frecuencia ("always") va justo antes del verbo de acción ("study").',
      },
    },
  },
  {
    dayId: 11,
    date: '2027-01-11',
    month: 1,
    week: 2,
    level: 'A1',
    category: 'everyday',
    title: 'Things I Like and Dislike',
    topicEs: 'Gustos, pasatiempos y preferencias',
    reading: {
      sentences: [
        {
          en: 'Everyone has different hobbies, and talking about preferences is a great way to make friends.',
          es: 'Cada quien tiene sus pasatiempos, y hablar de lo que nos gusta es una buena forma de hacer amigos.',
        },
        {
          en: 'In my free time, I love listening to lo-fi music and cooking simple dinners.',
          es: 'En mi tiempo libre me encanta escuchar música lo-fi y cocinar cenas sencillas.',
        },
        {
          en: 'I also like solving logic puzzles and playing chess with my older cousin.',
          es: 'También me gusta resolver acertijos de lógica y jugar ajedrez con mi primo mayor.',
        },
        {
          en: 'On the other hand, there are a few things I really dislike.',
          es: 'Por otro lado, hay algunas cosas que de verdad no me gustan.',
        },
        {
          en: 'I hate waiting in long lines at the bank or getting stuck in heavy traffic.',
          es: 'Odio hacer largas filas en el banco o quedarme atrapado en el tráfico.',
        },
        {
          en: 'I also do not enjoy waking up early on rainy winter mornings.',
          es: 'Tampoco me gusta despertarme temprano en mañanas lluviosas de invierno.',
        },
        {
          en: 'Knowing what I enjoy helps me plan a happier balance between study and fun.',
          es: 'Saber qué me gusta hacer me ayuda a organizarme mejor para estudiar y divertirme.',
        },
      ],
      glossary: [
        {
          term: 'hobbies',
          translation: 'pasatiempos / aficiones',
          pronunciation: '/ˈhɒbiz/',
          usage: 'Coding and cycling are my main hobbies. (Programar y andar en bici son mis principales pasatiempos.)',
        },
        {
          term: 'preferences',
          translation: 'preferencias / gustos',
          pronunciation: '/ˈprefərənsɪz/',
          usage: 'You can change your language preferences in settings. (Puedes cambiar el idioma en la configuración.)',
        },
        {
          term: 'solving',
          translation: 'resolver (forma en -ing)',
          pronunciation: '/ˈsɒlvɪŋ/',
          usage: 'I enjoy solving tricky math problems. (Disfruto resolver problemas difíciles de matemáticas.)',
        },
        {
          term: 'heavy traffic',
          translation: 'tráfico pesado / mucho tráfico',
          pronunciation: '/ˈhevi ˈtræfɪk/',
          usage: 'We arrived late because of heavy traffic. (Llegamos tarde porque había mucho tráfico.)',
        },
        {
          term: 'enjoy',
          translation: 'disfrutar',
          pronunciation: '/ɪnˈdʒɔɪ/',
          usage: 'Do you enjoy reading sci-fi books? (¿Disfrutas leer libros de ciencia ficción?)',
        },
        {
          term: 'balance',
          translation: 'equilibrio / balance',
          pronunciation: '/ˈbæləns/',
          usage: 'A healthy balance prevents burnout. (Un equilibrio saludable evita el agotamiento.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'I love listening to lo-fi music and cooking simple dinners.',
        es: 'Me encanta escuchar música lo-fi y cocinar cenas sencillas.',
        pronunciationTip: 'Suaviza la "g" final de "-ing" (/ɪŋ/) para que suene natural, sin una "g" dura al final.',
      },
      {
        en: 'I also like solving logic puzzles and playing chess.',
        es: 'También me gusta resolver acertijos de lógica y jugar ajedrez.',
        pronunciationTip: 'En "chess" pronuncia la "ch" fuerte (/tʃes/) y marca "puzzles" como PA-zelz.',
      },
      {
        en: 'I hate waiting in long lines or getting stuck in heavy traffic.',
        es: 'Odio hacer largas filas o quedarme atrapado en el tráfico.',
        pronunciationTip: 'En "hate" pronuncia la "h" soplada y el diptongo /eɪ/: /heɪt/.',
      },
      {
        en: 'Knowing what I enjoy helps me plan a happier balance.',
        es: 'Saber qué me gusta hacer me ayuda a organizarme para disfrutar más.',
        pronunciationTip: 'La "k" de "knowing" es muda: NOU-ing (/ˈnəʊɪŋ/).',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What two things does the speaker love doing in their free time?',
        questionEs: '¿Qué dos cosas le encanta hacer al hablante en su tiempo libre?',
        hintEs: 'Mira la segunda oración de la lectura.',
        sampleAnswer: 'The speaker loves listening to lo-fi music and cooking simple dinners.',
        sampleAnswerEs: 'Al hablante le encanta escuchar música lo-fi y cocinar cenas sencillas.',
      },
      {
        id: 'q2',
        question: 'Who does the speaker play chess with?',
        questionEs: '¿Con quién juega ajedrez el hablante?',
        hintEs: 'Revisa el final de la tercera oración.',
        sampleAnswer: 'The speaker plays chess with their older cousin.',
        sampleAnswerEs: 'El hablante juega ajedrez con su primo mayor.',
      },
      {
        id: 'q3',
        question: 'What two things does the speaker hate doing?',
        questionEs: '¿Qué dos cosas odia hacer el hablante?',
        hintEs: 'Busca la palabra "hate" en la quinta oración.',
        sampleAnswer: 'The speaker hates waiting in long lines at the bank and getting stuck in heavy traffic.',
        sampleAnswerEs: 'El hablante odia hacer largas filas en el banco y quedarse atrapado en el tráfico.',
      },
      {
        id: 'q4',
        question: 'What does the speaker not enjoy on rainy winter mornings?',
        questionEs: '¿Qué no le gusta hacer al hablante en las mañanas lluviosas de invierno?',
        hintEs: 'Lee la sexta oración.',
        sampleAnswer: 'The speaker does not enjoy waking up early on rainy winter mornings.',
        sampleAnswerEs: 'Al hablante no le gusta despertarse temprano en las mañanas lluviosas de invierno.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'In my free time, I love ___ and ___.',
        instructionEs: 'Completa con dos verbos terminados en "-ing" (por ejemplo: playing games, coding).',
        example: 'In my free time, I love building small apps and watching tech videos.',
        exampleEs: 'En mi tiempo libre me encanta crear aplicaciones pequeñas y ver videos de tecnología.',
      },
      {
        id: 'p2',
        template: 'I really like ___ with my friends.',
        instructionEs: 'Menciona una actividad que te guste hacer con tus amigos. Usa un verbo en "-ing".',
        example: 'I really like playing soccer and drinking coffee with my friends.',
        exampleEs: 'Me gusta mucho jugar fútbol y tomar café con mis amigos.',
      },
      {
        id: 'p3',
        template: 'I hate ___ because it is ___.',
        instructionEs: 'Usa un verbo con "-ing" para describir algo que no te gusta.',
        example: 'I hate fixing broken printers because it is super frustrating.',
        exampleEs: 'Odio arreglar impresoras dañadas porque es súper frustrante.',
      },
    ],
    speaking: {
      title: 'My Likes and Dislikes (50s)',
      promptEs:
        'Habla durante 50 segundos de lo que te encanta hacer, lo que te gusta y lo que odias. Usa la estructura verbo + forma en -ing.',
      promptEn:
        'Talk for 50 seconds about activities you love, like, and hate doing using verb + -ing.',
      durationSeconds: 50,
      guidingPoints: [
        'Share two hobbies you love doing in your free time',
        'Mention one coding or study activity you like doing',
        'Mention one everyday thing you hate doing',
        'Say how you keep a good balance between study and fun',
      ],
      guidingPointsEs: [
        'Cuenta cuáles son dos de tus pasatiempos favoritos',
        'Menciona una actividad de programación o estudio que te gusta hacer',
        'Menciona algo de la vida diaria que odias hacer',
        'Di cómo mantienes un buen equilibrio entre el estudio y la diversión',
      ],
    },
    grammar: {
      title: 'Like / love / hate + verbo con -ing',
      explanationEs:
        'Cuando hablamos de gustos y pasatiempos en general, podemos usar la forma en "-ing" después de "like", "love" y "hate". Con "enjoy", si lo que sigue es un verbo, usamos la forma en "-ing": "I love listening", "I hate waiting".',
      examples: [
        {
          en: 'I love listening to lo-fi music.',
          es: 'Me encanta escuchar música lo-fi.',
        },
        {
          en: 'I like solving logic puzzles.',
          es: 'Me gusta resolver acertijos de lógica.',
        },
        {
          en: 'I hate waiting in long lines.',
          es: 'Odio hacer largas filas.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa con la forma correcta de "solve": "Most developers enjoy ___ difficult problems."',
        promptEs: 'Completa con la forma correcta de "solve" (resolver): "La mayoría de los desarrolladores disfrutan ___ problemas difíciles."',
        answer: 'solving',
        acceptedAnswers: ['solving'],
        feedbackEs:
          '¡Excelente! Después de "enjoy" usamos el verbo en "-ing". Como "solve" termina en "-e" muda, la quitamos y añadimos "-ing": "solving".',
      },
    },
  },
  {
    dayId: 12,
    date: '2027-01-12',
    month: 1,
    week: 2,
    level: 'A1',
    category: 'software',
    title: 'Asking for Help in a Dev Chat',
    topicEs: 'Hacer preguntas claras en chats de desarrollo',
    reading: {
      sentences: [
        {
          en: 'Asking clear questions in a developer chat saves everyone a lot of time.',
          es: 'Hacer preguntas claras en un chat de desarrollo les ahorra mucho tiempo a todos.',
        },
        {
          en: 'Before I send a message, I explain my goal and paste the exact error message.',
          es: 'Antes de enviar un mensaje, explico mi objetivo y pego el mensaje de error exacto.',
        },
        {
          en: 'For example, I ask, "Do you know why this API returns an empty list?"',
          es: 'Por ejemplo, pregunto: "¿Sabes por qué esta API devuelve una lista vacía?"',
        },
        {
          en: 'Senior developers appreciate specific questions instead of a single word like "help".',
          es: 'Los desarrolladores con más experiencia valoran que hagas preguntas concretas en vez de escribir solo "ayuda".',
        },
        {
          en: 'Sometimes a mentor replies, "Does the request include the right header?"',
          es: 'A veces un mentor responde: "¿La petición incluye el encabezado correcto?"',
        },
        {
          en: 'Then I check my code, test the fix, and share the working solution in the thread.',
          es: 'Luego reviso mi código, pruebo el arreglo y, si funciona, comparto la solución en el hilo.',
        },
        {
          en: 'Polite and clear communication builds trust inside every software team.',
          es: 'La comunicación amable y clara genera confianza en cualquier equipo de software.',
        },
      ],
      glossary: [
        {
          term: 'paste',
          translation: 'pegar (texto o código)',
          pronunciation: '/peɪst/',
          usage: 'Copy and paste the error log into the chat. (Copia y pega el registro de error en el chat.)',
        },
        {
          term: 'returns',
          translation: 'devuelve / retorna',
          pronunciation: '/rɪˈtɜːrnz/',
          usage: 'This function returns a boolean value. (Esta función devuelve un valor booleano.)',
        },
        {
          term: 'appreciate',
          translation: 'valorar / agradecer',
          pronunciation: '/əˈpriːʃieɪt/',
          usage: 'I really appreciate your quick feedback. (Muchas gracias por responder tan rápido.)',
        },
        {
          term: 'request',
          translation: 'petición / solicitud',
          pronunciation: '/rɪˈkwest/',
          usage: 'The server received my HTTP request. (El servidor recibió mi petición HTTP.)',
        },
        {
          term: 'thread',
          translation: 'hilo de conversación',
          pronunciation: '/θred/',
          usage: 'Please reply inside the same Slack thread. (Por favor, responde en el mismo hilo de Slack.)',
        },
        {
          term: 'trust',
          translation: 'confianza',
          pronunciation: '/trʌst/',
          usage: 'Honest updates build trust with teammates. (Mantener al equipo al tanto con sinceridad genera confianza.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'Asking clear questions saves everyone a lot of time.',
        es: 'Hacer preguntas claras les ahorra mucho tiempo a todos.',
        pronunciationTip: 'En "questions" pronuncia KWES-chonz (/ˈkwestʃənz/) y marca la "-s" de "saves".',
      },
      {
        en: 'Do you know why this API returns an empty list?',
        es: '¿Sabes por qué esta API devuelve una lista vacía?',
        pronunciationTip: 'Deletrea "API" en inglés: ei-pi-ai (/ˌeɪ piː ˈaɪ/) y sube el tono al final.',
      },
      {
        en: 'Does the request include the right header?',
        es: '¿La petición incluye el encabezado correcto?',
        pronunciationTip: 'Acentúa la segunda sílaba de "re-QUEST" e "in-CLUDE" y aspira suavemente la "h" de "header".',
      },
      {
        en: 'Polite and clear communication builds trust inside every team.',
        es: 'La comunicación amable y clara genera confianza en cualquier equipo.',
        pronunciationTip: 'En "builds" la "u" es muda (/bɪldz/), suena como "bildz".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What two things does the speaker include when asking for help in a dev chat?',
        questionEs: '¿Qué dos cosas incluye el hablante al pedir ayuda en un chat de desarrollo?',
        hintEs: 'Mira la segunda oración de la lectura.',
        sampleAnswer: 'The speaker explains their goal and pastes the exact error message.',
        sampleAnswerEs: 'El hablante explica su objetivo y pega el mensaje de error exacto.',
      },
      {
        id: 'q2',
        question: 'What kind of questions do senior developers appreciate?',
        questionEs: '¿Qué tipo de preguntas valoran los desarrolladores con más experiencia?',
        hintEs: 'Revisa la cuarta oración.',
        sampleAnswer: 'They appreciate specific questions instead of a single word like "help".',
        sampleAnswerEs: 'Valoran que hagas preguntas concretas en vez de escribir solo "ayuda".',
      },
      {
        id: 'q3',
        question: 'What does the speaker do after testing the fix?',
        questionEs: '¿Qué hace el hablante después de probar la corrección?',
        hintEs: 'Fíjate en el final de la sexta oración.',
        sampleAnswer: 'The speaker shares the working solution in the thread.',
        sampleAnswerEs: 'El hablante comparte en el hilo la solución que le funcionó.',
      },
      {
        id: 'q4',
        question: 'What does polite and clear communication build inside a team?',
        questionEs: '¿Qué genera la comunicación amable y clara en un equipo?',
        hintEs: 'Lee la última oración del texto.',
        sampleAnswer: 'It builds trust inside every software team.',
        sampleAnswerEs: 'Genera confianza en cualquier equipo de software.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Do you know why ___ returns ___?',
        instructionEs: 'Escribe una pregunta técnica real usando "Do you..."',
        example: 'Do you know why this function returns undefined?',
        exampleEs: '¿Sabes por qué esta función devuelve undefined?',
      },
      {
        id: 'p2',
        template: 'Does ___ work with ___?',
        instructionEs: 'Formula una pregunta en tercera persona singular usando "Does..."',
        example: 'Does this library work with TypeScript 5?',
        exampleEs: '¿Esta librería funciona con TypeScript 5?',
      },
      {
        id: 'p3',
        template: 'Before I ask in a chat, I check ___ and paste ___.',
        instructionEs: 'Cuenta qué revisas antes de pedir ayuda técnica.',
        example: 'Before I ask in a chat, I check the console logs and paste the error line.',
        exampleEs: 'Antes de preguntar en un chat, reviso los registros de la consola y pego la línea del error.',
      },
    ],
    speaking: {
      title: 'Asking Clear Tech Questions (50s)',
      promptEs:
        'En 50 segundos, explica cómo pides ayuda en un chat de desarrolladores. Incluye una pregunta con "Do..." y otra con "Does...".',
      promptEn:
        'Explain how you ask for help in a developer chat for 50 seconds, and include one "Do..." question and one "Does..." question.',
      durationSeconds: 50,
      guidingPoints: [
        'Say what information you include before asking for help',
        'Ask one example question starting with "Do you..."',
        'Ask one example question starting with "Does the..."',
        'Say what you do after you solve the bug',
      ],
      guidingPointsEs: [
        'Di qué información incluyes antes de pedir ayuda',
        'Haz una pregunta de ejemplo que empiece con "Do you..."',
        'Haz una pregunta de ejemplo que empiece con "Does the..."',
        'Di qué haces después de resolver el error',
      ],
    },
    grammar: {
      title: 'Preguntas en Present Simple (Do / Does)',
      explanationEs:
        'Para hacer preguntas en Present Simple con verbos de acción, coloca "Do" (con I, you, we, they) o "Does" (con he, she, it) al principio. Cuando usas "Does", el verbo principal va en forma base sin "-s" ("Does the request include...?", NO "includes").',
      examples: [
        {
          en: 'Do you know why this API returns an empty list?',
          es: '¿Sabes por qué esta API devuelve una lista vacía?',
        },
        {
          en: 'Does the request include the right header?',
          es: '¿La petición incluye el encabezado correcto?',
        },
        {
          en: 'Do they use Discord for class projects?',
          es: '¿Usan Discord para los proyectos de clase?',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Completa la pregunta técnica: "___ the server run on port 3000?"',
        promptEs: 'Completa la pregunta técnica: "¿El servidor se ejecuta en el puerto 3000?"',
        options: ['Do', 'Does', 'Is', 'Are'],
        answer: 'Does',
        feedbackEs:
          '¡Muy bien! "The server" equivale a "it" y el verbo es "run" (acción), por lo que la pregunta empieza con "Does".',
      },
    },
  },
  {
    dayId: 13,
    date: '2027-01-13',
    month: 1,
    week: 2,
    level: 'A1',
    category: 'everyday',
    title: 'Shopping for Groceries',
    topicEs: 'Compras semanales en el supermercado',
    reading: {
      sentences: [
        {
          en: 'Every Wednesday evening, I go to the supermarket near my apartment.',
          es: 'Cada miércoles por la tarde voy al supermercado cerca de mi departamento.',
        },
        {
          en: 'Before leaving, I check the fridge so I do not buy extra food.',
          es: 'Antes de salir reviso el refrigerador para no comprar comida de más.',
        },
        {
          en: 'We have some rice and some olive oil, so I do not need any pantry staples today.',
          es: 'Tenemos algo de arroz y aceite de oliva, así que hoy no necesito comprar nada básico para la despensa.',
        },
        {
          en: 'However, we do not have any milk, bread, or fresh fruit left.',
          es: 'Pero ya no nos queda leche, pan ni fruta fresca.',
        },
        {
          en: 'At the store, I put some bananas, tomatoes, and eggs into my shopping basket.',
          es: 'En el supermercado pongo unos plátanos, tomates y huevos en la canasta.',
        },
        {
          en: 'I also pick up some yogurt and a bag of coffee beans for the week.',
          es: 'También compro yogur y una bolsa de café en grano para la semana.',
        },
        {
          en: 'At checkout, I pay by card and carry everything home in reusable bags.',
          es: 'En la caja pago con tarjeta y llevo todo a casa en bolsas reutilizables.',
        },
      ],
      glossary: [
        {
          term: 'fridge',
          translation: 'refrigerador / nevera',
          pronunciation: '/frɪdʒ/',
          usage: 'There is cold water in the fridge. (Hay agua fría en el refrigerador.)',
        },
        {
          term: 'however',
          translation: 'sin embargo',
          pronunciation: '/haʊˈevər/',
          usage: 'The task is long; however, it is very clear. (La tarea es larga; sin embargo, es muy clara.)',
        },
        {
          term: 'basket',
          translation: 'canasta / cesta',
          pronunciation: '/ˈbæskɪt/',
          usage: 'Grab a small basket if you only need three items. (Toma una canasta pequeña si solo necesitas tres cosas.)',
        },
        {
          term: 'pick up',
          translation: 'recoger / comprar de paso',
          pronunciation: '/pɪk ʌp/',
          usage: 'I need to pick up some bread after class. (Necesito comprar pan después de clase.)',
        },
        {
          term: 'checkout',
          translation: 'caja (de pago)',
          pronunciation: '/ˈtʃekaʊt/',
          usage: 'The line at checkout is moving fast. (La fila en la caja avanza rápido.)',
        },
        {
          term: 'reusable bags',
          translation: 'bolsas reutilizables',
          pronunciation: '/riːˈjuːzəbəl bæɡz/',
          usage: 'We always bring reusable bags to the market. (Siempre llevamos bolsas reutilizables al mercado.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'Before leaving, I check the fridge.',
        es: 'Antes de salir reviso el refrigerador.',
        pronunciationTip: 'Alarga la vocal de "leaving" (/ˈliːvɪŋ/) y pronuncia "fridge" con una "d" muda: /frɪdʒ/.',
      },
      {
        en: 'We have some rice and some olive oil.',
        es: 'Tenemos algo de arroz y aceite de oliva.',
        pronunciationTip: 'Pronuncia "some" corto (/sʌm/) y enlaza "olive oil" con suavidad.',
      },
      {
        en: 'We do not have any milk, bread, or fresh fruit left.',
        es: 'Ya no nos queda leche, pan ni fruta fresca.',
        pronunciationTip: 'En "fruit", la "i" es muda: pronuncia /fruːt/ ("frut").',
      },
      {
        en: 'At checkout, I pay by card and use reusable bags.',
        es: 'En la caja pago con tarjeta y uso bolsas reutilizables.',
        pronunciationTip: 'Marca bien la "ch" de "checkout" (/ˈtʃekaʊt/) y pronuncia "re-U-sa-ble".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'When does the speaker go to the supermarket?',
        questionEs: '¿Cuándo va el hablante al supermercado?',
        hintEs: 'Mira la primera oración de la lectura.',
        sampleAnswer: 'The speaker goes to the supermarket every Wednesday evening.',
        sampleAnswerEs: 'El hablante va al supermercado los miércoles por la tarde.',
      },
      {
        id: 'q2',
        question: 'Why does the speaker check the fridge before leaving?',
        questionEs: '¿Por qué revisa el hablante el refrigerador antes de salir?',
        hintEs: 'Revisa la segunda oración después de "so".',
        sampleAnswer: 'So the speaker does not buy extra food.',
        sampleAnswerEs: 'Para no comprar comida de más.',
      },
      {
        id: 'q3',
        question: 'Which three items do they NOT have left?',
        questionEs: '¿Qué tres productos NO les quedan?',
        hintEs: 'Busca la cuarta oración con la palabra "any".',
        sampleAnswer: 'They do not have any milk, bread, or fresh fruit left.',
        sampleAnswerEs: 'Ya no les queda leche, pan ni fruta fresca.',
      },
      {
        id: 'q4',
        question: 'How does the speaker pay and carry the groceries home?',
        questionEs: '¿Cómo paga el hablante y cómo lleva las compras a casa?',
        hintEs: 'Lee la última oración del texto.',
        sampleAnswer: 'The speaker pays by card and carries everything home in reusable bags.',
        sampleAnswerEs: 'El hablante paga con tarjeta y lleva todo a casa en bolsas reutilizables.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'In my kitchen right now, I have some ___ and some ___.',
        instructionEs: 'Usa "some" con dos alimentos que sí tienes hoy (contables en plural o incontables).',
        example: 'In my kitchen right now, I have some coffee and some eggs.',
        exampleEs: 'Ahora mismo tengo algo de café y unos huevos en la cocina.',
      },
      {
        id: 'p2',
        template: 'I do not have any ___ or ___ today.',
        instructionEs: 'Usa "any" en una oración negativa sobre lo que te hace falta comprar.',
        example: 'I do not have any milk or apples today.',
        exampleEs: 'Hoy no tengo leche ni manzanas.',
      },
      {
        id: 'p3',
        template: 'At the supermarket, I usually pick up some ___ for my study week.',
        instructionEs: 'Cuenta qué sueles comprar para la semana de estudio.',
        example: 'At the supermarket, I usually pick up some oats and nuts for my study week.',
        exampleEs: 'En el supermercado suelo comprar avena y frutos secos para la semana de estudio.',
      },
    ],
    speaking: {
      title: 'My Weekly Grocery List (50s)',
      promptEs:
        'En 50 segundos, cuenta cómo haces las compras de la semana. Usa "some" en oraciones afirmativas y "any" en oraciones negativas.',
      promptEn:
        'Describe your weekly grocery shopping for 50 seconds using "some" in affirmative sentences and "any" in negative sentences.',
      durationSeconds: 50,
      guidingPoints: [
        'Say when and where you buy groceries',
        'Name two things you already have using "some"',
        'Name two things you don’t have using "any"',
        'Say what you put in your basket and how you pay',
      ],
      guidingPointsEs: [
        'Di cuándo y dónde haces las compras',
        'Nombra dos cosas que ya tienes usando "some"',
        'Nombra dos cosas que no tienes usando "any"',
        'Di qué echas en la canasta y cómo pagas',
      ],
    },
    grammar: {
      title: 'Sustantivos contables e incontables (some / any)',
      explanationEs:
        'Los sustantivos contables tienen plural (bananas, eggs) y los incontables no se cuentan por unidad ni llevan "-s" (milk, rice, bread, coffee). Usamos "some" en oraciones afirmativas con ambos tipos ("some rice", "some eggs"), y normalmente usamos "any" en negativas y preguntas ("We don’t have any milk"). En ofrecimientos y peticiones es común usar "some": "Would you like some coffee?".',
      examples: [
        {
          en: 'We have some rice and some olive oil.',
          es: 'Tenemos algo de arroz y aceite de oliva.',
        },
        {
          en: 'I put some bananas and eggs into my basket.',
          es: 'Pongo unos plátanos y huevos en mi canasta.',
        },
        {
          en: 'We do not have any milk or bread left.',
          es: 'Ya no nos queda leche ni pan.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la palabra correcta: "There isn’t ___ coffee in the kitchen."',
        promptEs: 'Elige la palabra correcta: "No hay café en la cocina."',
        options: ['some', 'any', 'a', 'many'],
        answer: 'any',
        feedbackEs:
          '¡Exacto! Usamos "any" porque la oración es negativa ("isn’t"). En este caso, "coffee" es incontable.',
      },
    },
  },
  {
    dayId: 14,
    date: '2027-01-14',
    month: 1,
    week: 2,
    level: 'A1',
    category: 'software',
    title: 'My First Git Repository',
    topicEs: 'Control de versiones básico con Git',
    reading: {
      sentences: [
        {
          en: 'Today I create my first Git repository for a small web project.',
          es: 'Hoy creo mi primer repositorio de Git para un proyecto web pequeño.',
        },
        {
          en: 'This folder on my laptop holds all my HTML and CSS files.',
          es: 'En esta carpeta de mi laptop tengo todos mis archivos HTML y CSS.',
        },
        {
          en: 'First, I run "git init" in the terminal to create the repository.',
          es: 'Primero ejecuto "git init" en la terminal para crear el repositorio.',
        },
        {
          en: 'These two new files look ready, so I stage them with "git add".',
          es: 'Estos dos archivos nuevos parecen listos, así que los preparo con "git add".',
        },
        {
          en: 'Then I write a short commit message that explains my changes.',
          es: 'Luego escribo un breve mensaje de commit que explica mis cambios.',
        },
        {
          en: 'That old folder called "project_final_v2" is gone forever, and I feel relieved.',
          es: 'Esa carpeta antigua llamada "project_final_v2" desapareció para siempre y me siento aliviado.',
        },
        {
          en: 'Those remote commits on GitHub keep my work organized and easy to share.',
          es: 'Con esos commits remotos en GitHub, puedo mantener mi trabajo organizado y compartirlo fácilmente.',
        },
      ],
      glossary: [
        {
          term: 'repository',
          translation: 'repositorio',
          pronunciation: '/rɪˈpɒzɪtəri/',
          usage: 'Clone the repository before writing code. (Clona el repositorio antes de escribir código.)',
        },
        {
          term: 'changes',
          translation: 'cambios',
          pronunciation: '/ˈtʃeɪndʒɪz/',
          usage: 'Review your changes before you commit. (Revisa tus cambios antes de hacer el commit.)',
        },
        {
          term: 'stage',
          translation: 'agregar archivos al área de preparación (antes del commit)',
          pronunciation: '/steɪdʒ/',
          usage: 'Stage only the files you want to commit. (Agrega al área de preparación solo los archivos que quieres incluir en el commit.)',
        },
        {
          term: 'commit message',
          translation: 'mensaje de commit',
          pronunciation: '/kəˈmɪt ˈmesɪdʒ/',
          usage: 'Write a clear commit message in English. (Escribe un mensaje de commit claro en inglés.)',
        },
        {
          term: 'relieved',
          translation: 'aliviado',
          pronunciation: '/rɪˈliːvd/',
          usage: 'I felt relieved when all tests passed. (Me sentí aliviado cuando todas las pruebas salieron bien.)',
        },
        {
          term: 'remote',
          translation: 'remoto (en la nube / servidor)',
          pronunciation: '/rɪˈməʊt/',
          usage: 'Push your branch to the remote server. (Sube tu rama al servidor remoto.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'Today I create my first Git repository.',
        es: 'Hoy creo mi primer repositorio de Git.',
        pronunciationTip: 'Acentúa la segunda sílaba en "re-PO-si-to-ry" (/rɪˈpɒzɪtəri/) y pronuncia "Git" con "g" fuerte.',
      },
      {
        en: 'This folder on my laptop holds all my files.',
        es: 'En esta carpeta de mi laptop tengo todos mis archivos.',
        pronunciationTip: 'Pronuncia "this" con vocal corta (/ðɪs/) y sopla suavemente la "h" de "holds".',
      },
      {
        en: 'These two new files look ready, so I stage them.',
        es: 'Estos dos archivos nuevos parecen listos, así que los preparo.',
        pronunciationTip: 'Alarga la vocal de "these" (/ðiːz/) para diferenciarla claramente de "this" (/ðɪs/).',
      },
      {
        en: 'Those remote commits on GitHub keep my work organized.',
        es: 'Con esos commits remotos en GitHub, mantengo organizado mi trabajo.',
        pronunciationTip: 'En "those" marca el diptongo /əʊ/ y la "z" final vibrada (/ðəʊz/).',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Which command does the speaker run to create the repository?',
        questionEs: '¿Qué comando ejecuta el hablante para crear el repositorio?',
        hintEs: 'Busca el comando entre comillas en la tercera oración.',
        sampleAnswer: 'First, the speaker runs "git init" in the terminal.',
        sampleAnswerEs: 'Primero, el hablante ejecuta "git init" en la terminal.',
      },
      {
        id: 'q2',
        question: 'How does the speaker stage the two new files?',
        questionEs: '¿Cómo prepara el hablante los dos archivos nuevos?',
        hintEs: 'Mira el final de la cuarta oración.',
        sampleAnswer: 'The speaker stages them with "git add".',
        sampleAnswerEs: 'El hablante los prepara con "git add".',
      },
      {
        id: 'q3',
        question: 'What does the short commit message explain?',
        questionEs: '¿Qué explica el mensaje breve del commit?',
        hintEs: 'Revisa la quinta oración.',
        sampleAnswer: 'It explains what the speaker changed.',
        sampleAnswerEs: 'Explica qué cambió el hablante.',
      },
      {
        id: 'q4',
        question: 'Why are the remote commits on GitHub helpful?',
        questionEs: '¿Por qué son útiles los commits remotos en GitHub?',
        hintEs: 'Lee la última oración del texto.',
        sampleAnswer: 'They keep the speaker’s work organized and easy to share.',
        sampleAnswerEs: 'Ayudan a mantener organizado el trabajo del hablante y facilitan que lo comparta.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'This ___ on my computer is my main project right now.',
        instructionEs: 'Usa "this" para señalar un proyecto o una carpeta que tienes cerca. Va en singular.',
        example: 'This folder on my computer is my main project right now.',
        exampleEs: 'En esta carpeta de mi computadora tengo el proyecto en el que más trabajo ahora.',
      },
      {
        id: 'p2',
        template: 'These ___ are ready for my next commit.',
        instructionEs: 'Usa "these" para referirte a archivos o cambios en plural en los que estás trabajando.',
        example: 'These three TypeScript files are ready for my next commit.',
        exampleEs: 'Estos tres archivos de TypeScript están listos para mi próximo commit.',
      },
      {
        id: 'p3',
        template: 'Those ___ on GitHub help me ___.',
        instructionEs: 'Usa "those" para hablar de repositorios o commits remotos (en plural y más lejanos).',
        example: 'Those public repositories on GitHub help me show my portfolio.',
        exampleEs: 'Esos repositorios públicos en GitHub me ayudan a mostrar mi portafolio.',
      },
    ],
    speaking: {
      title: 'My Basic Git Workflow (50s)',
      promptEs:
        "Explica tu flujo de trabajo básico con Git durante 50 segundos usando demostrativos (this, that, these, those) para referirte a carpetas, archivos y commits.",
      promptEn:
        'Explain your basic Git workflow for 50 seconds using demonstratives (this, that, these, those) to refer to folders, files, and commits.',
      durationSeconds: 50,
      guidingPoints: [
        'Point to your local project folder using "this"',
        'Explain the commands "git init" and "git add"',
        'Refer to your changed files using "these"',
        'Mention one remote commit on GitHub with "that" or several with "those"',
      ],
      guidingPointsEs: [
        'Usa "this" para señalar la carpeta del proyecto que tienes en tu computadora',
        'Explica los comandos "git init" y "git add"',
        'Refiérete a tus archivos modificados usando "these"',
        'Menciona un commit remoto de GitHub con «that» o varios con «those»',
      ],
    },
    grammar: {
      title: 'Demostrativos (this, that, these, those)',
      explanationEs:
        'Los demostrativos indican si hablas de una cosa o de varias y si están cerca o lejos. Para lo que está cerca, usa "this" en singular (this folder) y "these" en plural (these files). Para lo que está lejos, usa "that" en singular (that old folder) y "those" en plural (those remote commits).',
      examples: [
        {
          en: 'This folder holds all my HTML files.',
          es: 'Esta carpeta contiene todos mis archivos HTML.',
        },
        {
          en: 'These two new files look ready.',
          es: 'Estos dos archivos nuevos parecen listos.',
        },
        {
          en: 'Those remote commits on GitHub keep my work organized.',
          es: 'Con esos commits remotos en GitHub, mantengo organizado mi trabajo.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Completa la oración señalando archivos en plural que tienes abiertos frente a ti: "___ files need a quick commit."',
        promptEs: 'Completa la oración para señalar varios archivos abiertos frente a ti: "___ archivos necesitan un commit rápido."',
        options: ['This', 'That', 'These', 'Those'],
        answer: 'These',
        feedbackEs:
          '¡Correcto! "Files" está en plural y los tienes frente a ti (cerca), así que usamos "These".',
      },
    },
  },
]
