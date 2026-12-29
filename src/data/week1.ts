import type { DayLesson } from '../types/curriculum'

export const week1Lessons: DayLesson[] = [
  {
    dayId: 0,
    date: '2026-12-31',
    month: 0,
    week: 0,
    level: 'A1',
    category: 'diagnostic',
    title: 'My Starting Point in English',
    topicEs: 'Diagnóstico inicial y grabación inicial (60 s)',
    reading: {
      sentences: [
        {
          en: 'Today is December 31, and I am ready for a new challenge.',
          es: 'Hoy es 31 de diciembre y estoy listo para un nuevo reto.',
        },
        {
          en: 'My name is Alex, and I am a software engineering student.',
          es: 'Mi nombre es Alex y soy estudiante de ingeniería de software.',
        },
        {
          en: 'English is very important for my future career in technology.',
          es: 'El inglés es muy importante para mi futura carrera en tecnología.',
        },
        {
          en: 'Right now, my English is basic, and speaking is sometimes difficult for me.',
          es: 'Ahora mismo mi inglés es básico y hablar a veces es difícil para mí.',
        },
        {
          en: 'That is completely normal because this is Day Zero of my ninety-day plan.',
          es: 'Eso es completamente normal porque este es el Día Cero de mi plan de noventa días.',
        },
        {
          en: 'My main goal is to speak with more confidence every single week.',
          es: 'Mi meta principal es hablar con más confianza cada semana.',
        },
        {
          en: 'I record my voice today so I can compare it with my recording on Day Ninety.',
          es: 'Hoy grabo mi voz para poder compararla con mi grabación del día noventa.',
        },
        {
          en: 'Small daily habits are powerful, and I am excited to track my progress.',
          es: 'Los pequeños hábitos diarios son poderosos y estoy emocionado por registrar mi progreso.',
        },
      ],
      glossary: [
        {
          term: 'challenge',
          translation: 'reto / desafío',
          pronunciation: '/ˈtʃælɪndʒ/',
          usage: 'Learning a new language is a fun challenge. (Aprender un nuevo idioma es un reto divertido.)',
        },
        {
          term: 'career',
          translation: 'carrera profesional',
          pronunciation: '/kəˈrɪər/',
          usage: 'She wants to build a successful career in software. (Ella quiere forjarse una carrera exitosa en el sector del software.)',
        },
        {
          term: 'confidence',
          translation: 'confianza / seguridad',
          pronunciation: '/ˈkɒnfɪdəns/',
          usage: 'Practice gives you more confidence when speaking. (La práctica te da más confianza al hablar.)',
        },
        {
          term: 'daily habits',
          translation: 'hábitos diarios',
          pronunciation: '/ˈdeɪli ˈhæbɪts/',
          usage: 'Good daily habits help you improve fast. (Los buenos hábitos diarios te ayudan a mejorar rápido.)',
        },
        {
          term: 'progress',
          translation: 'progreso / avance',
          pronunciation: '/ˈprəʊɡres/',
          usage: 'I am happy with my progress this month. (Estoy contento con mi progreso este mes.)',
        },
        {
          term: 'ready',
          translation: 'listo / preparado',
          pronunciation: '/ˈredi/',
          usage: 'I am ready to start Day Zero today. (Estoy listo para empezar el Día Cero hoy.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'I am ready for a new challenge.',
        es: 'Estoy listo para un nuevo reto.',
        pronunciationTip: 'Une "I am" suavemente y pronuncia "challenge" con "ch" fuerte: /ˈtʃælɪndʒ/.',
      },
      {
        en: 'I am a software engineering student.',
        es: 'Soy estudiante de ingeniería de software.',
        pronunciationTip: 'No agregues una "e" antes de "student"; empieza directo con /s/: /ˈstjuːdənt/.',
      },
      {
        en: 'English is very important for my future career.',
        es: 'El inglés es muy importante para mi futura carrera.',
        pronunciationTip: 'En "important" marca la sílaba del medio: im-POR-tant. En "career" acentúa el final: ca-REER.',
      },
      {
        en: 'My main goal is to speak with more confidence.',
        es: 'Mi meta principal es hablar con más confianza.',
        pronunciationTip: 'Alarga ligeramente la vocal de "speak" (/spiːk/) y marca la primera sílaba de "CON-fi-dence".',
      },
      {
        en: 'Small daily habits are powerful.',
        es: 'Los pequeños hábitos diarios son poderosos.',
        pronunciationTip: 'Empieza "small" directo en /s/ (sin "e") y pronuncia la "h" de "habits" como una exhalación suave.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What does Alex study?',
        questionEs: '¿Qué estudia Alex?',
        hintEs: 'Busca la segunda oración para ver su carrera.',
        sampleAnswer: 'Alex is a software engineering student.',
        sampleAnswerEs: 'Alex es estudiante de ingeniería de software.',
      },
      {
        id: 'q2',
        question: 'Why is English important for Alex?',
        questionEs: '¿Por qué es importante el inglés para Alex?',
        hintEs: 'Piensa en el futuro profesional que menciona en la lectura.',
        sampleAnswer: 'English is very important for Alex’s future career in technology.',
        sampleAnswerEs: 'El inglés es muy importante para la futura carrera de Alex en tecnología.',
      },
      {
        id: 'q3',
        question: 'How is Alex’s English right now?',
        questionEs: '¿Cómo es el inglés de Alex ahora mismo?',
        hintEs: 'Observa cómo describe su nivel actual y el acto de hablar.',
        sampleAnswer: 'Right now, Alex’s English is basic, and speaking is sometimes difficult.',
        sampleAnswerEs: 'Ahora mismo el inglés de Alex es básico y hablar a veces es difícil.',
      },
      {
        id: 'q4',
        question: 'What is Alex’s main goal for this ninety-day plan?',
        questionEs: '¿Cuál es la meta principal de Alex para este plan de noventa días?',
        hintEs: 'Revisa la sexta oración sobre lo que quiere lograr cada semana.',
        sampleAnswer: 'Alex’s main goal is to speak with more confidence every week.',
        sampleAnswerEs: 'La meta principal de Alex es hablar con más confianza cada semana.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'My name is ___, and I am a ___ student.',
        instructionEs: 'Preséntate con tu nombre y di qué estudias. Si trabajas, puedes cambiar «a ___ student» por tu profesión.',
        example: 'My name is Carlos, and I am a software engineering student.',
        exampleEs: 'Mi nombre es Carlos y soy estudiante de ingeniería de software.',
      },
      {
        id: 'p2',
        template: 'Right now, my English is ___, and ___ is difficult for me.',
        instructionEs: 'Describe tu nivel actual y qué habilidad te cuesta más (speaking, listening, reading).',
        example: 'Right now, my English is basic, and speaking in meetings is difficult for me.',
        exampleEs: 'Ahora mismo mi inglés es básico y hablar en reuniones es difícil para mí.',
      },
      {
        id: 'p3',
        template: 'My main goal for these 90 days is to ___.',
        instructionEs: 'Escribe tu objetivo principal para estos 90 días de práctica.',
        example: 'My main goal for these 90 days is to explain my code projects in English.',
        exampleEs: 'Mi meta principal en estos 90 días es explicar mis proyectos de código en inglés.',
      },
    ],
    speaking: {
      title: 'Baseline Recording: Day 0 Introduction (60s)',
      promptEs:
        "Graba una presentación inicial de 60 segundos: di tu nombre, qué estudias, tu nivel actual de inglés y tu meta para los próximos 90 días.",
      promptEn:
        'Record a 60-second baseline introduction: say your name, what you study, your current English level, and your goal for the next 90 days.',
      durationSeconds: 60,
      guidingPoints: [
        'Say your name and where you are from',
        'Mention what you study or work on',
        'Describe your current level in English',
        'Share your main goal for the next 90 days',
      ],
      guidingPointsEs: [
        'Di tu nombre y de dónde eres',
        'Menciona qué estudias o en qué trabajas',
        'Describe tu nivel actual de inglés',
        'Comparte tu meta principal para los próximos 90 días',
      ],
    },
    grammar: {
      title: 'Verbo to be (am / is / are)',
      explanationEs:
        'En inglés usamos el verbo "to be" para presentarnos, describir cómo estamos y decir qué somos. Usa "am" con I, "is" con he/she/it (o sustantivos en singular), y "are" con you/we/they (o sustantivos en plural).',
      examples: [
        {
          en: 'I am a software engineering student.',
          es: 'Soy estudiante de ingeniería de software.',
        },
        {
          en: 'English is very important for my career.',
          es: 'El inglés es muy importante para mi carrera.',
        },
        {
          en: 'Small daily habits are powerful.',
          es: 'Los pequeños hábitos diarios son poderosos.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Completa la oración: "My daily habits ___ very important for my progress in English."',
        promptEs: 'Completa la oración: "Mis hábitos diarios ___ muy importantes para mi progreso en inglés."',
        options: ['am', 'is', 'are', 'be'],
        answer: 'are',
        feedbackEs:
          '¡Correcto! "My daily habits" está en plural (equivalente a "they"), por eso usamos "are".',
      },
    },
  },
  {
    dayId: 1,
    date: '2027-01-01',
    month: 1,
    week: 1,
    level: 'A1',
    category: 'everyday',
    title: 'A Fresh Start on January First',
    topicEs: 'Nuevo comienzo y metas para el año',
    reading: {
      sentences: [
        {
          en: 'Happy New Year! Today is January first, and the city is quiet.',
          es: '¡Feliz Año Nuevo! Hoy es primero de enero y la ciudad está tranquila.',
        },
        {
          en: 'I am already awake. It is early, and I am not tired at all.',
          es: 'Ya estoy despierto. Es temprano y no estoy nada cansado.',
        },
        {
          en: 'The morning air is cool, and the sky is bright and clear.',
          es: 'El aire de la mañana está fresco y el cielo está luminoso y despejado.',
        },
        {
          en: 'I am not busy at university today, so I have free time.',
          es: 'Hoy no tengo mucho que hacer en la universidad, así que tengo tiempo libre.',
        },
        {
          en: 'Are my goals for this year too big? No, they are simple and clear.',
          es: '¿Son demasiado grandes mis metas para este año? No, son simples y claras.',
        },
        {
          en: 'First, I want to study English for twenty minutes every morning.',
          es: 'Primero, quiero estudiar inglés durante veinte minutos cada mañana.',
        },
        {
          en: 'Second, I want to build small software projects and stay consistent.',
          es: 'Segundo, quiero desarrollar pequeños proyectos de software y mantenerme constante.',
        },
        {
          en: 'This is a fresh start, and I am proud of my first step.',
          es: 'Este es un nuevo comienzo y estoy orgulloso de mi primer paso.',
        },
      ],
      glossary: [
        {
          term: 'awake',
          translation: 'despierto',
          pronunciation: '/əˈweɪk/',
          usage: 'I am wide awake at seven o’clock. (Estoy completamente despierto a las siete.)',
        },
        {
          term: 'quiet',
          translation: 'tranquilo / silencioso',
          pronunciation: '/ˈkwaɪət/',
          usage: 'The library is very quiet in the morning. (La biblioteca está muy tranquila por la mañana.)',
        },
        {
          term: 'busy',
          translation: 'ocupado / agitado',
          pronunciation: '/ˈbɪzi/',
          usage: 'Monday is always a busy day for me. (El lunes siempre es un día ocupado para mí.)',
        },
        {
          term: 'consistent',
          translation: 'constante / disciplinado',
          pronunciation: '/kənˈsɪstənt/',
          usage: 'Be consistent with your daily practice. (Sé constante con tu práctica diaria.)',
        },
        {
          term: 'fresh start',
          translation: 'nuevo comienzo',
          pronunciation: '/freʃ stɑːrt/',
          usage: 'January is a great time for a fresh start. (Enero es un gran momento para un nuevo comienzo.)',
        },
        {
          term: 'proud',
          translation: 'orgulloso',
          pronunciation: '/praʊd/',
          usage: 'I am proud of my first website. (Estoy orgulloso de mi primer sitio web.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'Today is January first, and the city is quiet.',
        es: 'Hoy es primero de enero y la ciudad está tranquila.',
        pronunciationTip: 'En "quiet" separa suavemente dos sílabas: KWAI-et (/ˈkwaɪət/).',
      },
      {
        en: 'I am already awake. It is early, and I am not tired at all.',
        es: 'Ya estoy despierto. Es temprano y no estoy nada cansado.',
        pronunciationTip: 'Une "not tired" sin hacer una pausa entre las dos palabras y enlaza "at all" como "a-tall".',
      },
      {
        en: 'Are my goals for this year too big?',
        es: '¿Son demasiado grandes mis metas para este año?',
        pronunciationTip: 'Sube ligeramente la entonación al final porque es una pregunta de sí o no.',
      },
      {
        en: 'This is a fresh start, and I am proud of my first step.',
        es: 'Este es un nuevo comienzo y estoy orgulloso de mi primer paso.',
        pronunciationTip: 'Enlaza "proud of" como "prou-dov" y evita agregar "e" antes de "step".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'How is the city on January first?',
        questionEs: '¿Cómo está la ciudad el primero de enero?',
        hintEs: 'Mira la primera oración de la lectura.',
        sampleAnswer: 'The city is quiet on January first.',
        sampleAnswerEs: 'La ciudad está tranquila el primero de enero.',
      },
      {
        id: 'q2',
        question: 'Is the speaker tired this morning?',
        questionEs: '¿Está cansado el hablante esta mañana?',
        hintEs: 'Revisa la segunda oración para responder con "to be" en negativo.',
        sampleAnswer: 'No, the speaker is not tired at all.',
        sampleAnswerEs: 'No, el hablante no está cansado en absoluto.',
      },
      {
        id: 'q3',
        question: 'How long does the speaker want to study English every morning?',
        questionEs: '¿Cuánto tiempo quiere estudiar inglés el hablante cada mañana?',
        hintEs: 'Busca la cantidad de minutos en la primera meta.',
        sampleAnswer: 'The speaker wants to study English for twenty minutes every morning.',
        sampleAnswerEs: 'El hablante quiere estudiar inglés durante veinte minutos cada mañana.',
      },
      {
        id: 'q4',
        question: 'What is the speaker’s second goal for the year?',
        questionEs: '¿Cuál es la segunda meta del hablante para el año?',
        hintEs: 'Fíjate en la séptima oración sobre proyectos y constancia.',
        sampleAnswer: 'The second goal is to build small software projects and stay consistent.',
        sampleAnswerEs: 'La segunda meta es desarrollar pequeños proyectos de software y mantenerse constante.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Today I am ___, and I am not ___.',
        instructionEs: 'Usa dos adjetivos para describir cómo te sientes hoy (por ejemplo: motivated, stressed).',
        example: 'Today I am motivated, and I am not nervous about speaking English.',
        exampleEs: 'Hoy estoy motivado y no estoy nervioso por hablar inglés.',
      },
      {
        id: 'p2',
        template: 'My goals for this year are ___ and ___.',
        instructionEs: 'Describe tus metas usando dos adjetivos simples o dos frases cortas.',
        example: 'My goals for this year are realistic and exciting.',
        exampleEs: 'Mis metas para este año son realistas y emocionantes.',
      },
      {
        id: 'p3',
        template: 'This year I want to build ___ and stay ___.',
        instructionEs: "Escribe qué quieres crear este año y qué actitud quieres mantener. Después de “stay”, usa un adjetivo.",
        example: 'This year I want to build a portfolio app and stay consistent.',
        exampleEs: 'Este año quiero crear una aplicación para mi portafolio y mantenerme constante.',
      },
    ],
    speaking: {
      title: 'My New Year Goals (45s)',
      promptEs:
        "Habla durante 45 segundos sobre tu nuevo comienzo de hoy, cómo te sientes y dos metas sencillas para este año.",
      promptEn:
        'Talk for 45 seconds about your fresh start today, how you feel, and two simple goals for this year.',
      durationSeconds: 45,
      guidingPoints: [
        'Say how your day is right now (quiet, busy, calm)',
        "Say how you feel and use “I am not…” to describe how you do not feel",
        "Share one English goal for this year",
        'Share one coding or study goal for this year',
      ],
      guidingPointsEs: [
        'Di cómo está tu día ahora mismo (tranquilo, ocupado, calmado)',
        "Di cómo te sientes y usa «I am not…» para expresar cómo no te sientes",
        "Comparte una meta de inglés para este año",
        'Comparte una meta de programación o estudio para este año',
      ],
    },
    grammar: {
      title: 'Verbo to be en negativo y preguntas',
      explanationEs:
        'Para negar con "to be", solo añade "not" después del verbo (I am not, it is not / isn’t, they are not / aren’t). Para hacer preguntas de sí/no, mueve el verbo "to be" al inicio de la oración antes del sujeto.',
      examples: [
        {
          en: 'I am not tired at all.',
          es: 'No estoy cansado en absoluto.',
        },
        {
          en: 'I am not busy at university today.',
          es: 'Hoy no tengo mucho que hacer en la universidad.',
        },
        {
          en: 'Are my goals for this year too big?',
          es: '¿Son demasiado grandes mis metas para este año?',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa la pregunta: "___ you ready for Day 1?"',
        promptEs: 'Completa la pregunta: "¿___ listo para el Día 1?"',
        answer: 'Are',
        acceptedAnswers: ['Are', 'are'],
        feedbackEs:
          '¡Exacto! Para preguntar con "you", colocamos "Are" al principio: "Are you ready for Day 1?".',
      },
    },
  },
  {
    dayId: 2,
    date: '2027-01-02',
    month: 1,
    week: 1,
    level: 'A1',
    category: 'software',
    title: 'My Programming Desk Setup',
    topicEs: 'Mi escritorio y equipo para programar',
    reading: {
      sentences: [
        {
          en: 'My programming desk is my favorite place in the house.',
          es: 'Mi escritorio de programación es mi lugar favorito en la casa.',
        },
        {
          en: 'There is a wooden table next to a big window with natural light.',
          es: 'Hay una mesa de madera junto a una gran ventana con luz natural.',
        },
        {
          en: 'In the center, there is a laptop on a metal stand. Next to it, there is an external monitor.',
          es: 'En el centro hay una laptop sobre un soporte metálico. A su lado hay un monitor externo.',
        },
        {
          en: 'There are two speakers on the sides, plus a mechanical keyboard and a wireless mouse.',
          es: 'Hay dos bocinas a los lados, además de un teclado mecánico y un ratón inalámbrico.',
        },
        {
          en: 'Next to the keyboard, there is a small notebook and a black pen for jotting down ideas.',
          es: 'Junto al teclado hay una libreta pequeña y un bolígrafo negro para anotar ideas.',
        },
        {
          en: 'There are no messy cables on the desk because I organize them every week.',
          es: 'No hay cables desordenados en el escritorio porque los organizo cada semana.',
        },
        {
          en: 'A clean workspace helps me focus on my code and learn faster.',
          es: 'Un espacio de trabajo limpio me ayuda a concentrarme en mi código y aprender más rápido.',
        },
      ],
      glossary: [
        {
          term: 'desk',
          translation: 'escritorio',
          pronunciation: '/desk/',
          usage: 'My desk is near the window. (Mi escritorio está cerca de la ventana.)',
        },
        {
          term: 'laptop',
          translation: 'computadora portátil',
          pronunciation: '/ˈlæptɒp/',
          usage: 'I bring my laptop to every class. (Llevo mi laptop a cada clase.)',
        },
        {
          term: 'keyboard',
          translation: 'teclado',
          pronunciation: '/ˈkiːbɔːrd/',
          usage: 'This keyboard is very comfortable for typing code. (Este teclado es muy cómodo para escribir código.)',
        },
        {
          term: 'wireless',
          translation: 'inalámbrico',
          pronunciation: '/ˈwaɪərləs/',
          usage: 'I use a wireless mouse and headphones. (Uso un ratón y audífonos inalámbricos.)',
        },
        {
          term: 'workspace',
          translation: 'espacio de trabajo',
          pronunciation: '/ˈwɜːrkspeɪs/',
          usage: 'A quiet workspace improves my concentration. (Un espacio de trabajo tranquilo mejora mi concentración.)',
        },
        {
          term: 'focus',
          translation: 'concentrarse / enfocarse',
          pronunciation: '/ˈfəʊkəs/',
          usage: 'Soft music helps me focus while studying. (La música suave me ayuda a concentrarme mientras estudio.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'My programming desk is my favorite place in the house.',
        es: 'Mi escritorio de programación es mi lugar favorito en la casa.',
        pronunciationTip: 'En "favorite" di solo dos o tres sílabas suaves: FEI-vrit (/ˈfeɪvrɪt/).',
      },
      {
        en: 'There is a laptop on a metal stand.',
        es: 'Hay una laptop sobre un soporte metálico.',
        pronunciationTip: 'Pronuncia la "th" de "there" con la lengua suavemente entre los dientes y une "there is".',
      },
      {
        en: 'There are two speakers on the sides.',
        es: 'Hay dos bocinas a los lados.',
        pronunciationTip: 'Di "speakers" sin vocal inicial ("e") y alarga la vocal /iː/: /ˈspiːkərz/.',
      },
      {
        en: 'A clean workspace helps me focus on my code.',
        es: 'Un espacio de trabajo limpio me ayuda a concentrarme en mi código.',
        pronunciationTip: 'Pronuncia "work" con vocal central (/wɜːrk/) y marca la "s" final de "helps".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Where is the wooden table located?',
        questionEs: '¿Dónde está ubicada la mesa de madera?',
        hintEs: 'Revisa la segunda oración para ver qué hay al lado de la mesa.',
        sampleAnswer: 'The wooden table is next to a big window with natural light.',
        sampleAnswerEs: 'La mesa de madera está junto a una gran ventana con luz natural.',
      },
      {
        id: 'q2',
        question: 'What is in the center of the desk, and what is next to it?',
        questionEs: '¿Qué hay en el centro del escritorio y qué hay a su lado?',
        hintEs: 'Mira la tercera oración (son dos dispositivos).',
        sampleAnswer: 'There is a laptop on a metal stand. Next to it, there is an external monitor.',
        sampleAnswerEs: 'Hay una laptop sobre un soporte metálico. A su lado hay un monitor externo.',
      },
      {
        id: 'q3',
        question: 'Why are there no messy cables on the desk?',
        questionEs: '¿Por qué no hay cables desordenados en el escritorio?',
        hintEs: 'Busca la palabra "because" en la sexta oración.',
        sampleAnswer: 'Because the narrator organizes the cables every week.',
        sampleAnswerEs: 'Porque el narrador organiza los cables cada semana.',
      },
      {
        id: 'q4',
        question: 'How does a clean workspace help the narrator?',
        questionEs: '¿Cómo ayuda un espacio de trabajo limpio al narrador?',
        hintEs: 'Lee la última oración del texto.',
        sampleAnswer: 'A clean workspace helps the narrator focus on code and learn faster.',
        sampleAnswerEs: 'Un espacio de trabajo limpio ayuda al narrador a concentrarse en el código y aprender más rápido.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'On my desk, there is a ___ and a ___.',
        instructionEs: 'Menciona dos objetos en singular que tienes en tu escritorio ahora mismo.',
        example: 'On my desk, there is a laptop and a blue coffee mug.',
        exampleEs: 'En mi escritorio hay una laptop y una taza de café azul.',
      },
      {
        id: 'p2',
        template: 'There are ___ next to my computer.',
        instructionEs: 'Menciona objetos en plural usando "There are".',
        example: 'There are two notebooks and three pens next to my computer.',
        exampleEs: 'Hay dos libretas y tres bolígrafos junto a mi computadora.',
      },
      {
        id: 'p3',
        template: 'A ___ workspace helps me focus on ___.',
        instructionEs: 'Describe cómo te gusta tu lugar de estudio y en qué te ayuda a concentrarte.',
        example: 'A quiet workspace helps me focus on my Python exercises.',
        exampleEs: 'Un espacio de trabajo tranquilo me ayuda a concentrarme en mis ejercicios de Python.',
      },
    ],
    speaking: {
      title: 'Tour of My Desk Setup (45s)',
      promptEs:
        "Haz un recorrido de 45 segundos por tu escritorio de estudio o programación usando \"There is\" y \"There are\".",
      promptEn:
        'Give a 45-second tour of your study or coding desk using "There is" and "There are".',
      durationSeconds: 45,
      guidingPoints: [
        'Say where your desk or study space is',
        'Name two singular items using "There is..."',
        'Name plural items using "There are..."',
        'Explain why you like or want to improve your setup',
      ],
      guidingPointsEs: [
        'Di dónde está tu escritorio o espacio de estudio',
        'Nombra dos objetos en singular usando "There is..."',
        'Nombra objetos en plural usando "There are..."',
        'Explica por qué te gusta o quieres mejorar tu espacio de trabajo',
      ],
    },
    grammar: {
      title: 'There is / There are',
      explanationEs:
        'Usamos "There is" (hay) con sustantivos en singular o incontables, y "There are" (hay) con sustantivos en plural. Es la estructura básica para describir lugares, escritorios, habitaciones o pantallas.',
      examples: [
        {
          en: 'There is a laptop on a metal stand.',
          es: 'Hay una laptop sobre un soporte metálico.',
        },
        {
          en: 'There are two speakers on the sides.',
          es: 'Hay dos bocinas a los lados.',
        },
        {
          en: 'There are no messy cables on the desk.',
          es: 'No hay cables desordenados en el escritorio.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la opción correcta: "___ three monitors in the computer lab."',
        promptEs: 'Elige la opción correcta: "___ tres monitores en el laboratorio de computación."',
        options: ['There is', 'There are', 'There am', 'It is'],
        answer: 'There are',
        feedbackEs:
          '¡Muy bien! "Three monitors" es plural, por lo que debemos usar "There are".',
      },
    },
  },
  {
    dayId: 3,
    date: '2027-01-03',
    month: 1,
    week: 1,
    level: 'A1',
    category: 'everyday',
    title: 'My Morning Coffee Routine',
    topicEs: 'Rutina de la mañana antes de estudiar',
    reading: {
      sentences: [
        {
          en: 'Every morning, I wake up at six thirty and open my curtains.',
          es: 'Cada mañana me despierto a las seis y media y abro mis cortinas.',
        },
        {
          en: 'First, I drink a tall glass of cold water to wake myself up.',
          es: 'Primero tomo un vaso alto de agua fría para despejarme.',
        },
        {
          en: 'Then I walk to the kitchen and make a cup of freshly brewed black coffee.',
          es: 'Luego camino a la cocina y preparo una taza de café negro recién hecho.',
        },
        {
          en: 'I love the comforting smell of coffee while the house is still peaceful.',
          es: 'Me encanta el aroma reconfortante del café mientras la casa todavía está en paz.',
        },
        {
          en: 'My friends and I often talk about our morning routines at university.',
          es: 'Mis amigos y yo a menudo hablamos sobre nuestras rutinas de la mañana en la universidad.',
        },
        {
          en: 'We do not check social media right away because it wastes time.',
          es: 'No revisamos las redes sociales de inmediato porque hace perder tiempo.',
        },
        {
          en: 'Instead, I sit at my desk, drink my coffee, and review my English notes.',
          es: 'En cambio, me siento en mi escritorio, tomo mi café y repaso mis apuntes de inglés.',
        },
      ],
      glossary: [
        {
          term: 'wake up',
          translation: 'despertarse',
          pronunciation: '/weɪk ʌp/',
          usage: 'I wake up early on weekdays. (Me despierto temprano entre semana.)',
        },
        {
          term: 'kitchen',
          translation: 'cocina',
          pronunciation: '/ˈkɪtʃɪn/',
          usage: 'We make breakfast in the kitchen. (Preparamos el desayuno en la cocina.)',
        },
        {
          term: 'smell',
          translation: 'olor / aroma',
          pronunciation: '/smel/',
          usage: 'The smell of fresh bread is amazing. (El olor del pan fresco es increíble.)',
        },
        {
          term: 'peaceful',
          translation: 'tranquilo / en paz',
          pronunciation: '/ˈpiːsfəl/',
          usage: 'Early mornings feel calm and peaceful. (Las mañanas tempranas se sienten tranquilas y en paz.)',
        },
        {
          term: 'wastes time',
          translation: 'pierde tiempo / desperdicia tiempo',
          pronunciation: '/weɪsts taɪm/',
          usage: 'Scrolling all morning wastes time. (Hacer scroll toda la mañana desperdicia tiempo.)',
        },
        {
          term: 'review',
          translation: 'repasar / revisar',
          pronunciation: '/rɪˈvjuː/',
          usage: 'I review my flashcards before class. (Repaso mis tarjetas antes de clase.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'Every morning, I wake up at six thirty.',
        es: 'Cada mañana me despierto a las seis y media.',
        pronunciationTip: 'Enlaza "wake up at" con fluidez: "wei-ka-pat", y pronuncia "thirty" con "th" suave.',
      },
      {
        en: 'I drink a tall glass of cold water.',
        es: 'Tomo un vaso alto de agua fría.',
        pronunciationTip: 'En "water", la "t" en inglés americano suena como una "r" suave del español: /ˈwɔːɾər/.',
      },
      {
        en: 'Then I walk to the kitchen and make a cup of freshly brewed black coffee.',
        es: 'Luego camino a la cocina y preparo una taza de café negro recién hecho.',
        pronunciationTip: 'La "l" de "walk" es muda (/wɔːk/); no la pronuncies.',
      },
      {
        en: 'I sit at my desk and review my English notes.',
        es: 'Me siento en mi escritorio y repaso mis apuntes de inglés.',
        pronunciationTip: 'Pronuncia "review" con acento en la segunda sílaba: ri-VIU (/rɪˈvjuː/).',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What time does the speaker wake up every morning?',
        questionEs: '¿A qué hora se despierta el hablante cada mañana?',
        hintEs: 'Busca la hora exacta en la primera oración.',
        sampleAnswer: 'The speaker wakes up at six thirty every morning.',
        sampleAnswerEs: 'El hablante se despierta a las seis y media cada mañana.',
      },
      {
        id: 'q2',
        question: 'What does the speaker drink before coffee?',
        questionEs: '¿Qué toma el hablante antes del café?',
        hintEs: 'Fíjate en la palabra "First" en la segunda oración.',
        sampleAnswer: 'First, the speaker drinks a tall glass of cold water.',
        sampleAnswerEs: 'Primero, el hablante toma un vaso alto de agua fría.',
      },
      {
        id: 'q3',
        question: 'Why do the speaker and their friends avoid social media right away?',
        questionEs: '¿Por qué el hablante y sus amigos evitan las redes sociales de inmediato?',
        hintEs: 'Mira la sexta oración después de "because".',
        sampleAnswer: 'Because checking social media right away wastes time.',
        sampleAnswerEs: 'Porque revisar las redes sociales de inmediato hace perder tiempo.',
      },
      {
        id: 'q4',
        question: 'What does the speaker do while drinking coffee at the desk?',
        questionEs: '¿Qué hace el hablante mientras toma café en el escritorio?',
        hintEs: 'Lee el final de la última oración.',
        sampleAnswer: 'The speaker reviews English notes at the desk.',
        sampleAnswerEs: 'El hablante repasa sus apuntes de inglés en el escritorio.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Every morning, I wake up at ___ and ___.',
        instructionEs: 'Cuenta a qué hora te despiertas y la primera acción que haces.',
        example: 'Every morning, I wake up at seven and brush my teeth.',
        exampleEs: 'Cada mañana me despierto a las siete y me cepillo los dientes.',
      },
      {
        id: 'p2',
        template: 'First, I drink ___, and then I ___.',
        instructionEs: 'Describe tu bebida matutina y el siguiente paso de tu rutina.',
        example: 'First, I drink water, and then I make tea.',
        exampleEs: 'Primero tomo agua y luego preparo té.',
      },
      {
        id: 'p3',
        template: 'Before I study code, I review ___.',
        instructionEs: 'Escribe qué revisas antes de sentarte a programar o estudiar.',
        example: 'Before I study code, I review my task list and my English notes.',
        exampleEs: 'Antes de estudiar código, repaso mi lista de tareas y mis apuntes de inglés.',
      },
    ],
    speaking: {
      title: 'My Morning Routine (45s)',
      promptEs:
        "Describe tu rutina matutina paso a paso durante 45 segundos usando verbos en presente simple.",
      promptEn:
        'Describe your morning routine step by step for 45 seconds using Present Simple verbs.',
      durationSeconds: 45,
      guidingPoints: [
        'Say what time you wake up',
        'Mention what you drink or eat first',
        'Mention one habit you avoid in the morning',
        'Say how you start your study or coding session',
      ],
      guidingPointsEs: [
        'Di a qué hora te despiertas',
        'Menciona qué tomas o comes primero',
        'Menciona un hábito que evitas por la mañana',
        'Di cómo empiezas tu sesión de estudio o programación',
      ],
    },
    grammar: {
      title: 'Present Simple (I / you / we / they)',
      explanationEs:
        'Usamos el Present Simple para hablar de rutinas, hábitos y hechos diarios. Con los sujetos "I, you, we, they", el verbo se mantiene en su forma base (sin agregar "-s").',
      examples: [
        {
          en: 'I wake up at six thirty every morning.',
          es: 'Me despierto a las seis y media cada mañana.',
        },
        {
          en: 'My friends and I often talk about our routines.',
          es: 'Mis amigos y yo a menudo hablamos sobre nuestras rutinas.',
        },
        {
          en: 'We review our notes before class.',
          es: 'Repasamos nuestros apuntes antes de clase.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige el verbo correcto: "Every morning, I ___ a cup of freshly brewed coffee."',
        promptEs: 'Elige el verbo correcto: "Cada mañana, yo ___ una taza de café recién hecho."',
        options: ['makes', 'making', 'make', 'am make'],
        answer: 'make',
        feedbackEs:
          '¡Perfecto! Con el pronombre "I" en Present Simple usamos la forma base del verbo: "make".',
      },
    },
  },
  {
    dayId: 4,
    date: '2027-01-04',
    month: 1,
    week: 1,
    level: 'A1',
    category: 'software',
    title: 'A Day with VS Code and Terminal',
    topicEs: 'Herramientas diarias de código',
    reading: {
      sentences: [
        {
          en: 'My classmate Sofia writes code for two hours every afternoon.',
          es: 'Mi compañera Sofía escribe código durante dos horas cada tarde.',
        },
        {
          en: 'She opens VS Code first and checks her project folder carefully.',
          es: 'Ella abre VS Code primero y revisa cuidadosamente su carpeta de proyecto.',
        },
        {
          en: 'Her code editor highlights errors in red and suggests corrections.',
          es: 'Su editor de código resalta los errores en rojo y sugiere correcciones.',
        },
        {
          en: 'Next, Sofia opens the terminal and runs the local development server.',
          es: 'Luego, Sofía abre la terminal y ejecuta el servidor local de desarrollo.',
        },
        {
          en: 'The terminal prints short messages and shows if the build passes.',
          es: 'La terminal muestra mensajes breves y muestra si la compilación se realiza correctamente.',
        },
        {
          en: 'When a bug appears, she reads the error line and fixes the problem.',
          es: 'Cuando aparece un error, ella lee la línea del error y corrige el problema.',
        },
        {
          en: 'After that, she refreshes the page in the browser and checks the updated page carefully.',
          es: 'Después de eso, recarga la página en el navegador y revisa cuidadosamente la página actualizada.',
        },
        {
          en: 'At the end of the session, she saves every file and closes her laptop.',
          es: 'Al final de la sesión, guarda cada archivo y cierra su laptop.',
        },
      ],
      glossary: [
        {
          term: 'folder',
          translation: 'carpeta',
          pronunciation: '/ˈfəʊldər/',
          usage: 'Put all the images inside the assets folder. (Pon todas las imágenes dentro de la carpeta assets.)',
        },
        {
          term: 'highlights',
          translation: 'resalta / destaca',
          pronunciation: '/ˈhaɪlaɪts/',
          usage: 'The editor highlights syntax errors automatically. (El editor resalta errores de sintaxis automáticamente.)',
        },
        {
          term: 'terminal',
          translation: 'terminal / consola',
          pronunciation: '/ˈtɜːrmɪnəl/',
          usage: 'I run Git commands in the terminal. (Ejecuto comandos de Git en la terminal.)',
        },
        {
          term: 'runs',
          translation: 'ejecuta / corre',
          pronunciation: '/rʌnz/',
          usage: 'He runs the tests before lunch. (Él ejecuta las pruebas antes del almuerzo.)',
        },
        {
          term: 'bug',
          translation: 'error de programación / fallo',
          pronunciation: '/bʌɡ/',
          usage: 'We found a small bug in the login form. (Encontramos un pequeño error en el formulario de acceso.)',
        },
        {
          term: 'fixes',
          translation: 'corrige / arregla',
          pronunciation: '/ˈfɪksɪz/',
          usage: 'Sofia fixes the bug in five minutes. (Sofía corrige el error en cinco minutos.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'She opens VS Code first and checks her project folder.',
        es: 'Ella abre VS Code primero y revisa su carpeta de proyecto.',
        pronunciationTip: 'Pronuncia claramente la "-s" final en "opens" (/z/) y "checks" (/s/).',
      },
      {
        en: 'Her code editor highlights errors in red.',
        es: 'Su editor de código resalta los errores en rojo.',
        pronunciationTip: 'En "highlights", la "gh" es muda; pronuncia HAI-laits (/ˈhaɪlaɪts/).',
      },
      {
        en: 'Next, Sofia opens the terminal and runs the local server.',
        es: 'Luego, Sofía abre la terminal y ejecuta el servidor local.',
        pronunciationTip: 'Acentúa la primera sílaba de "TER-mi-nal" y pronuncia "runs" con vocal corta (/rʌnz/).',
      },
      {
        en: 'She reads the error line and fixes the problem.',
        es: 'Ella lee la línea del error y corrige el problema.',
        pronunciationTip: 'En "fixes", la terminación "-es" agrega una sílaba extra: FIK-siz (/ˈfɪksɪz/).',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'How long does Sofia write code every afternoon?',
        questionEs: '¿Cuánto tiempo escribe código Sofía cada tarde?',
        hintEs: 'Busca la duración en la primera oración.',
        sampleAnswer: 'Sofia writes code for two hours every afternoon.',
        sampleAnswerEs: 'Sofía escribe código durante dos horas cada tarde.',
      },
      {
        id: 'q2',
        question: 'How does her code editor help her?',
        questionEs: '¿Cómo la ayuda su editor de código?',
        hintEs: 'Revisa la tercera oración sobre colores y sintaxis.',
        sampleAnswer: 'Her code editor highlights errors in red and suggests corrections.',
        sampleAnswerEs: 'Su editor de código resalta los errores en rojo y sugiere correcciones.',
      },
      {
        id: 'q3',
        question: 'What does Sofia run in the terminal?',
        questionEs: '¿Qué ejecuta Sofía en la terminal?',
        hintEs: 'Mira la cuarta oración de la lectura.',
        sampleAnswer: 'She runs the local development server in the terminal.',
        sampleAnswerEs: 'Ella ejecuta el servidor local de desarrollo en la terminal.',
      },
      {
        id: 'q4',
        question: 'What does Sofia do when a bug appears?',
        questionEs: '¿Qué hace Sofía cuando aparece un error?',
        hintEs: 'Observa la sexta oración.',
        sampleAnswer: 'When a bug appears, she reads the error line and fixes the problem.',
        sampleAnswerEs: 'Cuando aparece un error, ella lee la línea del error y corrige el problema.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'My favorite tool is ___, and it ___ my work.',
        instructionEs: 'Habla en tercera persona ("it") sobre una herramienta de desarrollo que usas.',
        example: 'My favorite tool is VS Code, and it speeds up my work.',
        exampleEs: 'Mi herramienta favorita es VS Code y acelera mi trabajo.',
      },
      {
        id: 'p2',
        template: 'My terminal shows ___ when I run ___.',
        instructionEs: 'Describe qué muestra tu terminal cuando corres un comando.',
        example: 'My terminal shows green checkmarks when I run my unit tests.',
        exampleEs: 'Mi terminal muestra marcas de verificación verdes cuando ejecuto mis pruebas unitarias.',
      },
      {
        id: 'p3',
        template: 'When a bug appears, my classmate ___ and ___.',
        instructionEs: 'Usa dos verbos en tercera persona (-s / -es) para describir cómo alguien depura código.',
        example: 'When a bug appears, my classmate checks the logs and fixes the function.',
        exampleEs: 'Cuando aparece un error, mi compañero revisa los registros y corrige la función.',
      },
    ],
    speaking: {
      title: 'How My Code Tools Work (45s)',
      promptEs:
        "Explica durante 45 segundos cómo funcionan tu editor de código y tu terminal durante una sesión de programación, usando verbos en tercera persona del singular.",
      promptEn:
        'Explain for 45 seconds how your code editor and terminal work during a coding session, using third-person singular verbs.',
      durationSeconds: 45,
      guidingPoints: [
        'Name the code editor you or a friend uses',
        'Say what the editor highlights or suggests',
        'Say what the terminal runs or shows',
        'Explain how a developer fixes a bug',
      ],
      guidingPointsEs: [
        'Nombra el editor de código que tú o un amigo usan',
        'Di qué resalta o sugiere el editor',
        'Di qué ejecuta o muestra la terminal',
        'Explica cómo un desarrollador corrige un error',
      ],
    },
    grammar: {
      title: 'Present Simple en tercera persona (-s / -es)',
      explanationEs:
        'En Present Simple afirmativo, cuando el sujeto es "he", "she" o "it" (o una persona/cosa en singular como "Sofia" o "the terminal"), agregamos "-s" al verbo. Si el verbo termina en -ch, -sh, -s o -x, agrega "-es" (fix → fixes, pass → passes). También se añade "-es" en verbos como go → goes y do → does. Si termina en consonante + y, cambia la y por "-ies" (study → studies).',
      examples: [
        {
          en: 'Sofia opens VS Code and checks her folder.',
          es: 'Sofía abre VS Code y revisa su carpeta.',
        },
        {
          en: 'The terminal shows if the build passes.',
          es: 'La terminal muestra si la compilación se realiza correctamente.',
        },
        {
          en: 'She reads the error line and fixes the problem.',
          es: 'Ella lee la línea del error y corrige el problema.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Escribe la forma correcta del verbo "fix": "My teammate always ___ the CSS bugs quickly."',
        promptEs: 'Escribe la forma correcta del verbo "fix" (arreglar): "Mi compañero siempre ___ los errores de CSS rápidamente."',
        answer: 'fixes',
        acceptedAnswers: ['fixes'],
        feedbackEs:
          '¡Excelente! "My teammate" es tercera persona singular y "fix" termina en "-x", así que añadimos "-es": "fixes".',
      },
    },
  },
  {
    dayId: 5,
    date: '2027-01-05',
    month: 1,
    week: 1,
    level: 'A1',
    category: 'everyday',
    title: 'My Family at Home',
    topicEs: 'Hablar de mi familia y hogar',
    reading: {
      sentences: [
        {
          en: 'I live in a cozy apartment with my parents and my younger sister.',
          es: 'Vivo en un departamento acogedor con mis padres y mi hermana menor.',
        },
        {
          en: 'My mother is a nurse, and her job requires a lot of energy.',
          es: 'Mi madre es enfermera y su trabajo requiere mucha energía.',
        },
        {
          en: 'My father works as an electrician, and his tools are always super organized.',
          es: 'Mi padre trabaja como electricista y sus herramientas siempre están súper organizadas.',
        },
        {
          en: 'My sister is in high school, and her favorite subject is graphic design.',
          es: 'Mi hermana está en la preparatoria y su materia favorita es el diseño gráfico.',
        },
        {
          en: 'We also have a playful dog, and its bed is right beside the sofa.',
          es: 'También tenemos un perro juguetón y su cama está justo al lado del sofá.',
        },
        {
          en: 'In the evening, our family eats dinner together and shares stories from the day.',
          es: 'Por la noche, nuestra familia cena junta y comparte historias del día.',
        },
        {
          en: 'Their support means everything to me while I study software engineering.',
          es: 'Su apoyo lo es todo para mí mientras estudio ingeniería de software.',
        },
      ],
      glossary: [
        {
          term: 'cozy',
          translation: 'acogedor / cómodo',
          pronunciation: '/ˈkəʊzi/',
          usage: 'Our living room is small but cozy. (Nuestra sala es pequeña pero acogedora.)',
        },
        {
          term: 'parents',
          translation: 'padres (mamá y papá)',
          pronunciation: '/ˈpeərənts/',
          usage: 'My parents live near the park. (Mis padres viven cerca del parque.)',
        },
        {
          term: 'subject',
          translation: 'materia / asignatura',
          pronunciation: '/ˈsʌbdʒɪkt/',
          usage: 'Algorithms is my favorite university subject. (Algoritmos es mi materia favorita de la universidad.)',
        },
        {
          term: 'playful',
          translation: 'juguetón',
          pronunciation: '/ˈpleɪfəl/',
          usage: 'Their puppy is very playful in the morning. (Su cachorro es muy juguetón en la mañana.)',
        },
        {
          term: 'together',
          translation: 'juntos',
          pronunciation: '/təˈɡeðər/',
          usage: 'We cook dinner together on Fridays. (Cocinamos la cena juntos los viernes.)',
        },
        {
          term: 'support',
          translation: 'apoyo / respaldo',
          pronunciation: '/səˈpɔːrt/',
          usage: 'Thank you for your constant support. (Gracias por tu apoyo constante.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'I live in a cozy apartment with my parents.',
        es: 'Vivo en un departamento acogedor con mis padres.',
        pronunciationTip: 'En "live" la "i" es corta (/lɪv/), distinta de "leave" (/liːv/).',
      },
      {
        en: 'Her job requires a lot of energy.',
        es: 'Su trabajo requiere mucha energía.',
        pronunciationTip: 'Enlaza "a lot of" naturalmente como "a-lo-dov" y marca la sílaba inicial de "E-ner-gy".',
      },
      {
        en: 'His tools are always super organized.',
        es: 'Sus herramientas siempre están súper organizadas.',
        pronunciationTip: 'Sopla suavemente la "h" de "his" y alarga la vocal de "tools" (/tuːlz/).',
      },
      {
        en: 'Our family eats dinner together and shares stories.',
        es: 'Nuestra familia cena junta y comparte historias.',
        pronunciationTip: 'En "together", la "th" vibra suave (/ð/), y en "stories" empieza en /s/ sin "e".',
      },
      {
        en: 'Their support means everything to me.',
        es: 'Su apoyo lo es todo para mí.',
        pronunciationTip: 'Acentúa la segunda sílaba de "sup-PORT" (/səˈpɔːrt/) y pronuncia suave la "th" de "everything".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Who does the speaker live with?',
        questionEs: '¿Con quién vive el hablante?',
        hintEs: 'Mira la primera oración del texto.',
        sampleAnswer: 'The speaker lives with their parents and younger sister.',
        sampleAnswerEs: 'El hablante vive con sus padres y su hermana menor.',
      },
      {
        id: 'q2',
        question: 'What are the parents’ jobs?',
        questionEs: '¿Cuáles son los trabajos de los padres?',
        hintEs: 'Revisa las oraciones dos y tres.',
        sampleAnswer: 'The mother is a nurse, and the father works as an electrician.',
        sampleAnswerEs: 'La madre es enfermera y el padre trabaja como electricista.',
      },
      {
        id: 'q3',
        question: 'What is the sister’s favorite subject at school?',
        questionEs: '¿Cuál es la materia favorita de la hermana en la escuela?',
        hintEs: 'Busca "favorite subject" en la cuarta oración.',
        sampleAnswer: 'Her favorite subject is graphic design.',
        sampleAnswerEs: 'Su materia favorita es el diseño gráfico.',
      },
      {
        id: 'q4',
        question: 'What does the family do in the evening?',
        questionEs: '¿Qué hace la familia por la noche?',
        hintEs: 'Lee la sexta oración.',
        sampleAnswer: 'In the evening, the family eats dinner together and shares stories from the day.',
        sampleAnswerEs: 'Por la noche, la familia cena junta y comparte historias del día.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'I live with my ___, and our home is ___.',
        instructionEs: 'Cuenta con quién vives y describe tu hogar con un adjetivo.',
        example: 'I live with my parents, and our home is warm and quiet.',
        exampleEs: 'Vivo con mis padres y nuestro hogar es cálido y tranquilo.',
      },
      {
        id: 'p2',
        template: 'My ___ works as ___, and ___ job is ___.',
        instructionEs: 'Habla de un familiar. Usa "a" o "an" antes de la profesión y elige "his" o "her" según de quién hables.',
        example: 'My brother works as a designer, and his job is very creative.',
        exampleEs: 'Mi hermano trabaja como diseñador y su trabajo es muy creativo.',
      },
      {
        id: 'p3',
        template: 'In the evening, our family likes to ___.',
        instructionEs: 'Describe una actividad cotidiana que haces con tu familia o compañeros de casa.',
        example: 'In the evening, our family likes to watch a movie and drink tea.',
        exampleEs: 'Por la noche, a nuestra familia le gusta ver una película y tomar té.',
      },
    ],
    speaking: {
      title: 'Introducing My Family (45s)',
      promptEs:
        "Presenta a tu familia o a las personas con quienes vives durante 45 segundos usando adjetivos posesivos (my, his, her, our).",
      promptEn:
        'Introduce your family or housemates for 45 seconds using possessive adjectives (my, his, her, our).',
      durationSeconds: 45,
      guidingPoints: [
        'Say where you live and who lives with you',
        'Describe one family member using "his" or "her"',
        'Describe another person or a pet at home',
        'Share one activity your family does together',
      ],
      guidingPointsEs: [
        'Di dónde vives y quién vive contigo',
        'Describe a un miembro de tu familia usando "his" o "her"',
        'Describe a otra persona o una mascota en casa',
        'Comparte una actividad que tu familia hace junta',
      ],
    },
    grammar: {
      title: 'Adjetivos posesivos (my, your, his, her, its, our, their)',
      explanationEs:
        'Los adjetivos posesivos van antes de un sustantivo para indicar de quién es algo. En inglés dependen del dueño, no del objeto: "his" (de él), "her" (de ella), "its" (de un animal o cosa), "my" (mi), "your" (tu), "our" (nuestro), "their" (de ellos).',
      examples: [
        {
          en: 'My mother is a nurse, and her job requires energy.',
          es: 'Mi madre es enfermera y su trabajo requiere energía.',
        },
        {
          en: 'My father is an electrician, and his tools are organized.',
          es: 'Mi padre es electricista y sus herramientas están organizadas.',
        },
        {
          en: 'Our family eats dinner together every evening.',
          es: 'Nuestra familia cena junta cada tarde-noche.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: "Usa el posesivo que corresponde a “she”: \"My sister studies design, and ___ laptop has many drawing apps.\"",
        promptEs: "Usa el posesivo que corresponde a “she”: \"Mi hermana estudia diseño, y ___ laptop tiene muchas aplicaciones de dibujo.\"",
        options: ['his', 'her', 'our', 'their'],
        answer: 'her',
        feedbackEs:
          '¡Correcto! Como hablamos de la laptop de "my sister" (ella), usamos el adjetivo posesivo "her".',
      },
    },
  },
  {
    dayId: 6,
    date: '2027-01-06',
    month: 1,
    week: 1,
    level: 'A1',
    category: 'everyday',
    title: 'What I Eat on Weekdays',
    topicEs: 'Comidas cotidianas entre semana',
    reading: {
      sentences: [
        {
          en: 'On weekdays, I try to eat simple and healthy meals.',
          es: 'Entre semana trato de comer platos sencillos y saludables.',
        },
        {
          en: 'For breakfast, I usually have an egg, a slice of toast, and an orange.',
          es: 'Para el desayuno normalmente como un huevo, una rebanada de pan tostado y una naranja.',
        },
        {
          en: 'At noon, I eat lunch in the university cafeteria with my study group.',
          es: 'Al mediodía almuerzo en la cafetería de la universidad con mi grupo de estudio.',
        },
        {
          en: 'The cafeteria serves a warm soup, grilled chicken, rice, and a fresh salad.',
          es: 'La cafetería sirve una sopa caliente, pollo a la parrilla, arroz y una ensalada fresca.',
        },
        {
          en: 'In the afternoon, I carry an apple or a handful of almonds in my backpack.',
          es: 'Por la tarde llevo una manzana o un puñado de almendras en mi mochila.',
        },
        {
          en: 'That small snack keeps my energy steady during long programming labs.',
          es: 'Ese pequeño bocadillo mantiene mi energía estable durante largas sesiones de laboratorio de programación.',
        },
        {
          en: 'For dinner at home, I cook a quick pasta dish or an omelet with vegetables.',
          es: 'Para la cena en casa preparo un plato rápido de pasta o una tortilla de huevo con verduras.',
        },
      ],
      glossary: [
        {
          term: 'weekdays',
          translation: 'días entre semana (lunes a viernes)',
          pronunciation: '/ˈwiːkdeɪz/',
          usage: 'I study at the library on weekdays. (Estudio en la biblioteca entre semana.)',
        },
        {
          term: 'healthy',
          translation: 'saludable',
          pronunciation: '/ˈhelθi/',
          usage: 'Fruit is a healthy snack for students. (La fruta es un bocadillo saludable para estudiantes.)',
        },
        {
          term: 'slice',
          translation: 'rebanada / porción',
          pronunciation: '/slaɪs/',
          usage: 'I want a slice of whole wheat bread. (Quiero una rebanada de pan integral.)',
        },
        {
          term: 'backpack',
          translation: 'mochila',
          pronunciation: '/ˈbækpæk/',
          usage: 'My charger and notebook are in my backpack. (Mi cargador y cuaderno están en mi mochila.)',
        },
        {
          term: 'snack',
          translation: 'bocadillo / merienda',
          pronunciation: '/snæk/',
          usage: 'I eat a light snack at four o’clock. (Como una merienda ligera a las cuatro.)',
        },
        {
          term: 'steady',
          translation: 'estable / constante',
          pronunciation: '/ˈstedi/',
          usage: 'Good food keeps my focus steady. (La buena comida mantiene mi enfoque estable.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'On weekdays, I try to eat simple and healthy meals.',
        es: 'Entre semana trato de comer platos sencillos y saludables.',
        pronunciationTip: 'En "healthy", pronuncia la "th" soplada sin vibración (/θ/): HEL-thi.',
      },
      {
        en: 'For breakfast, I usually have an egg and an orange.',
        es: 'Para el desayuno normalmente como un huevo y una naranja.',
        pronunciationTip: 'Enlaza "an egg" como "a-neg" y "an orange" como "a-no-rindʒ".',
      },
      {
        en: 'The cafeteria serves a warm soup and a fresh salad.',
        es: 'La cafetería sirve una sopa caliente y una ensalada fresca.',
        pronunciationTip: 'En "soup" pronuncia /suːp/ (como "sup") y marca la "-s" de "serves".',
      },
      {
        en: 'That small snack keeps my energy steady.',
        es: 'Ese pequeño bocadillo mantiene mi energía estable.',
        pronunciationTip: 'Evita agregar una "e" antes de "small", "snack" y "steady": todas arrancan en /s/.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What does the speaker usually have for breakfast?',
        questionEs: '¿Qué desayuna normalmente el hablante?',
        hintEs: 'Mira la segunda oración de la lectura.',
        sampleAnswer: 'For breakfast, the speaker usually has an egg, a slice of toast, and an orange.',
        sampleAnswerEs: 'Para el desayuno, el hablante normalmente come un huevo, una rebanada de pan tostado y una naranja.',
      },
      {
        id: 'q2',
        question: 'Where does the speaker eat lunch at noon?',
        questionEs: '¿Dónde almuerza el hablante al mediodía?',
        hintEs: 'Revisa la tercera oración.',
        sampleAnswer: 'The speaker eats lunch in the university cafeteria with their study group.',
        sampleAnswerEs: 'El hablante almuerza en la cafetería de la universidad con su grupo de estudio.',
      },
      {
        id: 'q3',
        question: 'What afternoon snack does the speaker carry in their backpack?',
        questionEs: '¿Qué merienda de la tarde lleva el hablante en su mochila?',
        hintEs: 'Busca la quinta oración sobre la mochila.',
        sampleAnswer: 'The speaker carries an apple or a handful of almonds.',
        sampleAnswerEs: 'El hablante lleva una manzana o un puñado de almendras.',
      },
      {
        id: 'q4',
        question: 'What does the speaker cook for dinner at home?',
        questionEs: '¿Qué cocina el hablante para la cena en casa?',
        hintEs: 'Lee la última oración del texto.',
        sampleAnswer: 'For dinner, the speaker cooks a quick pasta dish or an omelet with vegetables.',
        sampleAnswerEs: 'Para la cena, el hablante cocina un plato rápido de pasta o una tortilla de huevo con verduras.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'For breakfast on weekdays, I usually eat a ___ and an ___.',
        instructionEs: 'Usa "a" antes de sonido consonante y "an" antes de sonido vocal.',
        example: 'For breakfast on weekdays, I usually eat a banana and an egg.',
        exampleEs: 'Para el desayuno entre semana, normalmente como un plátano y un huevo.',
      },
      {
        id: 'p2',
        template: 'At lunch, I eat ___ in the ___.',
        instructionEs: 'Cuenta qué almuerzas y en qué lugar específico (usando "the").',
        example: 'At lunch, I eat rice and chicken in the kitchen at home.',
        exampleEs: 'En el almuerzo, como arroz y pollo en la cocina de casa.',
      },
      {
        id: 'p3',
        template: 'During long coding sessions, my favorite snack is ___.',
        instructionEs: 'Comparte tu bocadillo favorito cuando programas o estudias.',
        example: 'During long coding sessions, my favorite snack is an apple with peanut butter.',
        exampleEs: 'Durante sesiones largas de programación, mi bocadillo favorito es una manzana con mantequilla de maní.',
      },
    ],
    speaking: {
      title: 'My Daily Meals (45s)',
      promptEs:
        "Durante 45 segundos, describe qué comes en el desayuno, el almuerzo, la merienda y la cena en un día normal entre semana.",
      promptEn:
        "For 45 seconds, describe what you eat for breakfast, lunch, snacks, and dinner on a normal weekday.",
      durationSeconds: 45,
      guidingPoints: [
        'Say what you eat for breakfast (use "a" or "an")',
        'Say where and what you eat for lunch (use "the")',
        'Mention a snack you like while studying',
        'Say what you usually eat for dinner',
      ],
      guidingPointsEs: [
        'Di qué desayunas (usa "a" o "an")',
        'Di dónde y qué almuerzas (usa "the")',
        'Menciona un bocadillo que te guste mientras estudias',
        'Di qué cenas normalmente',
      ],
    },
    grammar: {
      title: 'Artículos a / an / the',
      explanationEs:
        'Usa "a" y "an" con sustantivos contables en singular. Usa "a" si la palabra que sigue empieza por un sonido consonántico (a slice, a salad) y "an" si empieza por un sonido vocálico (an egg, an apple, an omelet). Usa "the" cuando te refieres a algo específico que ya conocemos (the university cafeteria, the kitchen).',
      examples: [
        {
          en: 'I have an egg, a slice of toast, and an orange.',
          es: 'Como un huevo, una rebanada de pan tostado y una naranja.',
        },
        {
          en: 'I carry an apple in my backpack.',
          es: 'Llevo una manzana en mi mochila.',
        },
        {
          en: 'The cafeteria serves a warm soup.',
          es: 'La cafetería sirve una sopa caliente.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: "Elige el artículo indefinido correcto: \"For dinner, I want to cook ___ omelet with spinach.\"",
        promptEs: "Elige el artículo indefinido correcto: \"Para la cena, quiero cocinar ___ tortilla de huevo con espinaca.\"",
        options: ['a', 'an', 'the', 'are'],
        answer: 'an',
        feedbackEs:
          '¡Muy bien! "Omelet" comienza con sonido vocal (/ˈɒmlət/) y hablamos de una tortilla cualquiera, así que usamos "an".',
      },
    },
  },
  {
    dayId: 7,
    date: '2027-01-07',
    month: 1,
    week: 1,
    level: 'A1',
    category: 'software',
    title: 'The Apps on My Phone and Laptop',
    topicEs: 'Aplicaciones que uso cada día',
    reading: {
      sentences: [
        {
          en: 'I have a small group of apps that organize my student life.',
          es: 'Tengo un pequeño grupo de aplicaciones que organizan mi vida estudiantil.',
        },
        {
          en: 'On my phone, I have a calendar app, a dictionary, and a podcast player.',
          es: 'En mi teléfono tengo una aplicación de calendario, un diccionario y un reproductor de pódcasts.',
        },
        {
          en: 'The calendar sends reminders before every class and exam.',
          es: 'El calendario envía recordatorios antes de cada clase y examen.',
        },
        {
          en: 'My laptop has a fast browser, a note app, and my favorite code editor.',
          es: 'Mi laptop tiene un navegador rápido, una app de notas y mi editor de código favorito.',
        },
        {
          en: 'It also has a focus timer that blocks distracting websites for twenty-five minutes.',
          es: 'También tiene un temporizador para concentrarme que bloquea sitios web que me distraen durante veinticinco minutos.',
        },
        {
          en: 'My study partner Diego has almost the same setup on his computer.',
          es: 'Mi compañero de estudio Diego tiene casi la misma configuración en su computadora.',
        },
        {
          en: 'We both have cloud backups, so our important files are always safe.',
          es: 'Ambos tenemos respaldos en la nube, así que nuestros archivos importantes siempre están seguros.',
        },
      ],
      glossary: [
        {
          term: 'reminders',
          translation: 'recordatorios',
          pronunciation: '/rɪˈmaɪndərz/',
          usage: 'My phone shows reminders for my homework. (Mi teléfono muestra recordatorios para mi tarea.)',
        },
        {
          term: 'browser',
          translation: 'navegador web',
          pronunciation: '/ˈbraʊzər/',
          usage: 'I keep only three tabs open in my browser. (Mantengo solo tres pestañas abiertas en mi navegador.)',
        },
        {
          term: 'timer',
          translation: 'temporizador',
          pronunciation: '/ˈtaɪmər/',
          usage: 'I set a twenty-minute timer to study English. (Pongo un temporizador de veinte minutos para estudiar inglés.)',
        },
        {
          term: 'setup',
          translation: 'configuración / equipo',
          pronunciation: '/ˈsetʌp/',
          usage: 'Your developer setup looks very clean. (Tu configuración de desarrollador se ve muy limpia.)',
        },
        {
          term: 'cloud backups',
          translation: 'respaldos en la nube',
          pronunciation: '/klaʊd ˈbækʌps/',
          usage: 'Cloud backups protect your code from accidents. (Los respaldos en la nube protegen tu código de accidentes.)',
        },
        {
          term: 'safe',
          translation: 'seguro / a salvo',
          pronunciation: '/seɪf/',
          usage: 'Keep your passwords safe at all times. (Mantén tus contraseñas seguras en todo momento.)',
        },
      ],
    },
    shadowing: [
      {
        en: 'I have a small group of apps that organize my student life.',
        es: 'Tengo un pequeño grupo de aplicaciones que organizan mi vida estudiantil.',
        pronunciationTip: 'Enlaza "group of apps" suavemente y pronuncia "apps" con /æ/ abierta: /æps/.',
      },
      {
        en: 'My laptop has a fast browser and a note app.',
        es: 'Mi laptop tiene un navegador rápido y una app de notas.',
        pronunciationTip: 'Pronuncia "browser" con el diptongo /aʊ/: BRAU-zer.',
      },
      {
        en: 'It also has a focus timer that blocks distracting websites.',
        es: 'También tiene un temporizador para concentrarme que bloquea sitios web que me distraen.',
        pronunciationTip: 'Marca el diptongo /aɪ/ en "timer" (TAI-mer) y la "-s" final en "blocks".',
      },
      {
        en: 'We both have cloud backups, so our important files are always safe.',
        es: 'Ambos tenemos respaldos en la nube, así que nuestros archivos importantes siempre están seguros.',
        pronunciationTip: 'En "both" termina con "th" suave (/θ/) y alarga la vocal de "safe" (/seɪf/).',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Which three apps does the speaker have on their phone?',
        questionEs: '¿Qué tres aplicaciones tiene el hablante en su teléfono?',
        hintEs: 'Busca la segunda oración del texto.',
        sampleAnswer: 'On their phone, the speaker has a calendar app, a dictionary, and a podcast player.',
        sampleAnswerEs: 'En su teléfono, el hablante tiene una aplicación de calendario, un diccionario y un reproductor de pódcasts.',
      },
      {
        id: 'q2',
        question: 'What does the focus timer on the laptop do?',
        questionEs: '¿Qué hace el temporizador para concentrarse de la laptop?',
        hintEs: 'Revisa la quinta oración.',
        sampleAnswer: 'For twenty-five minutes, it blocks distracting websites.',
        sampleAnswerEs: 'Durante veinticinco minutos, bloquea los sitios web que podrían distraer al hablante.',
      },
      {
        id: 'q3',
        question: 'Who has almost the same setup as the speaker?',
        questionEs: '¿Quién tiene casi la misma configuración que el hablante?',
        hintEs: 'Mira el nombre que aparece en la sexta oración.',
        sampleAnswer: 'The speaker’s study partner, Diego, has almost the same setup.',
        sampleAnswerEs: 'El compañero de estudio del hablante, Diego, tiene casi la misma configuración.',
      },
      {
        id: 'q4',
        question: 'Why are their important files always safe?',
        questionEs: '¿Por qué sus archivos importantes siempre están seguros?',
        hintEs: 'Lee la última oración del texto.',
        sampleAnswer: 'Because they both have cloud backups.',
        sampleAnswerEs: 'Porque ambos tienen respaldos en la nube.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'On my phone, I have ___ and ___ for learning.',
        instructionEs: 'Menciona dos aplicaciones que tienes en tu teléfono para estudiar o trabajar.',
        example: 'On my phone, I have a flashcard app and a podcast player for learning.',
        exampleEs: 'En mi teléfono tengo una app de tarjetas y un reproductor de pódcasts para aprender.',
      },
      {
        id: 'p2',
        template: 'My laptop has ___ and ___.',
        instructionEs: 'Usa "has" para nombrar dos programas importantes en tu computadora.',
        example: 'My laptop has VS Code and Docker.',
        exampleEs: 'Mi laptop tiene VS Code y Docker.',
      },
      {
        id: 'p3',
        template: 'My favorite app is ___ because it has ___.',
        instructionEs: 'Explica qué aplicación te gusta más y una función que tiene.',
        example: 'My favorite app is Notion because it has clean templates for study notes.',
        exampleEs: 'Mi aplicación favorita es Notion porque tiene plantillas limpias para apuntes de estudio.',
      },
    ],
    speaking: {
      title: 'My Essential Daily Apps (45s)',
      promptEs:
        "Habla durante 45 segundos sobre las aplicaciones esenciales de tu teléfono y tu portátil usando \"have\" y \"has\".",
      promptEn:
        'Talk for 45 seconds about the essential apps on your phone and laptop using "have" and "has".',
      durationSeconds: 45,
      guidingPoints: [
        'Name two apps you have on your phone',
        'Name two apps your laptop has for coding or study',
        'Explain how one app helps you save time or focus',
        'Mention if you have cloud backups for your projects',
      ],
      guidingPointsEs: [
        'Nombra dos aplicaciones que tienes en tu teléfono',
        'Nombra dos aplicaciones que tiene tu laptop para programar o estudiar',
        'Explica cómo una aplicación te ayuda a ahorrar tiempo o concentrarte',
        'Menciona si tienes respaldos en la nube para tus proyectos',
      ],
    },
    grammar: {
      title: 'Have / Has para posesión y apps',
      explanationEs:
        'El verbo "have" (tener) cambia a "has" en tercera persona singular (he, she, it, my laptop, Diego). En presente simple afirmativo, con "I, you, we, they" usamos "have".',
      examples: [
        {
          en: 'I have a calendar app and a dictionary on my phone.',
          es: 'Tengo una app de calendario y un diccionario en mi teléfono.',
        },
        {
          en: 'My laptop has a fast browser and a code editor.',
          es: 'Mi laptop tiene un navegador rápido y un editor de código.',
        },
        {
          en: 'Diego has almost the same setup on his computer.',
          es: 'Diego tiene casi la misma configuración en su computadora.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Completa la oración: "My phone ___ a very useful English dictionary app."',
        promptEs: 'Completa la oración: "Mi teléfono ___ una aplicación de diccionario de inglés muy útil."',
        options: ['have', 'has', 'is have', 'having'],
        answer: 'has',
        feedbackEs:
          '¡Correcto! "My phone" equivale a "it" (tercera persona singular), por eso usamos "has".',
      },
    },
  },
]
