import type { DayLesson } from '../types/curriculum'

export const week3Lessons: DayLesson[] = [
  {
    dayId: 15,
    date: '2027-01-15',
    month: 1,
    week: 3,
    level: 'A1+',
    category: 'everyday',
    title: 'Working Out After Class',
    topicEs: 'Ejercicio físico y energía después de estudiar',
    reading: {
      sentences: [
        {
          en: 'After sitting at my laptop all afternoon, my back often feels stiff.',
          es: 'Después de estar sentado toda la tarde frente a mi laptop, suelo sentir la espalda tensa.',
        },
        {
          en: 'At six o’clock, I close my code editor and put on my running shoes.',
          es: 'A las seis en punto, cierro el editor de código y me pongo los tenis para correr.',
        },
        {
          en: 'I walk to the small park near my house and stretch my legs for five minutes.',
          es: 'Camino hasta el parque pequeño que queda cerca de mi casa y estiro las piernas durante cinco minutos.',
        },
        {
          en: 'Now I can run three kilometers without stopping, and my breathing stays calm.',
          es: 'Ahora puedo correr tres kilómetros sin parar y sigo respirando con calma.',
        },
        {
          en: 'I cannot lift very heavy weights yet, so I do simple push-ups on a mat.',
          es: 'Todavía no puedo levantar mucho peso, así que hago flexiones sencillas en una colchoneta.',
        },
        {
          en: 'Short workouts clear my mind faster than another cup of strong coffee.',
          es: 'Los entrenamientos cortos me despejan la mente más rápido que otra taza de café cargado.',
        },
        {
          en: 'When I return home, I take a warm shower and drink plenty of cold water.',
          es: 'Cuando regreso a casa, me doy una ducha tibia y tomo mucha agua fría.',
        },
        {
          en: 'With fresh energy, I can focus much better on my evening study review.',
          es: 'Con las pilas recargadas, puedo concentrarme mucho mejor cuando repaso por la noche.',
        },
      ],
      glossary: [
        {
          term: 'stiff',
          translation: 'rígido / tenso',
          pronunciation: '/stɪf/ (stif)',
          usage: 'Describe músculos o articulaciones tiesas después de estar mucho tiempo sentado.',
        },
        {
          term: 'stretch',
          translation: 'estirar',
          pronunciation: '/stretʃ/ (strech)',
          usage: 'Se usa para hablar de los estiramientos antes o después de hacer ejercicio.',
        },
        {
          term: 'without stopping',
          translation: 'sin parar',
          pronunciation: '/wɪˈðaʊt ˈstɒpɪŋ/ (uidáut stópin)',
          usage: 'Expresión muy útil después de un verbo para describir resistencia o continuidad.',
        },
        {
          term: 'lift',
          translation: 'levantar',
          pronunciation: '/lɪft/ (lift)',
          usage: 'Se usa para levantar pesas u objetos pesados.',
        },
        {
          term: 'clear my mind',
          translation: 'despejar la mente',
          pronunciation: '/klɪər maɪ maɪnd/ (clíer mai máind)',
          usage: 'Se usa para decir que algo te ayuda a relajarte y dejar de pensar en el estudio o el trabajo.',
        },
        {
          term: 'plenty of',
          translation: 'abundante / mucho',
          pronunciation: '/ˈplenti əv/ (plénti ov)',
          usage: 'Indica una cantidad grande o suficiente. Se usa con sustantivos contables e incontables.',
        },
      ],
    },
    shadowing: [
      {
        en: 'My back often feels stiff.',
        es: 'A menudo se me tensa la espalda.',
        pronunciationTip: 'En "often" puedes omitir la "t" (/ˈɒfən/) y alarga un poco la "s" inicial de "stiff" sin añadir una "e" antes.',
      },
      {
        en: 'Now I can run three kilometers without stopping.',
        es: 'Ahora puedo correr tres kilómetros sin parar.',
        pronunciationTip: 'Pronuncia "can" de forma débil y rápida (/kən/) para dar fuerza a "run".',
      },
      {
        en: 'I cannot lift very heavy weights yet.',
        es: 'Todavía no puedo levantar mucho peso.',
        pronunciationTip: 'Marca claramente el acento en "cannot" (/ˈkænɒt/) o en "can’t" (/kænt/) para que se note la negación.',
      },
      {
        en: 'Short workouts clear my mind faster than coffee.',
        es: 'Los entrenamientos cortos me despejan la mente más rápido que el café.',
        pronunciationTip: 'Une "clear my" con fluidez y haz la "r" de "short" suave sin vibrar la lengua como en español.',
      },
      {
        en: 'I can focus much better on my evening study review.',
        es: 'Puedo concentrarme mucho mejor cuando repaso por la noche.',
        pronunciationTip: 'La "o" de "focus" suena como "ou" (/ˈfoʊkəs/), y la "v" de "evening" vibra tocando el labio inferior con los dientes.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Why does the speaker feel stiff at six o’clock?',
        questionEs: '¿Por qué el hablante siente la espalda tensa a las seis en punto?',
        hintEs: 'En la primera oración, fíjate en qué hace durante toda la tarde.',
        sampleAnswer: 'Because they sit at their laptop all afternoon.',
        sampleAnswerEs: 'Porque pasa toda la tarde frente a su laptop.',
      },
      {
        id: 'q2',
        question: 'How far can the speaker run now without stopping?',
        questionEs: '¿Qué distancia puede correr el hablante ahora sin parar?',
        hintEs: 'Fíjate en la distancia mencionada en la cuarta oración.',
        sampleAnswer: 'They can run three kilometers without stopping.',
        sampleAnswerEs: 'Puede correr tres kilómetros sin parar.',
      },
      {
        id: 'q3',
        question: 'Why does the speaker do simple push-ups instead of lifting heavy weights?',
        questionEs: '¿Por qué hace flexiones sencillas el hablante en lugar de levantar mucho peso?',
        hintEs: 'Fíjate en qué es lo que todavía no puede hacer en la quinta oración.',
        sampleAnswer: 'Because they cannot lift very heavy weights yet.',
        sampleAnswerEs: 'Porque todavía no puede levantar mucho peso.',
      },
      {
        id: 'q4',
        question: 'How do short workouts help with evening study?',
        questionEs: '¿Cómo ayudan los entrenamientos cortos a estudiar por la noche?',
        hintEs: 'Observa el efecto en la mente y la concentración al final de la lectura.',
        sampleAnswer: 'They clear the speaker’s mind and give fresh energy to focus better on the evening study review.',
        sampleAnswerEs: 'Le despejan la mente y le devuelven la energía para concentrarse mejor cuando repasa por la noche.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'After studying ______, I like to ______ to clear my mind.',
        instructionEs: 'Completa con una materia o actividad de estudio y tu forma favorita de desconectar.',
        example: 'After studying algorithms, I like to walk around the block to clear my mind.',
        exampleEs: 'Después de estudiar algoritmos, me gusta dar una vuelta a la manzana para despejar la mente.',
      },
      {
        id: 'p2',
        template: 'Now I can ______, but I cannot ______ yet.',
        instructionEs: 'Contrasta una habilidad física o técnica que ya tienes con una que estás desarrollando.',
        example: 'Now I can build responsive pages with Flexbox, but I cannot write complex animations yet.',
        exampleEs: 'Ahora puedo crear páginas responsivas con Flexbox, pero todavía no puedo escribir animaciones complejas.',
      },
      {
        id: 'p3',
        template: 'When I have fresh energy, I can focus better on ______.',
        instructionEs: 'Cuenta en qué tarea de programación o de estudio te concentras mejor cuando tienes energía.',
        example: 'When I have fresh energy, I can focus better on solving JavaScript logic exercises.',
        exampleEs: 'Cuando recupero energía, puedo concentrarme mejor en resolver ejercicios de lógica en JavaScript.',
      },
    ],
    speaking: {
      title: 'My After-Class Recharge Routine',
      promptEs: 'Tienes 55 segundos. Describe cómo haces ejercicio o recargas energías después de pasar mucho tiempo estudiando frente a la computadora. Menciona algo que ya puedes hacer y algo que todavía no puedes hacer.',
      promptEn: "You have 55 seconds. Describe how you exercise or recharge after long study sessions at your computer, including things you can and cannot do yet.",
      durationSeconds: 55,
      guidingPoints: [
        'How your body feels after studying',
        'What exercise or movement you do',
        'One thing you can do well now',
        'One thing you cannot do yet',
      ],
      guidingPointsEs: [
        'Cómo te sientes físicamente después de estudiar',
        'Qué ejercicio haces o cómo te activas',
        'Una cosa que puedes hacer bien ahora',
        'Una cosa que todavía no puedes hacer',
      ],
    },
    grammar: {
      title: 'Can / Can’t para habilidades',
      explanationEs: 'Usamos "can" + verbo base (sin "to" y sin "-s" en he/she/it) para expresar habilidades o capacidades en el presente. Para negar usamos "cannot" o la contracción "can’t". Recuerda que el verbo que sigue a "can" no lleva "to": decimos "I can run", no "I can to run".',
      examples: [
        {
          en: 'I can run three kilometers without stopping.',
          es: 'Puedo correr tres kilómetros sin parar.',
        },
        {
          en: 'She can debug JavaScript errors quickly.',
          es: 'Ella puede depurar errores de JavaScript rápidamente.',
        },
        {
          en: 'I can’t lift very heavy weights yet.',
          es: 'Todavía no puedo levantar mucho peso.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la oración gramaticalmente correcta:',
        promptEs: 'Elige la oración gramaticalmente correcta ("Él puede nadar muy rápido"):',
        options: [
          'He can to swim very fast.',
          'He cans swim very fast.',
          'He can swim very fast.',
          'He can swimming very fast.',
        ],
        answer: 'He can swim very fast.',
        feedbackEs: '¡Exacto! "Can" es un verbo modal: no cambia con "he/she/it" y siempre va seguido del verbo en forma base sin "to".',
      },
    },
  },
  {
    dayId: 16,
    date: '2027-01-16',
    month: 1,
    week: 3,
    level: 'A1+',
    category: 'software',
    title: 'Right Now I Am Building a Portfolio',
    topicEs: 'Contar en qué proyecto trabajas ahora mismo',
    reading: {
      sentences: [
        {
          en: 'This Saturday morning, I am building my first developer portfolio website.',
          es: 'Este sábado por la mañana estoy creando mi primer portafolio web como desarrollador.',
        },
        {
          en: 'Right now I am writing clean HTML for the header and project cards.',
          es: 'Ahora mismo estoy escribiendo HTML limpio para el encabezado y las tarjetas de proyectos.',
        },
        {
          en: 'My laptop fan is running quietly while two browser tabs stay open.',
          es: 'Con dos pestañas del navegador abiertas, el ventilador de mi laptop apenas se oye.',
        },
        {
          en: 'I am using TypeScript and CSS Grid to keep the layout neat and modern.',
          es: 'Estoy usando TypeScript y CSS Grid para mantener el diseño ordenado y moderno.',
        },
        {
          en: 'In the projects section, I am adding short descriptions of three small apps.',
          es: 'En la sección de proyectos, estoy añadiendo descripciones cortas de tres aplicaciones pequeñas.',
        },
        {
          en: 'I am also testing the navigation menu on my phone screen for mobile visitors.',
          es: 'También estoy probando el menú de navegación en la pantalla de mi celular para quienes visitan el sitio desde el teléfono.',
        },
        {
          en: 'My older sister is sitting nearby and giving me honest feedback on the colors.',
          es: 'Mi hermana mayor está sentada cerca y me dice con sinceridad qué le parecen los colores.',
        },
        {
          en: 'Step by step, this personal site is starting to look like a real product.',
          es: 'Poco a poco, este sitio personal empieza a parecer un producto de verdad.',
        },
      ],
      glossary: [
        {
          term: 'portfolio',
          translation: 'portafolio',
          pronunciation: '/pɔːrtˈfoʊlioʊ/ (portfóuliou)',
          usage: 'Colección de proyectos en línea para mostrar tus habilidades a quienes están contratando.',
        },
        {
          term: 'header',
          translation: 'encabezado',
          pronunciation: '/ˈhedər/ (jéder)',
          usage: 'Parte superior de una página web donde suele ir el logo y la navegación.',
        },
        {
          term: 'layout',
          translation: 'diseño / maquetación',
          pronunciation: '/ˈleɪaʊt/ (léiaut)',
          usage: 'Organización visual de los elementos en una pantalla o página.',
        },
        {
          term: 'neat',
          translation: 'ordenado / pulcro',
          pronunciation: '/niːt/ (niit)',
          usage: 'Adjetivo muy común para código, interfaces o espacios limpios y bien organizados.',
        },
        {
          term: 'feedback',
          translation: 'retroalimentación / comentarios',
          pronunciation: '/ˈfiːdbæk/ (fíidbak)',
          usage: 'Sustantivo incontable en inglés (nunca lleva "-s"): opiniones útiles para mejorar.',
        },
        {
          term: 'step by step',
          translation: 'paso a paso',
          pronunciation: '/step baɪ step/ (step bai step)',
          usage: 'Expresión para describir un progreso gradual y ordenado.',
        },
      ],
    },
    shadowing: [
      {
        en: 'I am building my first developer portfolio website.',
        es: 'Estoy creando mi primer portafolio web como desarrollador.',
        pronunciationTip: 'En "building" la "u" no se pronuncia (/ˈbɪldɪŋ/) y el acento de "developer" cae en la segunda sílaba: de-VE-lo-per.',
      },
      {
        en: 'Right now I am writing clean HTML.',
        es: 'Ahora mismo estoy escribiendo HTML limpio.',
        pronunciationTip: 'La "w" de "writing" no se pronuncia (/ˈraɪtɪŋ/). Di cada letra de "HTML" en inglés: /eɪtʃ tiː em el/.',
      },
      {
        en: 'I am using TypeScript to keep the layout neat.',
        es: 'Estoy usando TypeScript para mantener el diseño ordenado.',
        pronunciationTip: 'Haz la "i" de "keep" y "neat" larga (/iː/), diferente de la "i" corta de "script".',
      },
      {
        en: 'She is giving me honest feedback on the colors.',
        es: 'Ella me dice con sinceridad qué le parecen los colores.',
        pronunciationTip: 'La "h" de "honest" es completamente muda (/ˈɒnɪst/).',
      },
      {
        en: 'This personal site is starting to look like a real product.',
        es: 'Este sitio personal empieza a parecer un producto de verdad.',
        pronunciationTip: 'Enlaza la /k/ de "look" con la /l/ de "like" sin meter una vocal entre ellas.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What is the speaker building this Saturday morning?',
        questionEs: '¿Qué está creando el hablante este sábado por la mañana?',
        hintEs: 'Revisa la primera oración para ver el proyecto principal.',
        sampleAnswer: 'They are building their first developer portfolio website.',
        sampleAnswerEs: 'Está creando su primer portafolio web como desarrollador.',
      },
      {
        id: 'q2',
        question: 'Which tools is the speaker using to keep the layout neat?',
        questionEs: '¿Qué herramientas está usando el hablante para mantener el diseño ordenado?',
        hintEs: 'Busca dos tecnologías nombradas en la cuarta oración.',
        sampleAnswer: 'They are using TypeScript and CSS Grid.',
        sampleAnswerEs: 'Está usando TypeScript y CSS Grid.',
      },
      {
        id: 'q3',
        question: 'Why is the speaker testing the navigation menu on a phone screen?',
        questionEs: '¿Por qué está probando el hablante el menú de navegación en la pantalla de un teléfono?',
        hintEs: 'Fíjate en qué tipo de usuarios menciona la sexta oración.',
        sampleAnswer: 'To make sure it works well for mobile visitors.',
        sampleAnswerEs: 'Para asegurarse de que funcione bien para quienes entran al sitio desde su celular.',
      },
      {
        id: 'q4',
        question: 'How is the speaker’s older sister helping?',
        questionEs: '¿Cómo está ayudando la hermana mayor del hablante?',
        hintEs: 'Mira qué está haciendo la hermana en la séptima frase.',
        sampleAnswer: 'She is giving honest feedback on the colors.',
        sampleAnswerEs: 'Le dice con sinceridad qué le parecen los colores.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Right now I am building ______ using ______.',
        instructionEs: 'Cuenta qué proyecto o práctica estás haciendo esta semana y con qué tecnología.',
        example: 'Right now I am building a task tracker app using React and TypeScript.',
        exampleEs: 'Ahora mismo estoy creando una aplicación para llevar el control de tareas con React y TypeScript.',
      },
      {
        id: 'p2',
        template: 'In this project, I am adding ______ so users can ______.',
        instructionEs: 'Describe una funcionalidad concreta que estás agregando y su beneficio.',
        example: 'In this project, I am adding dark mode so users can read comfortably at night.',
        exampleEs: 'En este proyecto estoy agregando el modo oscuro para que los usuarios puedan leer cómodamente por la noche.',
      },
      {
        id: 'p3',
        template: 'Step by step, I am improving my ______.',
        instructionEs: 'Menciona una habilidad de programación o inglés que estás mejorando actualmente.',
        example: 'Step by step, I am improving my CSS layout skills and spoken English.',
        exampleEs: 'Poco a poco, estoy aprendiendo a organizar mejor mis diseños con CSS y a hablar mejor en inglés.',
      },
    ],
    speaking: {
      title: 'What I Am Building Right Now',
      promptEs: "Tienes 55 segundos. Cuéntale a un compañero de clase o mentor en qué proyecto de programación estás trabajando, qué tecnologías estás usando y qué funcionalidad estás probando ahora mismo.",
      promptEn: "You have 55 seconds. Tell a classmate or mentor what coding project you are currently working on, what technologies you are using, and what feature you are testing right now.",
      durationSeconds: 55,
      guidingPoints: [
        'What project you are building right now',
        'Which tools or languages you are using',
        'One section or feature you are adding',
        'How you are testing your work',
      ],
      guidingPointsEs: [
        'Qué proyecto estás creando ahora mismo',
        'Qué herramientas o lenguajes estás usando',
        'Una sección o funcionalidad que estás agregando',
        'Cómo estás probando tu trabajo',
      ],
    },
    grammar: {
      title: 'Present Continuous (am / is / are + -ing)',
      explanationEs: 'Usamos el Present Continuous para acciones que están pasando ahora mismo o para proyectos en los que estamos trabajando por un tiempo. Se forma con sujeto + am/is/are + verbo en "-ing". Si el verbo termina en "-e" muda (write, make, use), quitamos esa "e" antes de agregar "-ing" (writing, making, using).',
      examples: [
        {
          en: 'Right now I am writing clean HTML.',
          es: 'Ahora mismo estoy escribiendo HTML limpio.',
        },
        {
          en: 'My sister is giving me feedback on the colors.',
          es: 'Mi hermana me dice qué le parecen los colores.',
        },
        {
          en: 'We are testing the menu on a phone screen.',
          es: 'Estamos probando el menú en la pantalla de un celular.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa la oración con el Present Continuous de "write": Right now I ______ (write) the README file.',
        promptEs: 'Completa la oración con el Present Continuous de "write" (escribir): "Ahora mismo estoy escribiendo el archivo README."',
        answer: 'am writing',
        acceptedAnswers: ['am writing', "'m writing"],
        feedbackEs: '¡Muy bien! Con "I" usamos "am". A "write" le quitamos la "e" final antes de agregar "-ing": "am writing".',
      },
    },
  },
  {
    dayId: 17,
    date: '2027-01-17',
    month: 1,
    week: 3,
    level: 'A1+',
    category: 'everyday',
    title: 'Calling My Best Friend',
    topicEs: 'Ponerse al día con un amigo cercano',
    reading: {
      sentences: [
        {
          en: 'On Sunday afternoon, I call my best friend Mateo to catch up.',
          es: 'El domingo por la tarde, llamo a mi mejor amigo Mateo para ponernos al día.',
        },
        {
          en: 'He answers quickly with a big laugh and asks, “What are you doing today?”',
          es: 'Contesta enseguida, se ríe a carcajadas y pregunta: "¿Qué estás haciendo hoy?"',
        },
        {
          en: 'I tell him I am not studying right now because I am taking a short break.',
          es: 'Le digo que no estoy estudiando ahora mismo porque me estoy tomando un descanso breve.',
        },
        {
          en: 'Then I ask him, “Are you still working at the bakery this month?”',
          es: 'Luego le pregunto: "¿Sigues trabajando en la panadería este mes?".',
        },
        {
          en: 'He says he is not working on Sundays anymore, so he is relaxing at home.',
          es: 'Dice que ya no trabaja los domingos, así que está descansando en casa.',
        },
        {
          en: 'We talk about our classes, funny videos, and plans for the next holiday.',
          es: 'Hablamos sobre nuestras clases, videos graciosos y planes para el próximo feriado.',
        },
        {
          en: 'Even though we live in different cities, a twenty-minute call feels great.',
          es: 'Aunque vivimos en ciudades distintas, da gusto hablar aunque sean veinte minutos.',
        },
        {
          en: 'Before hanging up, we promise to meet for coffee next weekend.',
          es: 'Antes de colgar, prometemos vernos para tomar un café el próximo fin de semana.',
        },
      ],
      glossary: [
        {
          term: 'catch up',
          translation: 'ponerse al día',
          pronunciation: '/kætʃ ʌp/ (kach ap)',
          usage: 'Se usa cuando hablas con alguien para contarse las novedades.',
        },
        {
          term: 'short break',
          translation: 'descanso breve / pausa',
          pronunciation: '/ʃɔːrt breɪk/ (short bréik)',
          usage: 'Pausa breve entre bloques de estudio o trabajo.',
        },
        {
          term: 'still',
          translation: 'todavía / aún',
          pronunciation: '/stɪl/ (stil)',
          usage: 'Indica que una situación continúa; suele ir antes del verbo principal con "-ing".',
        },
        {
          term: 'anymore',
          translation: 'ya no',
          pronunciation: '/ˌeniˈmɔːr/ (enimór)',
          usage: 'Se coloca al final de una frase negativa para indicar que algo dejó de pasar.',
        },
        {
          term: 'hanging up',
          translation: 'colgar (el teléfono)',
          pronunciation: '/ˈhæŋɪŋ ʌp/ (jánguin ap)',
          usage: 'De "hang up", terminar una llamada telefónica o videollamada.',
        },
      ],
    },
    shadowing: [
      {
        en: 'I call my best friend to catch up.',
        es: 'Llamo a mi mejor amigo para ponernos al día.',
        pronunciationTip: 'Di "catch up" sin hacer una pausa entre las dos palabras: /kætʃʌp/.',
      },
      {
        en: 'What are you doing today?',
        es: '¿Qué estás haciendo hoy?',
        pronunciationTip: 'En habla natural, "What are you" suele fluir rápido (/ˈwʌtər juː/) con entonación descendente al final.',
      },
      {
        en: 'I am not studying right now.',
        es: 'No estoy estudiando ahora mismo.',
        pronunciationTip: 'Acorta "I am" a "I’m" al hablar rápido y pronuncia "studying" con tres sílabas: STU-dy-ing.',
      },
      {
        en: 'Are you still working at the bakery this month?',
        es: '¿Sigues trabajando en la panadería este mes?',
        pronunciationTip: 'Al ser pregunta de sí/no, sube ligeramente la entonación al final en "month?".',
      },
      {
        en: 'Before hanging up, we promise to meet for coffee.',
        es: 'Antes de colgar, prometemos vernos para tomar un café.',
        pronunciationTip: 'Pronuncia "hanging" sin marcar una "g" dura al final; suena nasal como /ˈhæŋɪŋ/.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Why does the speaker call Mateo on Sunday afternoon?',
        questionEs: '¿Por qué llama el hablante a Mateo el domingo por la tarde?',
        hintEs: 'Fíjate en el phrasal verb de la primera oración.',
        sampleAnswer: 'They call Mateo to catch up with him.',
        sampleAnswerEs: 'Llama a Mateo para ponerse al día con él.',
      },
      {
        id: 'q2',
        question: 'Is the speaker studying during the phone call?',
        questionEs: '¿El hablante está estudiando durante la llamada?',
        hintEs: 'Revisa lo que dice el hablante en la tercera oración.',
        sampleAnswer: 'No, the speaker is not studying; they are taking a short break.',
        sampleAnswerEs: 'No, el hablante no está estudiando; se está tomando un descanso breve.',
      },
      {
        id: 'q3',
        question: 'What is Mateo doing instead of working at the bakery on Sunday?',
        questionEs: '¿Qué está haciendo Mateo en lugar de trabajar en la panadería el domingo?',
        hintEs: 'Mira la quinta oración para ver cómo pasa su domingo.',
        sampleAnswer: 'He is relaxing at home because he does not work on Sundays anymore.',
        sampleAnswerEs: 'Está descansando en casa porque ya no trabaja los domingos.',
      },
      {
        id: 'q4',
        question: 'What do they promise to do before hanging up?',
        questionEs: '¿Qué prometen hacer antes de colgar?',
        hintEs: 'Lee la última oración del texto.',
        sampleAnswer: 'They promise to meet for coffee next weekend.',
        sampleAnswerEs: 'Prometen verse para tomar un café el próximo fin de semana.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'I am not ______ right now because I am ______.',
        instructionEs: 'Usa una frase negativa y una afirmativa en Present Continuous sobre este momento.',
        example: 'I am not checking social media right now because I am practicing my English speaking.',
        exampleEs: 'No estoy viendo las redes sociales ahora mismo porque estoy practicando inglés en voz alta.',
      },
      {
        id: 'p2',
        template: 'When I catch up with my friend ______, we usually talk about ______.',
        instructionEs: 'Completa con el nombre de un amigo y los temas de los que suelen hablar.',
        example: 'When I catch up with my friend Lucas, we usually talk about university projects and video games.',
        exampleEs: 'Cuando me pongo al día con mi amigo Lucas, normalmente hablamos de proyectos universitarios y videojuegos.',
      },
      {
        id: 'p3',
        template: 'Are you still ______ this semester?',
        instructionEs: 'Escribe una pregunta real que podrías hacerle a un compañero de carrera.',
        example: 'Are you still practicing Python algorithms this semester?',
        exampleEs: '¿Sigues practicando algoritmos en Python este semestre?',
      },
    ],
    speaking: {
      title: 'Catching Up on a Call',
      promptEs: 'Tienes 55 segundos. Graba una nota de voz para tu mejor amigo. Cuéntale qué estás haciendo ahora, qué no vas a hacer hoy y hazle dos preguntas sobre su semana.',
      promptEn: "You have 55 seconds. Record a friendly voice note to your best friend saying what you are doing right now, what you are not doing today, and asking two questions about their week.",
      durationSeconds: 55,
      guidingPoints: [
        'Greet your friend warmly',
        'Say what you are doing right now',
        'Say one thing you are not doing today',
        'Ask two Present Continuous questions',
      ],
      guidingPointsEs: [
        'Saluda a tu amigo con cariño',
        'Di qué estás haciendo ahora mismo',
        'Di una cosa que no estás haciendo hoy',
        'Haz dos preguntas en Present Continuous',
      ],
    },
    grammar: {
      title: 'Present Continuous en preguntas y oraciones negativas',
      explanationEs: 'Para negar en Present Continuous, agrega "not" después de am/is/are (I am not studying, He isn’t working). Para hacer preguntas, coloca am/is/are antes del sujeto: "Are you working?" o "What are you doing?". En este tiempo verbal no se usa "do/does".',
      examples: [
        {
          en: 'I am not studying right now.',
          es: 'No estoy estudiando ahora mismo.',
        },
        {
          en: 'He isn’t working on Sundays anymore.',
          es: 'Él ya no trabaja los domingos.',
        },
        {
          en: 'Are you still living in the same apartment?',
          es: '¿Sigues viviendo en el mismo apartamento?',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Completa la pregunta correctamente: "______ your teammate testing the new login page?"',
        promptEs: 'Completa la pregunta correctamente: "¿Tu compañero está probando la nueva página de inicio de sesión?"',
        options: ['Does', 'Is', 'Are', 'Do'],
        answer: 'Is',
        feedbackEs: '¡Correcto! Como el verbo principal tiene "-ing" ("testing") y el sujeto es singular ("your teammate"), usamos "Is".',
      },
    },
  },
  {
    dayId: 18,
    date: '2027-01-18',
    month: 1,
    week: 3,
    level: 'A1+',
    category: 'everyday',
    title: 'Weather and Clothes in January',
    topicEs: 'Describir el clima y la ropa del día',
    reading: {
      sentences: [
        {
          en: 'Every morning in January, I check the weather forecast before choosing my clothes.',
          es: 'Cada mañana de enero reviso el pronóstico del tiempo antes de decidir qué ponerme.',
        },
        {
          en: 'Today it is cool and windy outside, with gray clouds across the sky.',
          es: 'Hoy hace fresco y corre viento. El cielo está cubierto de nubes grises.',
        },
        {
          en: 'It is not raining yet, but the air feels damp near the bus stop.',
          es: 'Todavía no está lloviendo, pero el aire se siente húmedo cerca de la parada del autobús.',
        },
        {
          en: 'Because the wind is strong, I wear a warm hoodie under a light jacket.',
          es: 'Como el viento es fuerte, uso una sudadera abrigada debajo de una chaqueta ligera.',
        },
        {
          en: 'I also put on dark jeans and comfortable sneakers, and grab a small folding umbrella.',
          es: 'También me pongo unos jeans oscuros y tenis cómodos, y agarro un paraguas plegable pequeño.',
        },
        {
          en: 'Inside the university lab, it is always warm because dozens of computers run together.',
          es: 'En el laboratorio de la universidad siempre hace calor porque hay decenas de computadoras prendidas al mismo tiempo.',
        },
        {
          en: 'Wearing layers helps me stay comfortable in both cold streets and heated rooms.',
          es: 'Vestirme en capas me ayuda a estar cómodo tanto en la calle cuando hace frío como en lugares con calefacción.',
        },
        {
          en: 'In the evening, it gets chilly again, so I zip up my jacket for the walk home.',
          es: 'Al anochecer, vuelve a hacer fresco, así que me cierro la chaqueta para volver a casa a pie.',
        },
      ],
      glossary: [
        {
          term: 'weather forecast',
          translation: 'pronóstico del tiempo',
          pronunciation: '/ˈweðər ˈfɔːrkæst/ (uéder fórkast)',
          usage: 'Predicción de cómo estará el tiempo, como la que consultas en el celular o ves en las noticias.',
        },
        {
          term: 'windy',
          translation: 'ventoso / con mucho viento',
          pronunciation: '/ˈwɪndi/ (uíndi)',
          usage: 'Viene de "wind" (viento). Por ejemplo: "It is windy today" (Hoy hace viento).',
        },
        {
          term: 'damp',
          translation: 'húmedo',
          pronunciation: '/dæmp/ (damp)',
          usage: 'Describe aire o superficies ligeramente mojadas o húmedas.',
        },
        {
          term: 'hoodie',
          translation: 'sudadera con capucha',
          pronunciation: '/ˈhʊdi/ (júdi)',
          usage: 'Prenda casual muy popular entre estudiantes y programadores.',
        },
        {
          term: 'layers',
          translation: 'capas (de ropa)',
          pronunciation: '/ˈleɪərz/ (léierz)',
          usage: 'Ponerte varias prendas, una encima de otra, te permite adaptarte a los cambios de temperatura.',
        },
        {
          term: 'chilly',
          translation: 'fresco / algo frío',
          pronunciation: '/ˈtʃɪli/ (chíli)',
          usage: 'Más suave que "freezing"; ideal para noches frescas.',
        },
      ],
    },
    shadowing: [
      {
        en: 'I check the weather forecast before choosing my clothes.',
        es: 'Reviso el pronóstico del tiempo antes de decidir qué ponerme.',
        pronunciationTip: 'En "clothes" la pronunciación más común es de una sola sílaba (/kloʊðz/ o /kloʊz/), no "clo-thes".',
      },
      {
        en: 'Today it is cool and windy outside.',
        es: 'Hoy hace fresco y corre viento.',
        pronunciationTip: 'Pronuncia "it is" como "it’s" (/ɪts/) si quieres mayor fluidez, y alarga la "oo" de "cool".',
      },
      {
        en: 'I wear a warm hoodie under a light jacket.',
        es: 'Uso una sudadera abrigada debajo de una chaqueta ligera.',
        pronunciationTip: 'La "h" de "hoodie" es aspirada y suave; la "gh" de "light" es completamente muda (/laɪt/).',
      },
      {
        en: 'Wearing layers helps me stay comfortable.',
        es: 'Vestirme en capas me ayuda a estar cómodo.',
        pronunciationTip: '"Comfortable" suele pronunciarse en tres sílabas (/ˈkʌmftərbəl/), no en cuatro.',
      },
      {
        en: 'In the evening, it gets chilly again.',
        es: 'Al anochecer, vuelve a hacer fresco.',
        pronunciationTip: 'Conecta "gets chilly" suavemente y recuerda la "ch" fuerte en "chilly".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What is the weather like outside today?',
        questionEs: '¿Cómo está el tiempo hoy?',
        hintEs: 'Busca los adjetivos del clima en la segunda y tercera oración.',
        sampleAnswer: 'It is cool, windy, cloudy, and damp, though it is not raining yet.',
        sampleAnswerEs: 'Hace fresco, corre viento y el cielo está nublado. Se siente la humedad, pero todavía no llueve.',
      },
      {
        id: 'q2',
        question: 'What clothes does the speaker wear because of the strong wind?',
        questionEs: '¿Qué se pone el hablante para protegerse del viento fuerte?',
        hintEs: 'Revisa la cuarta y quinta oración.',
        sampleAnswer: 'The speaker wears a warm hoodie under a light jacket, dark jeans, and comfortable sneakers.',
        sampleAnswerEs: 'El hablante lleva una sudadera abrigada debajo de una chaqueta ligera, jeans oscuros y tenis cómodos.',
      },
      {
        id: 'q3',
        question: 'Why is it always warm inside the university lab?',
        questionEs: '¿Por qué siempre hace calor en el laboratorio de la universidad?',
        hintEs: 'Mira la causa mencionada en la sexta oración.',
        sampleAnswer: 'Because dozens of computers run together inside the room.',
        sampleAnswerEs: 'Porque decenas de computadoras funcionan a la vez dentro del salón.',
      },
      {
        id: 'q4',
        question: 'How does wearing layers help the speaker during the day?',
        questionEs: '¿Cómo le ayuda al hablante vestirse en capas durante el día?',
        hintEs: 'Consulta la séptima oración.',
        sampleAnswer: 'It helps the speaker stay comfortable in both cold streets and heated rooms.',
        sampleAnswerEs: 'Le ayuda a estar cómodo tanto en la calle cuando hace frío como en lugares con calefacción.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Today in my city, it is ______ and ______.',
        instructionEs: 'Describe cómo está el tiempo hoy donde vives. Usa dos adjetivos en inglés.',
        example: 'Today in my city, it is sunny and slightly windy.',
        exampleEs: 'Hoy hay sol y un poco de viento en mi ciudad.',
      },
      {
        id: 'p2',
        template: 'When it is cold or rainy, I usually wear ______ to study.',
        instructionEs: 'Cuenta qué prenda usas normalmente para estudiar en días fríos o lluviosos.',
        example: 'When it is cold or rainy, I usually wear a thick hoodie and warm socks to study.',
        exampleEs: 'Cuando hace frío o llueve, suelo ponerme una sudadera gruesa con capucha y calcetines abrigados para estudiar.',
      },
      {
        id: 'p3',
        template: "Inside my room, it is ___ in the morning, but it gets ___ in the afternoon.",
        instructionEs: 'Describe la temperatura de tu espacio de estudio.',
        example: 'Inside my room, it is comfortable in the morning, but it gets warm in the afternoon.',
        exampleEs: 'Dentro de mi cuarto la temperatura es agradable por la mañana, pero hace calor por la tarde.',
      },
    ],
    speaking: {
      title: 'Today’s Weather and Outfit',
      promptEs: "Tienes 55 segundos. Describe el tiempo que hace hoy en tu ciudad, la ropa que llevas puesta y cómo cambia la temperatura entre la mañana y la noche.",
      promptEn: "You have 55 seconds. Describe today’s weather in your city, what clothes you are wearing, and how the temperature changes between morning and evening.",
      durationSeconds: 55,
      guidingPoints: [
        'Use "It is + adjective" for today’s weather',
        'Mention if it is sunny, cloudy, windy, or rainy',
        'Describe 3 clothing items you wear',
        'Compare morning and evening temperatures',
      ],
      guidingPointsEs: [
        'Usa "It is + adjetivo" para describir el clima de hoy',
        'Menciona si hay sol, nubes, viento o lluvia',
        'Describe 3 prendas de ropa que usas',
        'Compara las temperaturas de la mañana y de la noche',
      ],
    },
    grammar: {
      title: 'Expresiones del clima con It is + adjetivo',
      explanationEs: 'En inglés nunca dejamos el verbo sin sujeto cuando hablamos del clima (no decimos "Is sunny" ni "Makes cold"). Para describir el clima con un adjetivo, usamos el sujeto impersonal "it" seguido de "is" (It is sunny / It is windy / It is chilly). Muchos adjetivos del clima se forman añadiendo "-y" a un sustantivo: sun -> sunny, wind -> windy, cloud -> cloudy, rain -> rainy.',
      examples: [
        {
          en: 'It is cool and windy outside today.',
          es: 'Hoy hace fresco y corre viento.',
        },
        {
          en: 'Is it rainy in your city in January?',
          es: '¿Llueve en tu ciudad en enero?',
        },
        {
          en: 'It isn’t hot this morning; it is chilly.',
          es: 'Esta mañana no hace calor; hace fresco.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa la oración con el sujeto y verbo correctos: "Look outside! ______ very sunny today."',
        promptEs: 'Completa la oración con el sujeto y verbo correctos: "¡Mira afuera! Hoy hace mucho sol."',
        answer: 'It is',
        acceptedAnswers: ['It is', "It's"],
        feedbackEs: '¡Exacto! Para describir el tiempo con el adjetivo "sunny", necesitamos "it is" o "it’s".',
      },
    },
  },
  {
    dayId: 19,
    date: '2027-01-19',
    month: 1,
    week: 3,
    level: 'A1+',
    category: 'software',
    title: 'Pair Programming with a Classmate',
    topicEs: 'Programación en pareja con un compañero',
    reading: {
      sentences: [
        {
          en: 'This afternoon, I am doing pair programming with my classmate Sofía.',
          es: 'Esta tarde estoy programando en pareja con mi compañera Sofía.',
        },
        {
          en: 'Our teacher gave us a tricky JavaScript problem about filtering a shopping list.',
          es: 'Nuestro profesor nos puso un ejercicio difícil de JavaScript: filtrar una lista de compras.',
        },
        {
          en: 'First, I share my screen with her and type the initial function.',
          es: 'Primero, comparto mi pantalla con ella y escribo la función inicial.',
        },
        {
          en: 'She watches the code closely and asks me good questions about edge cases.',
          es: 'Ella observa el código con atención y me hace buenas preguntas sobre casos límite.',
        },
        {
          en: 'When a small bug appears, we do not panic; we read the console error together.',
          es: 'Cuando aparece un error pequeño, no nos desesperamos; leemos juntos el mensaje de la consola.',
        },
        {
          en: 'I explain my idea to her, and she spots a missing return statement right away.',
          es: 'Le explico mi idea y enseguida se da cuenta de que falta un return.',
        },
        {
          en: 'After fifteen minutes, we switch roles so I can review her code too.',
          es: 'Después de quince minutos, cambiamos de rol para que yo también pueda revisar su código.',
        },
        {
          en: 'Working with classmates helps me learn faster, and I really enjoy helping them.',
          es: 'Trabajar con mis compañeros me ayuda a aprender más rápido y me gusta mucho ayudarlos.',
        },
      ],
      glossary: [
        {
          term: 'pair programming',
          translation: 'programación en pareja',
          pronunciation: '/peər ˈproʊɡræmɪŋ/ (per próugramin)',
          usage: 'Técnica donde dos desarrolladores trabajan juntos en el mismo código: uno escribe y el otro revisa.',
        },
        {
          term: 'tricky',
          translation: 'complicado / con truco',
          pronunciation: '/ˈtrɪki/ (tríki)',
          usage: 'Describe un problema que requiere atención porque tiene detalles engañosos.',
        },
        {
          term: 'edge cases',
          translation: 'casos límite / escenarios extremos',
          pronunciation: '/edʒ ˈkeɪsɪz/ (edch kéisiz)',
          usage: 'Entradas inusuales como listas vacías o números negativos que pueden romper una función.',
        },
        {
          term: 'spots',
          translation: 'detecta / ve rápidamente',
          pronunciation: '/spɒts/ (spots)',
          usage: 'En programación, "spot" se usa cuando te das cuenta de que hay un error o de que falta algo.',
        },
        {
          term: 'switch roles',
          translation: 'cambiar de roles',
          pronunciation: '/swɪtʃ roʊlz/ (suích róulz)',
          usage: 'Cambiar de turno: quien estaba programando pasa a revisar el código y viceversa.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Our teacher gave us a tricky JavaScript problem.',
        es: 'Nuestro profesor nos puso un ejercicio difícil de JavaScript.',
        pronunciationTip: 'Une "gave us" como /ɡeɪvʌs/ para mantener el ritmo natural de la frase.',
      },
      {
        en: 'I share my screen with her and type the function.',
        es: 'Comparto mi pantalla con ella y escribo la función.',
        pronunciationTip: 'Pronuncia "with her" enlazando suavemente (/wɪðər/) sin pausar entre ambas palabras.',
      },
      {
        en: 'She asks me good questions about edge cases.',
        es: 'Ella me hace buenas preguntas sobre casos límite.',
        pronunciationTip: 'No omitas la "s" final en "asks" ni la sílaba extra en el plural "cases" (/ˈkeɪsɪz/).',
      },
      {
        en: 'She spots a missing return statement right away.',
        es: 'Ella se da cuenta enseguida de que falta un return.',
        pronunciationTip: 'En "return" el acento va en la segunda sílaba (/rɪˈtɜːrn/) y "right away" se conecta como /raɪtəˈweɪ/.',
      },
      {
        en: 'Working with classmates helps me learn faster.',
        es: 'Trabajar con compañeros me ayuda a aprender más rápido.',
        pronunciationTip: 'Marca claramente el grupo consonántico "lps" en "helps" antes de pasar a "me".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What kind of problem did the teacher give the two students?',
        questionEs: '¿Qué tipo de problema les dio el profesor a los dos estudiantes?',
        hintEs: 'Busca la descripción del ejercicio en la segunda oración.',
        sampleAnswer: 'The teacher gave them a tricky JavaScript problem about filtering a shopping list.',
        sampleAnswerEs: 'El profesor les puso un ejercicio difícil de JavaScript: filtrar una lista de compras.',
      },
      {
        id: 'q2',
        question: 'What does Sofía do while the speaker types the initial function?',
        questionEs: '¿Qué hace Sofía mientras el hablante escribe la función inicial?',
        hintEs: 'Fíjate en las dos acciones de Sofía en la cuarta oración.',
        sampleAnswer: 'She watches the code closely and asks good questions about edge cases.',
        sampleAnswerEs: 'Ella observa el código con atención y hace buenas preguntas sobre casos límite.',
      },
      {
        id: 'q3',
        question: 'What mistake does Sofía spot in the code?',
        questionEs: '¿Qué error detecta Sofía en el código?',
        hintEs: 'Revisa la sexta oración del texto.',
        sampleAnswer: 'She spots a missing return statement right away.',
        sampleAnswerEs: 'Se da cuenta enseguida de que falta un return.',
      },
      {
        id: 'q4',
        question: 'Why do they switch roles after fifteen minutes?',
        questionEs: '¿Por qué cambian de rol después de quince minutos?',
        hintEs: 'Mira la séptima oración para conocer el motivo.',
        sampleAnswer: 'They switch roles so the speaker can review Sofía’s code too.',
        sampleAnswerEs: 'Cambian de rol para que el hablante también pueda revisar el código de Sofía.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'When I have a tricky bug, I ask ______ to help me check ______.',
        instructionEs: 'Indica quién te ayuda y qué suelen revisar.',
        example: 'When I have a tricky bug, I ask my classmate Carlos to help me check the console logs.',
        exampleEs: 'Cuando tengo un error complicado, le pido a mi compañero Carlos que me ayude a revisar los registros de la consola.',
      },
      {
        id: 'p2',
        template: 'I explain ______ to ______, and ______ gives me ______.',
        instructionEs: 'Describe un intercambio con un compañero o una compañera de estudio. Para la misma persona, combina "to him" con "he gives", o "to her" con "she gives".',
        example: 'I explain my API structure to her, and she gives me clear suggestions.',
        exampleEs: 'Le explico la estructura de mi API y ella me da sugerencias claras.',
      },
      {
        id: 'p3',
        template: 'Our professors give us ______ every week, and we solve them together.',
        instructionEs: 'Describe un tipo de tarea o laboratorio que resuelves con otros estudiantes.',
        example: 'Our professors give us database queries every week, and we solve them together.',
        exampleEs: 'Nuestros profesores nos dan consultas de bases de datos cada semana y las resolvemos juntos.',
      },
    ],
    speaking: {
      title: 'Coding Together with a Partner',
      promptEs: "Tienes 55 segundos. Describe cómo colaboras con un compañero de clase en un ejercicio de programación, usando pronombres de objeto como me, him, her, us y them.",
      promptEn: "You have 55 seconds. Describe how you collaborate with a classmate on a coding exercise, using object pronouns like me, him, her, us, and them.",
      durationSeconds: 55,
      guidingPoints: [
        'Who you like to code with',
        'How they help you with tricky bugs',
        'How you share ideas with him/her/them',
        'Why teamwork helps us learn faster',
      ],
      guidingPointsEs: [
        'Con quién te gusta programar',
        'Cómo te ayudan con errores complicados',
        'Cómo compartes ideas con él, ella o ellos',
        'Por qué el trabajo en equipo nos ayuda a aprender más rápido',
      ],
    },
    grammar: {
      title: 'Pronombres objeto (me, him, her, us, them)',
      explanationEs: 'Los pronombres de sujeto (I, you, he, she, it, we, they) indican de quién o de qué se habla. En oraciones afirmativas suelen ir antes del verbo. Los pronombres de objeto (me, you, him, her, it, us, them) suelen ir después de un verbo o de una preposición (with, to, for, about). Ejemplo: "She helps me" (no "She helps I"), "I share my screen with her" (no "with she").',
      examples: [
        {
          en: 'Our teacher gave us a tricky JavaScript problem.',
          es: 'Nuestro profesor nos puso un ejercicio difícil de JavaScript.',
        },
        {
          en: 'I share my screen with her and explain the bug.',
          es: 'Comparto mi pantalla con ella y le explico el error.',
        },
        {
          en: 'I really enjoy helping them with CSS.',
          es: 'Me gusta mucho ayudarlos con CSS.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: "Elige el pronombre de objeto que corresponde a “he”: \"David is stuck on a Git error, so I am calling ______ now.\"",
        promptEs: "Elige el pronombre de objeto que corresponde a “he”: \"David no sabe cómo resolver un error de Git, así que ___ estoy llamando ahora.\"",
        options: ['he', 'his', 'him', 'them'],
        answer: 'him',
        feedbackEs: '¡Bien hecho! Después del verbo "calling" necesitamos el pronombre objeto masculino singular: "him".',
      },
    },
  },
  {
    dayId: 20,
    date: '2027-01-20',
    month: 1,
    week: 3,
    level: 'A1+',
    category: 'everyday',
    title: 'Cooking Dinner in Twenty Minutes',
    topicEs: 'Instrucciones rápidas para cocinar la cena',
    reading: {
      sentences: [
        {
          en: 'On busy study nights, I cook a quick pasta dish with vegetables in twenty minutes.',
          es: 'Las noches en que tengo mucho que estudiar, preparo una pasta rápida con verduras en veinte minutos.',
        },
        {
          en: 'First, boil a pot of salted water and add two cups of pasta.',
          es: 'Primero, pon a hervir agua con sal en una olla y agrega dos tazas de pasta.',
        },
        {
          en: 'While the pasta cooks, chop one tomato, some garlic, and fresh spinach.',
          es: 'Mientras la pasta se cocina, pica un tomate, un poco de ajo y espinaca fresca.',
        },
        {
          en: 'Heat two tablespoons of olive oil in a frying pan over medium heat and add the garlic.',
          es: 'Calienta dos cucharadas de aceite de oliva en una sartén a fuego medio y agrega el ajo.',
        },
        {
          en: 'Do not burn the garlic; stir it gently for just thirty seconds.',
          es: 'No dejes que se queme el ajo: revuélvelo despacio durante solo treinta segundos.',
        },
        {
          en: 'Next, add the chopped tomato and spinach, and season everything with salt and black pepper.',
          es: 'Luego, agrega el tomate picado y la espinaca, y sazona todo con sal y pimienta negra.',
        },
        {
          en: 'Drain the pasta, mix it into the pan, and sprinkle a little cheese on top.',
          es: 'Escurre la pasta, échala a la sartén, mezcla todo y espolvorea un poco de queso encima.',
        },
        {
          en: 'Turn off the stove, serve the pasta hot, and enjoy a healthy homemade dinner.',
          es: 'Apaga la estufa, sirve la pasta caliente y disfruta de una cena casera saludable.',
        },
      ],
      glossary: [
        {
          term: 'boil',
          translation: 'hervir',
          pronunciation: '/bɔɪl/ (bóil)',
          usage: 'Calentar un líquido hasta que salgan burbujas; básico en recetas.',
        },
        {
          term: 'chop',
          translation: 'picar / cortar en trozos',
          pronunciation: '/tʃɒp/ (chop)',
          usage: 'Cortar verduras o ingredientes en pedazos pequeños con cuchillo.',
        },
        {
          term: 'frying pan',
          translation: 'sartén',
          pronunciation: '/ˈfraɪɪŋ pæn/ (fráiyin pan)',
          usage: 'Utensilio plano con mango para saltear o freír comida.',
        },
        {
          term: 'stir',
          translation: 'revolver / remover',
          pronunciation: '/stɜːr/ (ster)',
          usage: 'Mover la comida con una cuchara para mezclarla y evitar que se pegue.',
        },
        {
          term: 'drain',
          translation: 'escurrir / colar',
          pronunciation: '/dreɪn/ (dréin)',
          usage: 'Quitar el agua de la pasta o verduras después de cocinarlas.',
        },
        {
          term: 'homemade',
          translation: 'casero / hecho en casa',
          pronunciation: '/ˌhoʊmˈmeɪd/ (jóum-méid)',
          usage: 'Se dice de la comida que preparas en casa.',
        },
      ],
    },
    shadowing: [
      {
        en: 'First, boil a pot of salted water.',
        es: 'Primero, pon a hervir agua con sal en una olla.',
        pronunciationTip: 'En "salted" pronuncia la terminación "-ed" como /ɪd/ (/ˈsɔːltɪd/) porque el verbo termina en "t".',
      },
      {
        en: 'Heat two tablespoons of olive oil over medium heat.',
        es: 'Calienta dos cucharadas de aceite de oliva a fuego medio.',
        pronunciationTip: 'Alarga la vocal de "heat" (/hiːt/) para que no suene como "hit" (/hɪt/).',
      },
      {
        en: 'Do not burn the garlic; stir it gently.',
        es: 'No dejes que se queme el ajo: revuélvelo despacio.',
        pronunciationTip: 'En "burn" y "stir" la vocal central suena igual: /ɜːr/ (como una "e" redondeada con "r").',
      },
      {
        en: 'Drain the pasta and mix it into the pan.',
        es: 'Escurre la pasta, échala a la sartén y mezcla todo.',
        pronunciationTip: 'Enlaza "mix it into" con ritmo continuo: /mɪks ɪt ˈɪntuː/.',
      },
      {
        en: 'Turn off the stove and serve the pasta hot.',
        es: 'Apaga la estufa y sirve la pasta caliente.',
        pronunciationTip: 'Une "turn off" (/tɜːrn ɒf/) y aspira suavemente la "h" en "hot".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'How long does it take to cook this vegetable pasta?',
        questionEs: '¿Cuánto se tarda en preparar esta pasta con verduras?',
        hintEs: 'Revisa el tiempo mencionado en la primera oración.',
        sampleAnswer: 'It takes twenty minutes.',
        sampleAnswerEs: 'Se tarda veinte minutos.',
      },
      {
        id: 'q2',
        question: 'What three ingredients does the speaker chop while the pasta cooks?',
        questionEs: '¿Qué tres ingredientes pica el hablante mientras la pasta se cocina?',
        hintEs: 'Mira la tercera oración.',
        sampleAnswer: 'One tomato, some garlic, and fresh spinach.',
        sampleAnswerEs: 'Un tomate, un poco de ajo y espinaca fresca.',
      },
      {
        id: 'q3',
        question: 'How long should you stir the garlic so it does not burn?',
        questionEs: '¿Cuánto tiempo debes revolver el ajo para que no se queme?',
        hintEs: 'Fíjate en la advertencia de la quinta oración.',
        sampleAnswer: 'You should stir it gently for just thirty seconds.',
        sampleAnswerEs: 'Revuélvelo despacio durante solo treinta segundos.',
      },
      {
        id: 'q4',
        question: 'What do you do right after draining the pasta?',
        questionEs: '¿Qué haces justo después de escurrir la pasta?',
        hintEs: 'Lee la séptima oración del texto.',
        sampleAnswer: 'You mix it into the pan and sprinkle a little cheese on top.',
        sampleAnswerEs: 'La echas a la sartén, mezclas todo y espolvoreas un poco de queso encima.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'To make my favorite quick meal, first ______ and then ______.',
        instructionEs: 'Escribe los dos primeros pasos de una comida rápida que sepas preparar usando imperativos.',
        example: 'To make my favorite quick meal, first cook two eggs in a pan and then add sliced avocado.',
        exampleEs: 'Para preparar mi plato rápido favorito, primero cocina dos huevos en una sartén y luego agrega aguacate en rodajas.',
      },
      {
        id: 'p2',
        template: 'When you install my project, do not forget to ______.',
        instructionEs: 'Escribe una instrucción para un README usando un imperativo negativo.',
        example: 'When you install my project, do not forget to run npm install before starting the server.',
        exampleEs: 'Cuando instales mi proyecto, no olvides ejecutar npm install antes de iniciar el servidor.',
      },
      {
        id: 'p3',
        template: 'After cooking dinner, I always ______ before returning to my code.',
        instructionEs: 'Cuenta un hábito sencillo después de cenar.',
        example: 'After cooking dinner, I always wash the pan before returning to my code.',
        exampleEs: 'Después de preparar la cena, siempre lavo la sartén antes de volver a programar.',
      },
    ],
    speaking: {
      title: 'My 20-Minute Recipe Instructions',
      promptEs: 'Tienes 55 segundos. Elige un plato o una bebida que te guste y se prepare rápido. Explica paso a paso cómo se hace. Usa verbos en imperativo y palabras como first, next y finally.',
      promptEn: "You have 55 seconds. Give step-by-step instructions to prepare your favorite quick meal or drink using clear imperatives and sequence words like first, next, and finally.",
      durationSeconds: 55,
      guidingPoints: [
        'Name your quick meal or drink',
        'Give 3 to 4 steps with imperative verbs',
        'Include one negative warning (Do not...)',
        'Finish with how you serve or enjoy it',
      ],
      guidingPointsEs: [
        'Di qué plato o bebida rápida vas a preparar',
        'Da de 3 a 4 pasos con verbos en imperativo',
        'Incluye una advertencia con "Do not..."',
        'Termina explicando cómo la sirves o la disfrutas',
      ],
    },
    grammar: {
      title: 'Imperativos para dar pasos claros',
      explanationEs: 'Usamos el imperativo para dar instrucciones, recetas, comandos de terminal o pasos en documentación técnica. Se forma directamente con el verbo base SIN sujeto ("Boil the water", "Run the tests"). Para dar una advertencia negativa, colocamos "Do not" o "Don’t" delante del verbo base ("Do not burn the garlic", "Don’t push secrets to GitHub").',
      examples: [
        {
          en: 'Boil a pot of salted water and add the pasta.',
          es: 'Pon a hervir agua con sal en una olla y agrega la pasta.',
        },
        {
          en: 'Do not burn the garlic.',
          es: 'No quemes el ajo.',
        },
        {
          en: 'Clone the repository and open the terminal.',
          es: 'Clona el repositorio y abre la terminal.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: '¿Qué instrucción está correctamente escrita en imperativo negativo?',
        promptEs: '¿Qué instrucción está correctamente escrita en imperativo negativo ("No olvides guardar tu archivo")?',
        options: [
          'Not forget to save your file.',
          'Do not forget to save your file.',
          'You no forget to save your file.',
          'Does not forget to save your file.',
        ],
        answer: 'Do not forget to save your file.',
        feedbackEs: '¡Exacto! Para formar el imperativo negativo, coloca "Do not" o "Don’t" antes del verbo en su forma base.',
      },
    },
  },
  {
    dayId: 21,
    date: '2027-01-21',
    month: 1,
    week: 3,
    level: 'A1+',
    category: 'software',
    title: 'How I Organize My Study Tasks',
    topicEs: 'Organizar tareas y prioridades de código',
    reading: {
      sentences: [
        {
          en: 'Every Thursday morning, I review my study board before opening any code.',
          es: 'Los jueves por la mañana reviso mi tablero de tareas de estudio antes de abrir el código.',
        },
        {
          en: 'I use a simple task board with three columns: To Do, Doing, and Done.',
          es: 'Uso un tablero de tareas sencillo con tres columnas: Por hacer, En progreso y Hecho.',
        },
        {
          en: 'Today I have to finish my database homework because the deadline is tonight.',
          es: 'Hoy tengo que terminar mi tarea de bases de datos porque la tengo que entregar esta noche.',
        },
        {
          en: 'I also need to fix two broken links on my personal portfolio page.',
          es: 'También necesito arreglar dos enlaces rotos en mi portafolio web.',
        },
        {
          en: 'After those priorities, I want to learn a new Tailwind CSS trick for cards.',
          es: 'Cuando termine lo más urgente, quiero aprender un truco nuevo de Tailwind CSS para hacer tarjetas.',
        },
        {
          en: 'If a task feels too big, I break it into tiny twenty-minute steps.',
          es: 'Si una tarea parece demasiado grande, la divido en pasos cortos de veinte minutos.',
        },
        {
          en: 'I do not try to do everything at once, because multitasking slows me down.',
          es: 'No intento hacer todo a la vez porque, si hago varias cosas al mismo tiempo, avanzo más lento.',
        },
        {
          en: 'Moving a completed card to the Done column always gives me great motivation.',
          es: 'Siempre me anima pasar una tarea terminada a la columna «Hecho».',
        },
      ],
      glossary: [
        {
          term: 'task board',
          translation: 'tablero de tareas',
          pronunciation: '/ˈtæsk bɔːrd/',
          usage: 'Tablero en el que organizas las tareas según su estado.',
        },
        {
          term: 'deadline',
          translation: 'fecha límite / plazo de entrega',
          pronunciation: '/ˈdedlaɪn/ (dédlain)',
          usage: 'El último momento que tienes para entregar una tarea o terminar un trabajo.',
        },
        {
          term: 'broken links',
          translation: 'enlaces rotos',
          pronunciation: '/ˈbroʊkən lɪŋks/ (bróuken links)',
          usage: 'Hipervínculos que llevan a un error 404 o no abren correctamente.',
        },
        {
          term: 'tiny',
          translation: 'diminuto / muy pequeño',
          pronunciation: '/ˈtaɪni/ (táini)',
          usage: 'Adjetivo útil para dividir tareas complejas en pasos manejables.',
        },
        {
          term: 'at once',
          translation: 'a la vez / al mismo tiempo',
          pronunciation: '/æt wʌns/ (at uáns)',
          usage: 'Expresión común: "Don’t fix ten bugs at once."',
        },
        {
          term: 'slows me down',
          translation: 'me frena / hace que avance más lento',
          pronunciation: '/sloʊz miː daʊn/ (slóuz mi dáun)',
          usage: 'Phrasal verb "slow down" con pronombre objeto en el medio.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Today I have to finish my database homework.',
        es: 'Hoy tengo que terminar mi tarea de bases de datos.',
        pronunciationTip: 'En "have to" la "v" suena suave como una "f": /ˈhæftə/ (jáf-ta).',
      },
      {
        en: 'I need to fix two broken links on my portfolio.',
        es: 'Necesito arreglar dos enlaces rotos en mi portafolio.',
        pronunciationTip: 'Pronuncia "need to" enlazado como /ˈniːdtə/ y marca la "k" y "s" al final de "links".',
      },
      {
        en: 'I want to learn a new Tailwind CSS trick.',
        es: 'Quiero aprender un nuevo truco de Tailwind CSS.',
        pronunciationTip: 'Al hablar rápido, "want to" puede sonar natural como /ˈwɒntə/, manteniendo clara la palabra "learn".',
      },
      {
        en: 'I break it into tiny twenty-minute steps.',
        es: 'La divido en pasos cortos de veinte minutos.',
        pronunciationTip: 'En "tiny" la primera "i" se pronuncia "ai" (/ˈtaɪni/), no "ti-ni".',
      },
      {
        en: 'Multitasking slows me down.',
        es: 'Si hago varias cosas a la vez, avanzo más lento.',
        pronunciationTip: 'No pongas una "e" antes de "slows"; empieza directo en /s/: /sloʊz/.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What three columns does the speaker use on their task board?',
        questionEs: '¿Qué tres columnas usa el hablante en su tablero de tareas?',
        hintEs: 'Busca los nombres de las columnas en la segunda oración.',
        sampleAnswer: 'The three columns are To Do, Doing, and Done.',
        sampleAnswerEs: 'Las tres columnas son «Por hacer», «En progreso» y «Hecho».',
      },
      {
        id: 'q2',
        question: 'Why does the speaker have to finish database homework today?',
        questionEs: '¿Por qué tiene que terminar el hablante su tarea de bases de datos hoy?',
        hintEs: 'Fíjate en la razón dada en la tercera oración.',
        sampleAnswer: 'Because the deadline is tonight.',
        sampleAnswerEs: 'Porque tiene que entregarla esta noche.',
      },
      {
        id: 'q3',
        question: 'What does the speaker do when a task feels too big?',
        questionEs: '¿Qué hace el hablante cuando una tarea parece demasiado grande?',
        hintEs: 'Consulta la sexta oración.',
        sampleAnswer: 'They break it into tiny twenty-minute steps.',
        sampleAnswerEs: 'La divide en pasos cortos de veinte minutos.',
      },
      {
        id: 'q4',
        question: 'Why does the speaker avoid multitasking?',
        questionEs: '¿Por qué el hablante evita hacer varias cosas a la vez?',
        hintEs: 'Revisa la séptima oración.',
        sampleAnswer: 'Because multitasking slows them down.',
        sampleAnswerEs: 'Porque, si hace varias cosas a la vez, avanza más lento.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Today I have to ______ because ______.',
        instructionEs: 'Usa "have to" para hablar de una obligación o de algo que tienes que entregar.',
        example: 'Today I have to push my Git branch because the team review is tomorrow.',
        exampleEs: 'Hoy tengo que subir mi rama de Git porque la revisión del equipo es mañana.',
      },
      {
        id: 'p2',
        template: 'This week I need to ______ to improve my project.',
        instructionEs: 'Usa "need to" para algo importante o necesario en tu aprendizaje.',
        example: 'This week I need to refactor my CSS styles to improve my project.',
        exampleEs: 'Esta semana necesito refactorizar mis estilos de CSS para mejorar mi proyecto.',
      },
      {
        id: 'p3',
        template: 'When I finish my main tasks, I want to ______.',
        instructionEs: 'Usa "want to" para algo que deseas aprender o hacer por gusto.',
        example: 'When I finish my main tasks, I want to try building a small CLI tool in Node.js.',
        exampleEs: 'Cuando termine mis tareas principales, quiero intentar crear una herramienta pequeña de línea de comandos con Node.js.',
      },
    ],
    speaking: {
      title: 'My Priorities for Today',
      promptEs: "Tienes 55 segundos. Explica cómo organizas hoy tus tareas de programación y estudio, distinguiendo claramente lo que tienes que hacer, lo que necesitas hacer y lo que quieres hacer.",
      promptEn: "You have 55 seconds. Explain how you organize your coding and study tasks today, clearly contrasting what you have to do, need to do, and want to do.",
      durationSeconds: 55,
      guidingPoints: [
        'One tool or list you use to stay organized',
        'One deadline you have to finish (have to)',
        'One important fix or review (need to)',
        'One fun topic you want to explore (want to)',
      ],
      guidingPointsEs: [
        'Una herramienta o lista que usas para mantenerte organizado',
        'Algo que tienes que entregar (have to)',
        'Una corrección o revisión importante (need to)',
        'Un tema entretenido que quieres explorar (want to)',
      ],
    },
    grammar: {
      title: 'Want to / Need to / Have to',
      explanationEs: 'Estas tres estructuras se forman con "to" y el verbo en su forma base, y expresan ideas distintas: "want to" = deseo personal ("quiero"), "need to" = necesidad importante ("necesito"), y "have to" = obligación ("tengo que"). En tercera persona (he/she/it) cambian a "wants to", "needs to" y "has to".',
      examples: [
        {
          en: 'I have to finish my database homework tonight.',
          es: 'Tengo que terminar mi tarea de bases de datos esta noche.',
        },
        {
          en: 'I need to fix two broken links.',
          es: 'Necesito arreglar dos enlaces rotos.',
        },
        {
          en: 'She wants to learn TypeScript this semester.',
          es: 'Ella quiere aprender TypeScript este semestre.',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa con la forma correcta de "have to" en tercera persona: "My teammate ______ (have to) test the payment form before Friday."',
        promptEs: 'Completa con la forma correcta de "have to" (tener que) en tercera persona: "Mi compañero ___ probar el formulario de pago antes del viernes."',
        answer: 'has to',
        acceptedAnswers: ['has to'],
        feedbackEs: '¡Excelente! "My teammate" equivale a "he" o "she", así que usamos "has to".',
      },
    },
  },
]
