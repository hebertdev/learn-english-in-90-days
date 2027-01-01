import type { DayLesson } from '../types/curriculum'

export const week4Lessons: DayLesson[] = [
  {
    dayId: 22,
    date: '2027-01-22',
    month: 1,
    week: 4,
    level: 'A1+',
    category: 'everyday',
    title: 'My Neighborhood and Favorite Cafe',
    topicEs: 'Describir mi barrio y mi cafetería favorita',
    reading: {
      sentences: [
        {
          en: 'I live in a quiet neighborhood about ten minutes away from the city center.',
          es: 'Vivo en un barrio tranquilo a unos diez minutos del centro de la ciudad.',
        },
        {
          en: 'There is a small bakery right next to my apartment building.',
          es: 'Hay una panadería pequeña justo al lado del edificio donde vivo.',
        },
        {
          en: 'Across the street, a green park sits in front of the public library.',
          es: 'Al otro lado de la calle, un parque arbolado queda frente a la biblioteca pública.',
        },
        {
          en: 'My favorite place to study is a cozy cafe between a bookstore and a flower shop.',
          es: 'Mi lugar favorito para estudiar es una cafetería acogedora entre una librería y una floristería.',
        },
        {
          en: 'Inside the cafe, I always choose a wooden table near the window.',
          es: 'Dentro de la cafetería, siempre elijo una mesa de madera cerca de la ventana.',
        },
        {
          en: 'There are power outlets under every bench, so my laptop battery never dies.',
          es: 'Hay enchufes debajo de cada banca, así que la batería de mi laptop nunca se agota.',
        },
        {
          en: 'The barista plays soft jazz music and serves fresh espresso with warm toast.',
          es: 'El barista pone jazz suave y sirve espresso recién hecho con tostadas calientes.',
        },
        {
          en: 'Spending two focused hours in this corner makes studying English feel relaxing.',
          es: 'En ese rincón puedo concentrarme durante dos horas y estudiar inglés con calma.',
        },
      ],
      glossary: [
        {
          term: 'neighborhood',
          translation: 'barrio / vecindario',
          pronunciation: '/ˈneɪbərhʊd/ (néiborjud)',
          usage: 'Zona donde vives: las calles, las casas y los negocios que tienes cerca.',
        },
        {
          term: 'across the street',
          translation: 'al otro lado de la calle',
          pronunciation: '/əˈkrɒs ðə striːt/ (akrós de striit)',
          usage: 'Se usa para indicar que algo queda del otro lado de la calle.',
        },
        {
          term: 'cozy',
          translation: 'acogedor / cálido',
          pronunciation: '/ˈkoʊzi/ (kóuzi)',
          usage: 'Describe un lugar cómodo donde da gusto pasar tiempo.',
        },
        {
          term: 'bookstore',
          translation: 'librería (tienda de libros)',
          pronunciation: '/ˈbʊkstɔːr/ (búkstor)',
          usage: '¡Cuidado con el falso amigo! "Library" es biblioteca (préstamo) y "bookstore" es librería (venta).',
        },
        {
          term: 'power outlets',
          translation: 'enchufes / tomacorrientes',
          pronunciation: '/ˈpaʊər ˈaʊtlets/ (páuer áutlets)',
          usage: 'Sirven para conectar la laptop o el cargador, por ejemplo, en una cafetería o una biblioteca.',
        },
        {
          term: 'corner',
          translation: 'rincón / esquina',
          pronunciation: '/ˈkɔːrnər/ (kórner)',
          usage: 'Puede referirse tanto a la esquina de una calle como a un rincón interior.',
        },
      ],
    },
    shadowing: [
      {
        en: 'I live in a quiet neighborhood near the center.',
        es: 'Vivo en un barrio tranquilo cerca del centro.',
        pronunciationTip: 'En "neighborhood" la "gh" es muda (/ˈneɪbərhʊd/), y "quiet" tiene dos sílabas: /ˈkwaɪət/.',
      },
      {
        en: 'There is a small bakery right next to my building.',
        es: 'Hay una panadería pequeña justo al lado de mi edificio.',
        pronunciationTip: 'Pronuncia "next to" suavizando la primera "t" para que fluya: /ˈnekstuː/.',
      },
      {
        en: 'The park sits in front of the public library.',
        es: 'El parque queda frente a la biblioteca pública.',
        pronunciationTip: 'Enlaza "in front of" como un bloque rítmico: /ɪn ˈfrʌnt əv/.',
      },
      {
        en: 'My favorite cafe is between a bookstore and a flower shop.',
        es: 'Mi cafetería favorita está entre una librería y una floristería.',
        pronunciationTip: 'El acento de "between" cae en la segunda sílaba: be-TWEEN (/bɪˈtwiːn/).',
      },
      {
        en: 'There are power outlets under every bench.',
        es: 'Hay enchufes debajo de cada banca.',
        pronunciationTip: 'Marca claramente el diptongo "au" tanto en "power" como en "outlets".',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What is located right next to the speaker’s apartment building?',
        questionEs: '¿Qué hay justo al lado del edificio donde vive el hablante?',
        hintEs: 'Revisa la segunda oración del texto.',
        sampleAnswer: 'A small bakery is right next to their apartment building.',
        sampleAnswerEs: 'Hay una panadería pequeña justo al lado del edificio donde vive.',
      },
      {
        id: 'q2',
        question: 'Where is the speaker’s favorite cafe located?',
        questionEs: '¿Dónde queda la cafetería favorita del hablante?',
        hintEs: 'Busca la preposición "between" en la cuarta oración.',
        sampleAnswer: 'It is between a bookstore and a flower shop.',
        sampleAnswerEs: 'Está entre una librería y una floristería.',
      },
      {
        id: 'q3',
        question: 'Why does the speaker’s laptop battery never die at the cafe?',
        questionEs: '¿Por qué nunca se queda sin batería la laptop del hablante en la cafetería?',
        hintEs: 'Fíjate en qué hay debajo de cada banca en la sexta oración.',
        sampleAnswer: 'Because there are power outlets under every bench.',
        sampleAnswerEs: 'Porque hay enchufes debajo de cada banca.',
      },
      {
        id: 'q4',
        question: 'What does the barista play and serve in the cafe?',
        questionEs: '¿Qué pone y qué sirve el barista en la cafetería?',
        hintEs: 'Consulta la séptima oración.',
        sampleAnswer: 'The barista plays soft jazz music and serves fresh espresso with warm toast.',
        sampleAnswerEs: 'El barista pone jazz suave y sirve espresso recién hecho con tostadas calientes.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Near my house, there is a ______ right next to ______.',
        instructionEs: 'Describe dos lugares reales de tu barrio usando "next to".',
        example: 'Near my house, there is a small supermarket right next to the bus stop.',
        exampleEs: 'Cerca de mi casa, hay un pequeño supermercado justo al lado de la parada de autobús.',
      },
      {
        id: 'p2',
        template: 'My favorite place to code or study is ______ because ______.',
        instructionEs: 'Cuenta cuál es tu rincón favorito para estudiar y por qué te funciona.',
        example: 'My favorite place to code or study is the university library because it is quiet and has fast Wi-Fi.',
        exampleEs: 'Mi lugar favorito para programar o estudiar es la biblioteca universitaria porque es tranquila y tiene Wi-Fi rápido.',
      },
      {
        id: 'p3',
        template: 'On my desk, my laptop sits in front of ______, and my notebook is next to ______.',
        instructionEs: 'Describe la ubicación de los objetos en tu escritorio con preposiciones de lugar.',
        example: 'On my desk, my laptop sits in front of my second monitor, and my notebook is next to my mouse.',
        exampleEs: 'En mi escritorio, la laptop está delante de mi segundo monitor y el cuaderno está al lado del mouse.',
      },
    ],
    speaking: {
      title: 'A Tour of My Neighborhood',
      promptEs: 'Haz de guía durante 60 segundos: muestra tu barrio y tu lugar favorito para estudiar. Usa preposiciones de lugar como next to, between e in front of.',
      promptEn: 'Give a 60-second tour of your neighborhood and your favorite spot to study, using prepositions of place like next to, between, and in front of.',
      durationSeconds: 60,
      guidingPoints: [
        'Describe your neighborhood (quiet, busy, safe)',
        'Name places using next to, between, and in front of',
        'Describe your favorite cafe or study spot',
        'Mention why it is good for studying or coding',
      ],
      guidingPointsEs: [
        'Describe tu barrio (tranquilo, concurrido, seguro)',
        'Nombra lugares usando next to, between e in front of',
        'Describe tu cafetería o lugar favorito para estudiar',
        'Cuenta por qué te gusta estudiar o programar ahí',
      ],
    },
    grammar: {
      title: 'Preposiciones de lugar (next to, between, in front of)',
      explanationEs: 'Usamos preposiciones de lugar para ubicar edificios, personas y objetos con precisión: "next to" (al lado de), "between A and B" (entre A y B), "in front of" (frente a / delante de), "behind" (detrás de) y "under" (debajo de). Recuerda no omitir "to" en "next to" ni "of" en "in front of".',
      examples: [
        {
          en: 'The bakery is next to my apartment building.',
          es: 'La panadería está al lado del edificio donde vivo.',
        },
        {
          en: 'The cafe is between the bookstore and the flower shop.',
          es: 'La cafetería está entre la librería y la floristería.',
        },
        {
          en: 'There is a green park in front of the library.',
          es: 'Hay un parque arbolado frente a la biblioteca.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la opción correcta: "The tech hub is ______ the bank and the coffee shop."',
        promptEs: 'Elige la opción correcta: "El centro tecnológico está ___ el banco y la cafetería."',
        options: ['next to', 'between', 'in front', 'under'],
        answer: 'between',
        feedbackEs: '¡Perfecto! Usamos "between" para indicar que un lugar está entre otros dos: "between A and B".',
      },
    },
  },
  {
    dayId: 23,
    date: '2027-01-23',
    month: 1,
    week: 4,
    level: 'A1+',
    category: 'software',
    title: 'Debugging a Simple CSS Layout',
    topicEs: 'Corregir un problema de diseño en CSS',
    reading: {
      sentences: [
        {
          en: 'Usually, my web pages look clean on both desktop and mobile screens.',
          es: 'Por lo general, mis páginas web se ven ordenadas tanto en la computadora como en el celular.',
        },
        {
          en: 'However, today a stubborn CSS bug is breaking my project card grid.',
          es: 'Pero hoy un error de CSS que no logro resolver está desacomodando la cuadrícula de tarjetas del proyecto.',
        },
        {
          en: 'Normally, three cards sit in one row with equal space between them.',
          es: 'Normalmente, las tres tarjetas quedan en una sola fila, con la misma separación entre ellas.',
        },
        {
          en: 'Right now, the third card is jumping to the left and overlapping the footer.',
          es: 'Ahora mismo, la tercera tarjeta se mueve a la izquierda y tapa parte del pie de página.',
        },
        {
          en: 'I always open browser DevTools first when something looks wrong on the screen.',
          es: 'Cuando algo se ve mal en la pantalla, lo primero que hago es abrir las DevTools del navegador.',
        },
        {
          en: 'I inspect the container element and check every margin and padding rule.',
          es: 'Inspecciono el elemento contenedor y reviso cada regla de margen y relleno.',
        },
        {
          en: 'Aha! One image has a fixed width of six hundred pixels.',
          es: '¡Ajá! Una imagen tiene un ancho fijo de seiscientos píxeles.',
        },
        {
          en: 'I replace the fixed width with a max-width of one hundred percent, and the layout snaps back into place.',
          es: 'Cambio el ancho fijo por un max-width del cien por ciento y el diseño vuelve a quedar bien.',
        },
      ],
      glossary: [
        {
          term: 'stubborn',
          translation: 'terco / persistente',
          pronunciation: '/ˈstʌbərn/ (stáborn)',
          usage: 'Cuando se habla de un error de código, indica que cuesta resolverlo.',
        },
        {
          term: 'overlapping',
          translation: 'superponiéndose / encimándose',
          pronunciation: '/ˌoʊvərˈlæpɪŋ/ (óuver-lápin)',
          usage: 'Cuando un elemento visual tapa parte de otro en la interfaz.',
        },
        {
          term: 'footer',
          translation: 'pie de página',
          pronunciation: '/ˈfʊtər/ (fúter)',
          usage: 'Sección inferior de una web donde van enlaces, créditos o contacto.',
        },
        {
          term: 'inspect',
          translation: 'inspeccionar',
          pronunciation: '/ɪnˈspekt/ (inspékt)',
          usage: 'Acción principal en DevTools ("Inspect element") para analizar HTML y CSS.',
        },
        {
          term: 'fixed width',
          translation: 'ancho fijo',
          pronunciation: '/fɪkst wɪdθ/ (fikst uídth)',
          usage: 'Un tamaño rígido en píxeles que no se adapta a pantallas más pequeñas.',
        },
        {
          term: 'snaps back',
          translation: 'vuelve a su sitio enseguida',
          pronunciation: '/snæps bæk/ (snaps bak)',
          usage: 'Se usa cuando algo que estaba fuera de lugar vuelve a acomodarse de inmediato.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Usually, my web pages look clean on mobile screens.',
        es: 'Por lo general, mis páginas web se ven ordenadas en el celular.',
        pronunciationTip: '"Usually" suena /ˈjuːʒuəli/ (yú-shu-a-li), con una "sh" sonora en el medio.',
      },
      {
        en: 'Today a stubborn CSS bug is breaking my grid.',
        es: 'Hoy un error de CSS que no logro resolver está desacomodando mi cuadrícula.',
        pronunciationTip: 'Pronuncia "stubborn" empezando directo en /s/ y con la primera vocal corta como en "cup".',
      },
      {
        en: 'The third card is overlapping the footer.',
        es: 'La tercera tarjeta está tapando parte del pie de página.',
        pronunciationTip: 'Coloca la punta de la lengua entre los dientes para la "th" de "third" (/θɜːrd/).',
      },
      {
        en: 'I always open browser DevTools first.',
        es: 'Lo primero que hago siempre es abrir las DevTools del navegador.',
        pronunciationTip: 'En "browser" la "s" vibra como una "z" inglesa: /ˈbraʊzər/.',
      },
      {
        en: 'The layout snaps back into place.',
        es: 'El diseño vuelve a quedar bien.',
        pronunciationTip: 'Conecta "snaps back" con ritmo ágil y alarga la "a" como "ei" en "place" (/pleɪs/).',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'How do the three project cards normally appear on the page?',
        questionEs: '¿Cómo aparecen normalmente las tres tarjetas de proyecto en la página?',
        hintEs: 'Busca la palabra "Normally" en la tercera oración.',
        sampleAnswer: 'Normally, three cards sit in one row with equal space between them.',
        sampleAnswerEs: 'Normalmente, las tres tarjetas quedan en una sola fila, con el mismo espacio entre ellas.',
      },
      {
        id: 'q2',
        question: 'What is happening to the third card right now?',
        questionEs: '¿Qué le está pasando a la tercera tarjeta ahora mismo?',
        hintEs: 'Mira las dos acciones en Present Continuous en la cuarta oración.',
        sampleAnswer: 'It is jumping to the left and overlapping the footer.',
        sampleAnswerEs: 'Se mueve a la izquierda y tapa parte del pie de página.',
      },
      {
        id: 'q3',
        question: 'What tool does the speaker always open first to debug the page?',
        questionEs: '¿Qué herramienta abre primero el hablante cada vez que depura la página?',
        hintEs: 'Revisa la quinta oración.',
        sampleAnswer: 'They always open browser DevTools first.',
        sampleAnswerEs: 'Lo primero que hace siempre es abrir las DevTools del navegador.',
      },
      {
        id: 'q4',
        question: 'What was causing the layout problem, and how did the speaker fix it?',
        questionEs: '¿Qué estaba causando el problema de diseño y cómo lo arregló el hablante?',
        hintEs: 'Lee las últimas dos oraciones del texto.',
        sampleAnswer: 'An image had a fixed width of 600 pixels, so the speaker replaced that with a max-width of 100 percent.',
        sampleAnswerEs: 'Una imagen tenía un ancho fijo de 600 píxeles, así que el hablante lo cambió por un max-width del 100 por ciento.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Usually, my ______ works well, but right now it is ______.',
        instructionEs: 'Contrasta el comportamiento normal (Present Simple) con un problema actual (Present Continuous).',
        example: 'Usually, my navigation bar works well, but right now it is hiding behind the banner.',
        exampleEs: 'Por lo general, mi barra de navegación funciona bien, pero ahora mismo se esconde detrás del banner.',
      },
      {
        id: 'p2',
        template: 'Whenever a CSS bug appears, I always ______ first.',
        instructionEs: 'Describe tu primer paso habitual al depurar un error visual.',
        example: 'Whenever a CSS bug appears, I always add a red border to inspect the container first.',
        exampleEs: 'Cada vez que aparece un error de CSS, lo primero que hago es agregar un borde rojo para inspeccionar el contenedor.',
      },
      {
        id: 'p3',
        template: 'Today I am fixing ______ on my ______ page.',
        instructionEs: 'Cuenta un ajuste específico que estás haciendo o practicando en tu código.',
        example: 'Today I am fixing the button spacing on my login page.',
        exampleEs: 'Hoy estoy arreglando el espaciado de los botones en mi página de inicio de sesión.',
      },
    ],
    speaking: {
      title: 'Explaining a Bug to a Teammate',
      promptEs: 'En 60 segundos, explícale a un compañero un error de interfaz o de código. Cuenta qué pasa normalmente (presente simple), qué está pasando ahora (presente continuo) y cómo buscas la causa.',
      promptEn: 'Explain a UI or code bug to a teammate in 60 seconds: contrast what normally happens (Present Simple) with what is happening right now (Present Continuous), and describe how you inspect it.',
      durationSeconds: 60,
      guidingPoints: [
        'What usually happens when the page works',
        'What is breaking or happening right now',
        'What tool you open to inspect the issue',
        'How you test or fix the problem',
      ],
      guidingPointsEs: [
        'Qué sucede normalmente cuando la página funciona',
        'Qué falla o qué está pasando ahora mismo',
        'Qué herramienta abres para investigar el problema',
        'Cómo haces pruebas o resuelves el problema',
      ],
    },
    grammar: {
      title: 'Present Simple vs Present Continuous',
      explanationEs: 'Usamos Present Simple para hábitos, hechos generales y comportamientos normales de un programa (con palabras como usually, always, normally: "The button opens a modal"). Usamos Present Continuous (am/is/are + -ing) para lo que está pasando justo ahora o un problema temporal de hoy (con right now, today, at the moment: "Today the button is freezing").',
      examples: [
        {
          en: 'Normally, three cards sit in one row.',
          es: 'Normalmente, las tres tarjetas quedan en una sola fila.',
        },
        {
          en: 'Right now, the third card is overlapping the footer.',
          es: 'Ahora mismo, la tercera tarjeta está tapando parte del pie de página.',
        },
        {
          en: 'I always check DevTools, and today I am testing a grid fix.',
          es: 'Siempre reviso las DevTools y hoy estoy probando un ajuste en la cuadrícula.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la combinación correcta: "Normally the API ______ fast, but right now it ______ slowly."',
        promptEs: 'Elige la combinación correcta: "Normalmente la API ___ rápido, pero ahora mismo ___ lento."',
        options: [
          'is responding / responds',
          'responds / is responding',
          'respond / responding',
          'responds / responds',
        ],
        answer: 'responds / is responding',
        feedbackEs: '¡Excelente! "Normally" indica un hábito, así que usamos el presente simple ("responds"). "Right now" indica lo que pasa en este momento, así que usamos el presente continuo ("is responding").',
      },
    },
  },
  {
    dayId: 24,
    date: '2027-01-24',
    month: 1,
    week: 4,
    level: 'A1+',
    category: 'everyday',
    title: 'Music and Podcasts While Studying',
    topicEs: 'Música y podcasts para concentrarse',
    reading: {
      sentences: [
        {
          en: 'Many students ask me, “What do you listen to while you code?”',
          es: 'Muchos estudiantes me preguntan: "¿Qué escuchas mientras programas?".',
        },
        {
          en: 'When I read documentation or solve math problems, I choose instrumental lo-fi beats.',
          es: 'Cuando leo documentación o resuelvo problemas de matemáticas, pongo música instrumental lo-fi.',
        },
        {
          en: 'Why do I avoid songs with lyrics during deep study?',
          es: '¿Por qué evito las canciones con letra cuando necesito concentrarme para estudiar?',
        },
        {
          en: 'Because lyrics distract me when I try to read in English.',
          es: 'Porque la letra me distrae cuando intento leer en inglés.',
        },
        {
          en: 'However, podcasts are wonderful during walks, chores, or bus rides.',
          es: 'En cambio, me encanta escuchar podcasts cuando salgo a caminar, hago quehaceres o viajo en autobús.',
        },
        {
          en: 'Where do I find good shows for learners? I follow two simple tech podcasts online.',
          es: '¿Dónde encuentro buenos programas para quienes están aprendiendo inglés? Sigo dos podcasts de tecnología fáciles de entender en internet.',
        },
        {
          en: 'When do I listen to them? Usually in the morning while I make breakfast.',
          es: '¿Cuándo los escucho? Por lo general en la mañana mientras preparo el desayuno.',
        },
        {
          en: 'How does daily audio help me? It trains my ears to recognize natural English rhythm.',
          es: '¿Cómo me ayuda escuchar audio a diario? Me acostumbra al ritmo natural del inglés.',
        },
      ],
      glossary: [
        {
          term: 'lyrics',
          translation: 'letra (de una canción)',
          pronunciation: '/ˈlɪrɪks/ (líriks)',
          usage: 'Siempre va en plural cuando hablamos de la letra de una canción.',
        },
        {
          term: 'deep study',
          translation: 'estudio que exige concentración',
          pronunciation: '/diːp ˈstʌdi/ (diip stádi)',
          usage: 'Momentos en que necesitas concentración total sin interrupciones.',
        },
        {
          term: 'distract',
          translation: 'distraer',
          pronunciation: '/dɪˈstrækt/ (distrákt)',
          usage: 'Desviar tu atención de lo que estás haciendo.',
        },
        {
          term: 'chores',
          translation: 'tareas del hogar / quehaceres',
          pronunciation: '/tʃɔːrz/ (chórz)',
          usage: 'Actividades domésticas como lavar platos, barrer o doblar ropa.',
        },
        {
          term: 'trains my ears',
          translation: 'me ayuda a acostumbrar el oído',
          pronunciation: '/treɪnz maɪ ɪərz/ (tréinz mai íerz)',
          usage: 'Se usa para decir que escuchar inglés te ayuda a reconocer sus sonidos y su ritmo.',
        },
      ],
    },
    shadowing: [
      {
        en: 'What do you listen to while you code?',
        es: '¿Qué escuchas mientras programas?',
        pronunciationTip: 'En "listen" la "t" es completamente muda (/ˈlɪsən/), y recuerda mantener la preposición "to" al final.',
      },
      {
        en: 'Why do I avoid songs with lyrics?',
        es: '¿Por qué evito las canciones con letra?',
        pronunciationTip: 'Pon el acento en la segunda sílaba de "avoid" (/əˈvɔɪd/) y mantén corta la "i" de "lyrics".',
      },
      {
        en: 'Podcasts are wonderful during walks or bus rides.',
        es: 'Me encanta escuchar podcasts cuando salgo a caminar o viajo en autobús.',
        pronunciationTip: 'En "walks" la "l" es muda (/wɔːks/), sonando parecido a "woks".',
      },
      {
        en: 'Where do I find good shows for learners?',
        es: '¿Dónde encuentro buenos programas para quienes están aprendiendo inglés?',
        pronunciationTip: 'Al ser pregunta con Wh-, deja que la entonación baje suavemente al final en "learners".',
      },
      {
        en: 'It trains my ears to recognize natural English rhythm.',
        es: 'Me acostumbra al ritmo natural del inglés.',
        pronunciationTip: 'Pronuncia "rhythm" en dos sílabas (/ˈrɪðəm/) con "th" sonora en el centro.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What kind of music does the speaker choose while reading documentation?',
        questionEs: '¿Qué tipo de música elige el hablante mientras lee documentación?',
        hintEs: 'Mira el género musical en la segunda oración.',
        sampleAnswer: 'They choose instrumental lo-fi beats.',
        sampleAnswerEs: 'Pone música instrumental lo-fi.',
      },
      {
        id: 'q2',
        question: 'Why does the speaker avoid songs with lyrics during deep study?',
        questionEs: '¿Por qué el hablante evita las canciones con letra cuando necesita concentrarse para estudiar?',
        hintEs: 'Revisa la explicación en la cuarta oración.',
        sampleAnswer: 'Because lyrics distract them when they try to read in English.',
        sampleAnswerEs: 'Porque la letra lo distrae cuando intenta leer en inglés.',
      },
      {
        id: 'q3',
        question: 'When does the speaker usually listen to tech podcasts?',
        questionEs: '¿Cuándo suele escuchar podcasts de tecnología el hablante?',
        hintEs: 'Consulta la séptima oración.',
        sampleAnswer: 'Usually in the morning while making breakfast, and during walks, chores, or bus rides.',
        sampleAnswerEs: 'Casi siempre por la mañana, mientras prepara el desayuno, y también cuando sale a caminar, hace quehaceres o viaja en autobús.',
      },
      {
        id: 'q4',
        question: 'How does listening to English audio every day help the speaker?',
        questionEs: '¿Cómo ayuda al hablante escuchar audio en inglés todos los días?',
        hintEs: 'Fíjate en la última oración del texto.',
        sampleAnswer: 'It trains their ears to recognize natural English rhythm.',
        sampleAnswerEs: 'Le ayuda a acostumbrarse al ritmo natural del inglés.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'When I code, I usually listen to ______ because ______.',
        instructionEs: 'Cuenta qué escuchas mientras programas o si prefieres trabajar en silencio. Explica por qué.',
        example: 'When I code, I usually listen to video game soundtracks because they have no lyrics.',
        exampleEs: 'Cuando programo, suelo escuchar bandas sonoras de videojuegos porque no tienen letra.',
      },
      {
        id: 'p2',
        template: 'I listen to English podcasts when I ______.',
        instructionEs: 'Escribe en qué momento del día aprovechas para escuchar inglés.',
        example: 'I listen to English podcasts when I walk to the gym or wash the dishes.',
        exampleEs: 'Escucho podcasts en inglés cuando camino al gimnasio o lavo los platos.',
      },
      {
        id: 'p3',
        template: 'What ______ do you recommend for ______?',
        instructionEs: 'Crea una pregunta real con "What" para pedir recomendaciones de estudio o música.',
        example: 'What English tech podcasts do you recommend for beginners?',
        exampleEs: '¿Qué podcasts de tecnología en inglés recomiendas para principiantes?',
      },
    ],
    speaking: {
      title: 'My Study Audio Habits',
      promptEs: 'Tienes 60 segundos para hablar de lo que escuchas cuando estudias o programas, ya sea música o podcasts. Responde: ¿qué escuchas, dónde, cuándo y por qué? ¿Cómo influye en tu concentración?',
      promptEn: "Talk for 60 seconds about your music and podcast habits while studying or coding. Answer these questions: What do you listen to, where, when, and why? How does it affect your focus?",
      durationSeconds: 60,
      guidingPoints: [
        'What you listen to while coding or reading',
        'Why you choose that style (or silence)',
        'Where and when you listen to English audio',
        'How audio helps your focus or English ears',
      ],
      guidingPointsEs: [
        'Qué escuchas mientras programas o lees',
        'Por qué eliges ese estilo (o el silencio)',
        'Dónde y cuándo escuchas audio en inglés',
        'Cómo te ayuda lo que escuchas a concentrarte o a acostumbrarte al sonido del inglés',
      ],
    },
    grammar: {
      title: 'Preguntas con Wh- (What, Where, When, Why, How)',
      explanationEs: 'Para hacer preguntas abiertas con un verbo de acción en presente simple, normalmente usamos: palabra interrogativa + do/does + sujeto + verbo en forma base. Si la palabra interrogativa es el sujeto, no añadimos do/does: "Who listens to podcasts?". Usa "What" (qué), "Where" (dónde), "When" (cuándo), "Why" (por qué) y "How" (cómo). Recuerda usar "does" con he/she/it y dejar el verbo principal en forma base ("How does it help?").',
      examples: [
        {
          en: 'What do you listen to while you study?',
          es: '¿Qué escuchas mientras estudias?',
        },
        {
          en: 'Where does she find English tech podcasts?',
          es: '¿Dónde encuentra ella podcasts de tecnología en inglés?',
        },
        {
          en: 'How does daily audio help your pronunciation?',
          es: '¿Cómo te ayuda a pronunciar mejor escuchar audio todos los días?',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa la pregunta con la palabra Wh- correcta (What / Where / When / Why): "______ do you avoid music with lyrics? — Because it distracts me."',
        promptEs: 'Completa la pregunta con la palabra Wh- correcta: "¿___ evitas la música con letra? — Porque me distrae."',
        answer: 'Why',
        acceptedAnswers: ['Why', 'why'],
        feedbackEs: '¡Exacto! Cuando la respuesta empieza con "Because...", en este diálogo la pregunta pide la causa, así que empieza con "Why".',
      },
    },
  },
  {
    dayId: 25,
    date: '2027-01-25',
    month: 1,
    week: 4,
    level: 'A1+',
    category: 'everyday',
    title: 'A Busy Monday Schedule',
    topicEs: 'El horario de un lunes con muchas actividades',
    reading: {
      sentences: [
        {
          en: 'Monday is always the busiest day of my university week.',
          es: 'El lunes siempre es el día en que más cosas tengo que hacer en la universidad.',
        },
        {
          en: 'My alarm rings at six thirty, and I leave home at seven fifteen.',
          es: 'Mi alarma suena a las seis y media, y salgo de casa a las siete y cuarto.',
        },
        {
          en: 'From eight o’clock to ten o’clock, I attend my Data Structures lecture.',
          es: 'De ocho a diez voy a mi clase de Estructuras de Datos.',
        },
        {
          en: 'Then I have a short break before my math workshop at half past ten.',
          es: 'Luego tengo una pausa antes de mi taller de matemáticas, que empieza a las diez y media.',
        },
        {
          en: 'At noon, I eat a quick lunch with friends in the campus cafeteria.',
          es: 'Al mediodía, almuerzo rápido con amigos en la cafetería del campus.',
        },
        {
          en: 'From two to four thirty in the afternoon, I work on lab exercises.',
          es: 'De dos a cuatro y media de la tarde, trabajo en ejercicios de laboratorio.',
        },
        {
          en: 'In the evening, I practice English from seven to seven forty-five.',
          es: 'Por la noche, practico inglés de siete a siete y cuarenta y cinco.',
        },
        {
          en: 'By ten thirty, I put my phone away so I can go to bed on time.',
          es: 'A más tardar a las diez y media, guardo el celular para acostarme a tiempo.',
        },
      ],
      glossary: [
        {
          term: 'busiest',
          translation: 'con más actividades / con más trabajo',
          pronunciation: '/ˈbɪziɪst/ (bízi-ist)',
          usage: 'Es el superlativo de "busy". Se usa, por ejemplo, para el día en que más cosas tienes que hacer.',
        },
        {
          term: 'attend',
          translation: 'asistir a (una clase o evento)',
          pronunciation: '/əˈtend/ (aténd)',
          usage: '¡Falso amigo! No significa "atender" en el sentido de ayudar, sino asistir a clase o reunión.',
        },
        {
          term: 'lecture',
          translation: 'clase magistral / conferencia',
          pronunciation: '/ˈlektʃər/ (lékcher)',
          usage: 'Clase universitaria donde el profesor explica teoría a un grupo.',
        },
        {
          term: 'noon',
          translation: 'mediodía (12:00 PM)',
          pronunciation: '/nuːn/ (nuun)',
          usage: 'Para indicar que algo ocurre al mediodía, usa "at noon".',
        },
        {
          term: 'put my phone away',
          translation: 'guardar el celular / dejarlo a un lado',
          pronunciation: '/pʊt maɪ foʊn əˈweɪ/ (put mai fóun auéi)',
          usage: 'Dejar el celular lejos de la vista para dormir o concentrarse mejor.',
        },
        {
          term: 'on time',
          translation: 'a tiempo / puntual',
          pronunciation: '/ɒn taɪm/ (on táim)',
          usage: 'Cumplir exactamente con el horario previsto.',
        },
      ],
    },
    shadowing: [
      {
        en: 'My alarm rings at six thirty.',
        es: 'Mi alarma suena a las seis y media.',
        pronunciationTip: 'En "thirty" (/ˈθɜːrti/) saca suavemente la lengua en la "th" para no decir "dirty".',
      },
      {
        en: 'From eight o’clock to ten o’clock, I attend my lecture.',
        es: 'De las ocho a las diez, asisto a mi clase.',
        pronunciationTip: 'Enlaza "eight o’clock" con fluidez (/eɪt əˈklɒk/) y acentúa la segunda sílaba en "attend".',
      },
      {
        en: 'My math workshop starts at half past ten.',
        es: 'Mi taller de matemáticas empieza a las diez y media.',
        pronunciationTip: 'En "half" la "l" es completamente muda (/hæf/).',
      },
      {
        en: 'From two to four thirty, I work on lab exercises.',
        es: 'De dos a cuatro y media, trabajo en ejercicios de laboratorio.',
        pronunciationTip: 'Nota el sonido ligero y rápido de "to" (/tə/) entre los dos horarios: "from two tə four thirty".',
      },
      {
        en: 'I put my phone away so I can go to bed on time.',
        es: 'Guardo el celular para acostarme a tiempo.',
        pronunciationTip: 'Une "phone away" (/foʊn əˈweɪ/) y "bed on" (/bed ɒn/) sin cortar el aire.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What time does the speaker leave home on Monday?',
        questionEs: '¿A qué hora sale de casa el hablante el lunes?',
        hintEs: 'Revisa la segunda oración del texto.',
        sampleAnswer: 'The speaker leaves home at seven fifteen.',
        sampleAnswerEs: 'El hablante sale de casa a las siete y cuarto.',
      },
      {
        id: 'q2',
        question: 'Which class does the speaker attend from eight to ten o’clock?',
        questionEs: '¿A qué clase va el hablante de ocho a diez?',
        hintEs: 'Mira el nombre de la materia en la tercera oración.',
        sampleAnswer: 'They attend their Data Structures lecture.',
        sampleAnswerEs: 'Va a su clase de Estructuras de Datos.',
      },
      {
        id: 'q3',
        question: 'What does the speaker do from two to four thirty in the afternoon?',
        questionEs: '¿Qué hace el hablante de dos a cuatro y media de la tarde?',
        hintEs: 'Consulta la sexta oración.',
        sampleAnswer: 'They work on lab exercises.',
        sampleAnswerEs: 'Trabaja en ejercicios de laboratorio.',
      },
      {
        id: 'q4',
        question: 'How long is the speaker’s evening English practice block?',
        questionEs: '¿Cuánto tiempo practica inglés el hablante por la noche?',
        hintEs: 'Mira a qué hora empieza y a qué hora termina en la séptima oración.',
        sampleAnswer: 'It is forty-five minutes long, from seven to seven forty-five.',
        sampleAnswerEs: 'Dura cuarenta y cinco minutos, de siete a siete y cuarenta y cinco.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'My busiest day of the week is ______ because I have ______.',
        instructionEs: 'Identifica tu día más intenso y explica la razón.',
        example: 'My busiest day of the week is Wednesday because I have three classes and a coding lab.',
        exampleEs: 'El miércoles es el día más ocupado de mi semana porque tengo tres clases y una práctica de programación.',
      },
      {
        id: 'p2',
        template: 'From ______ to ______, I usually ______.',
        instructionEs: 'Describe uno de tus bloques fijos de estudio o clase usando "from... to...".',
        example: 'From nine o’clock to eleven thirty, I usually attend my Software Engineering class.',
        exampleEs: 'De nueve a once y media, suelo ir a mi clase de Ingeniería de Software.',
      },
      {
        id: 'p3',
        template: 'At ______, I practice English for ______ minutes.',
        instructionEs: 'Di a qué hora te conviene practicar con DevEnglish 90 y durante cuántos minutos.',
        example: 'At eight o’clock in the evening, I practice English for forty-five minutes.',
        exampleEs: 'A las ocho de la noche, practico inglés durante cuarenta y cinco minutos.',
      },
    ],
    speaking: {
      title: 'Walk Through My Monday',
      promptEs: "Explica en 60 segundos el horario de tu día más ocupado entre semana usando horas concretas con \"at\" y franjas horarias con \"from... to...\".",
      promptEn: 'Walk through your busiest weekday schedule in 60 seconds using specific times with "at" and time blocks with "from... to...".',
      durationSeconds: 60,
      guidingPoints: [
        'What time you wake up or start your day',
        'Morning class or work block (from... to...)',
        'Lunch and afternoon activity',
        'Evening English or study block and bedtime',
      ],
      guidingPointsEs: [
        'A qué hora te despiertas o empiezas tu día',
        'Bloque de clases o trabajo de la mañana (de... a...)',
        'Almuerzo y actividad de la tarde',
        'Tiempo que dedicas a practicar inglés o a estudiar por la noche y hora de acostarte',
      ],
    },
    grammar: {
      title: 'Decir la hora y rangos (from... to...)',
      explanationEs: 'Para decir una hora puntual usamos siempre la preposición "at" ("at six thirty", "at noon", "at seven fifteen"). Para expresar un bloque o rango de tiempo usamos "from [hora inicio] to [hora fin]" ("from eight to ten", "from two to four thirty"). También puedes decir la hora en formato digital ("seven forty-five") o clásico ("half past ten").',
      examples: [
        {
          en: 'My alarm rings at six thirty.',
          es: 'Mi alarma suena a las seis y media.',
        },
        {
          en: 'From eight o’clock to ten o’clock, I attend my lecture.',
          es: 'De ocho a diez, voy a mi clase.',
        },
        {
          en: 'I practice English from seven to seven forty-five.',
          es: 'Practico inglés de siete a siete y cuarenta y cinco.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Completa el rango horario correctamente: "Our study group meets ______ 3:00 PM ______ 5:00 PM."',
        promptEs: 'Completa el rango horario correctamente: "Nuestro grupo de estudio se reúne ___ las 3:00 PM ___ las 5:00 PM."',
        options: ['at / to', 'from / to', 'from / at', 'in / to'],
        answer: 'from / to',
        feedbackEs: "Para indicar el inicio y el fin de este intervalo, usa “from” antes de la primera hora y “to” antes de la segunda.",
      },
    },
  },
  {
    dayId: 26,
    date: '2027-01-26',
    month: 1,
    week: 4,
    level: 'A1+',
    category: 'software',
    title: 'Joining an Online Tech Meetup',
    topicEs: 'Participar en un encuentro de tecnología en inglés',
    reading: {
      sentences: [
        {
          en: 'Tonight I am joining my first online tech meetup in English.',
          es: 'Esta noche voy a participar en mi primer encuentro virtual de tecnología en inglés.',
        },
        {
          en: 'The event brings together junior developers from five different countries.',
          es: 'El evento reúne a desarrolladores junior de cinco países diferentes.',
        },
        {
          en: 'Before the talk starts, attendees introduce themselves in the chat box.',
          es: 'Antes de que empiece la charla, los asistentes se presentan en el chat.',
        },
        {
          en: 'I write, “Hi everyone! I am studying software engineering, and I would like to learn more about web accessibility.”',
          es: 'Escribo: "¡Hola a todos! Estudio ingeniería de software y me gustaría aprender más sobre accesibilidad web".',
        },
        {
          en: 'The speaker gives a clear demo about keyboard navigation and clean HTML tags.',
          es: 'La ponente explica con una demostración cómo navegar con el teclado y usar etiquetas HTML bien estructuradas.',
        },
        {
          en: 'During the Q&A session, I feel a bit nervous, yet I turn on my microphone.',
          es: 'Durante la sesión de preguntas y respuestas, me pongo un poco nervioso, pero activo el micrófono.',
        },
        {
          en: 'I politely ask, “I would like to ask if you recommend a beginner guide for testing screen readers.”',
          es: 'Pregunto con respeto: "Me gustaría saber si recomienda alguna guía para principiantes sobre cómo probar lectores de pantalla".',
        },
        {
          en: 'She smiles and shares a helpful link, and I feel proud of speaking live in English.',
          es: 'Ella sonríe, comparte un enlace útil y yo me siento orgulloso de haber hablado en inglés en vivo.',
        },
      ],
      glossary: [
        {
          term: 'meetup',
          translation: 'encuentro / reunión de un grupo',
          pronunciation: '/ˈmiːtʌp/ (míit-ap)',
          usage: 'Reunión informal en la que los desarrolladores comparten ideas y conocen a otras personas del sector.',
        },
        {
          term: 'attendees',
          translation: 'asistentes / participantes',
          pronunciation: '/əˌtenˈdiːz/ (atendíiz)',
          usage: 'Personas que asisten a una charla, conferencia o webinar.',
        },
        {
          term: 'accessibility',
          translation: 'accesibilidad',
          pronunciation: '/əkˌsesəˈbɪləti/ (aksésa-bílati)',
          usage: 'Diseñar sitios web y aplicaciones que todas las personas puedan usar, incluidas las personas con discapacidad.',
        },
        {
          term: 'politely',
          translation: 'amablemente / con educación',
          pronunciation: '/pəˈlaɪtli/ (poláitli)',
          usage: 'Adverbio clave al hacer preguntas en comunidades internacionales.',
        },
        {
          term: 'screen readers',
          translation: 'lectores de pantalla',
          pronunciation: '/skriːn ˈriːdərz/ (skriin ríiderz)',
          usage: 'Programas que leen en voz alta lo que aparece en pantalla. Los usan, por ejemplo, personas con discapacidad visual.',
        },
        {
          term: 'proud of',
          translation: 'orgulloso de',
          pronunciation: '/praʊd əv/ (práud ov)',
          usage: 'La expresión "proud of" va seguida de un sustantivo o de un verbo en "-ing" ("proud of speaking").',
        },
      ],
    },
    shadowing: [
      {
        en: 'Tonight I am joining my first online tech meetup.',
        es: 'Esta noche voy a participar en mi primer encuentro virtual de tecnología.',
        pronunciationTip: 'En "joining" el diptongo es "oi" (/ˈdʒɔɪnɪŋ/) y la "j" suena fuerte como en "Java".',
      },
      {
        en: 'I would like to learn more about web accessibility.',
        es: 'Me gustaría aprender más sobre accesibilidad web.',
        pronunciationTip: 'La "l" de "would" es muda (/wʊd/), y puedes contraer "I would" a "I’d" (/aɪd laɪk tə/).',
      },
      {
        en: 'Attendees introduce themselves in the chat box.',
        es: 'Los asistentes se presentan en el chat.',
        pronunciationTip: 'En "introduce" el acento cae al final (/ˌɪntrəˈduːs/).',
      },
      {
        en: 'Would you like to join our next tech meetup?',
        es: '¿Te gustaría participar en nuestro próximo encuentro de tecnología?',
        pronunciationTip: 'Al hablar rápido, "Would you" se fusiona suavemente en /ˈwʊdʒuː/ ("wud-yu").',
      },
      {
        en: 'I feel proud of speaking live in English.',
        es: 'Me siento orgulloso de haber hablado en inglés en vivo.',
        pronunciationTip: 'En "live" como adverbio ("en vivo") la "i" se pronuncia "ai" (/laɪv/), distinto del verbo "live" (/lɪv/).',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Who attends this online tech meetup?',
        questionEs: '¿Quiénes participan en este encuentro virtual de tecnología?',
        hintEs: 'Mira la segunda oración del texto.',
        sampleAnswer: 'Junior developers from five different countries attend the event.',
        sampleAnswerEs: 'Participan desarrolladores junior de cinco países distintos.',
      },
      {
        id: 'q2',
        question: 'What topic would the student like to learn more about?',
        questionEs: '¿Sobre qué tema le gustaría aprender más al estudiante?',
        hintEs: 'Revisa el mensaje de presentación en la cuarta oración.',
        sampleAnswer: 'They would like to learn more about web accessibility.',
        sampleAnswerEs: 'Le gustaría aprender más sobre accesibilidad web.',
      },
      {
        id: 'q3',
        question: 'What does the speaker demonstrate during the talk?',
        questionEs: '¿Qué muestra la ponente durante la charla?',
        hintEs: 'Fíjate en la quinta oración.',
        sampleAnswer: 'The speaker gives a demo about keyboard navigation and clean HTML tags.',
        sampleAnswerEs: 'La ponente muestra cómo navegar con el teclado y usar etiquetas HTML bien estructuradas.',
      },
      {
        id: 'q4',
        question: 'How does the student feel at the end of the meetup?',
        questionEs: '¿Cómo se siente el estudiante al final del encuentro?',
        hintEs: 'Lee la última oración del texto.',
        sampleAnswer: 'They feel proud of speaking live in English.',
        sampleAnswerEs: 'Se siente orgulloso de haber hablado en inglés en vivo.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Hi everyone! I am studying software engineering, and I would like to learn more about ______.',
        instructionEs: 'Preséntate como lo harías en el chat de un encuentro internacional de tecnología.',
        example: 'Hi everyone! I am studying software engineering, and I would like to learn more about backend APIs.',
        exampleEs: '¡Hola a todos! Estudio ingeniería de software y me gustaría aprender más sobre APIs de backend.',
      },
      {
        id: 'p2',
        template: 'In the future, I would like to build ______ with a remote team.',
        instructionEs: 'Usa "would like to" para contar qué te gustaría hacer en tu vida profesional.',
        example: 'In the future, I would like to build educational apps with a remote team.',
        exampleEs: 'En el futuro, me gustaría construir aplicaciones educativas con un equipo remoto.',
      },
      {
        id: 'p3',
        template: 'Would you like to ______ after class?',
        instructionEs: 'Invita a un compañero de clase usando "would like to".',
        example: 'Would you like to practice our English presentation after class?',
        exampleEs: '¿Te gustaría practicar nuestra presentación en inglés después de clase?',
      },
    ],
    speaking: {
      title: 'Introducing Myself at a Tech Meetup',
      promptEs: "Preséntate en 60 segundos en un encuentro internacional de tecnología en línea: cuenta quién eres, qué dos cosas te gustaría aprender o crear y hazle una pregunta cortés al ponente.",
      promptEn: 'Introduce yourself at an international online tech meetup for 60 seconds: share who you are, two things you would like to learn or build, and one polite question for the speaker.',
      durationSeconds: 60,
      guidingPoints: [
        'Friendly greeting and your background',
        'One tech topic you would like to learn',
        'One project you would like to build',
        'One polite question for the speaker or group',
      ],
      guidingPointsEs: [
        'Un saludo amistoso y algo sobre ti o tus estudios',
        'Un tema de tecnología que te gustaría aprender',
        'Un proyecto que te gustaría crear',
        'Una pregunta educada para el ponente o el grupo',
      ],
    },
    grammar: {
      title: 'Would like to para decir qué te gustaría hacer',
      explanationEs: 'Usa "would like to" + verbo en forma base para decir lo que te gustaría hacer de forma más cortés que con "want to". Puedes decir "I’d like to" en lugar de "I would like to". La estructura no cambia con "he", "she" o "it" ("She would like to join"). Si haces una pregunta o una invitación, pon "would" al inicio: "Would you like to join our study group?".',
      examples: [
        {
          en: 'I would like to learn more about web accessibility.',
          es: 'Me gustaría aprender más sobre accesibilidad web.',
        },
        {
          en: 'I’d like to ask a quick question about React.',
          es: 'Me gustaría hacer una pregunta rápida sobre React.',
        },
        {
          en: 'Would you like to join our online meetup?',
          es: '¿Te gustaría unirte a nuestro encuentro en línea?',
        },
      ],
      exercise: {
        type: 'fill',
        prompt: 'Completa la frase educada: "Hello! I ______ (would like) join the TypeScript workshop."',
        promptEs: 'Completa la frase para pedirlo con cortesía: "¡Hola! ___ unirme al taller de TypeScript."',
        answer: 'would like to',
        acceptedAnswers: ['would like to', "'d like to"],
        feedbackEs: "Para expresar lo que te gustaría hacer, usa “would like to” seguido del verbo en su forma base: “would like to join”.",
      },
    },
  },
  {
    dayId: 27,
    date: '2027-01-27',
    month: 1,
    week: 4,
    level: 'A1+',
    category: 'everyday',
    title: 'Managing Sleep and Energy',
    topicEs: 'Hábitos de sueño, agua y descanso',
    reading: {
      sentences: [
        {
          en: 'Last semester, I often stayed up late debugging code until two in the morning.',
          es: 'El semestre pasado, muchas veces me quedaba despierto hasta las dos de la mañana depurando código.',
        },
        {
          en: 'How many hours did I sleep each night back then? Barely five hours a night.',
          es: '¿Cuántas horas dormía por noche en esa época? Apenas cinco.',
        },
        {
          en: 'Naturally, I felt tired in class and drank too much coffee to stay awake.',
          es: 'Claro, en clase me sentía cansado y tomaba demasiado café para no dormirme.',
        },
        {
          en: 'Now I pay close attention to how much water I drink and how many breaks I take.',
          es: 'Ahora me fijo mucho en cuánta agua tomo y cuántas pausas hago.',
        },
        {
          en: 'I keep a large bottle on my desk and drink two liters of water every day.',
          es: 'Tengo una botella grande en el escritorio y tomo dos litros de agua al día.',
        },
        {
          en: 'How much coffee do I drink now? Just one small cup in the morning.',
          es: '¿Cuánto café tomo ahora? Solo una taza pequeña por la mañana.',
        },
        {
          en: 'At night, I dim my monitor light and read ten pages of a paper book.',
          es: 'Por la noche, bajo el brillo de mi monitor y leo diez páginas de un libro en papel.',
        },
        {
          en: 'Getting seven or eight hours of rest makes my memory sharper for coding and English.',
          es: 'Dormir siete u ocho horas me ayuda a tener mejor memoria para programar y estudiar inglés.',
        },
      ],
      glossary: [
        {
          term: 'stayed up late',
          translation: 'trasnoché / me quedé despierto hasta tarde',
          pronunciation: '/steɪd ʌp leɪt/ (stéid ap léit)',
          usage: 'Pasado de "stay up late", muy común en épocas de exámenes o entregas.',
        },
        {
          term: 'barely',
          translation: 'apenas',
          pronunciation: '/ˈbeərli/ (bérli)',
          usage: 'Indica una cantidad muy pequeña o casi insuficiente.',
        },
        {
          term: 'stay awake',
          translation: 'mantenerse despierto',
          pronunciation: '/steɪ əˈweɪk/ (stéi auéik)',
          usage: 'Expresión cotidiana opuesta a "fall asleep" (quedarse dormido).',
        },
        {
          term: 'dim',
          translation: 'atenuar / bajar el brillo',
          pronunciation: '/dɪm/ (dim)',
          usage: 'Reducir la intensidad de una luz o pantalla antes de dormir.',
        },
        {
          term: 'sharper',
          translation: 'más ágil / más despejada (la mente)',
          pronunciation: '/ˈʃɑːrpər/ (shárper)',
          usage: 'Comparativo de "sharp"; describe una mente clara, rápida y atenta.',
        },
      ],
    },
    shadowing: [
      {
        en: 'How many hours of sleep do you get each night?',
        es: '¿Cuántas horas duermes cada noche?',
        pronunciationTip: 'La "h" de "hours" es muda (/aʊərz/), así que suena igual que "ours".',
      },
      {
        en: 'I drank too much coffee to stay awake.',
        es: 'Tomaba demasiado café para no dormirme.',
        pronunciationTip: 'En "awake" el acento va en la segunda sílaba: a-WAKE (/əˈweɪk/).',
      },
      {
        en: 'I pay attention to how much water I drink.',
        es: 'Me fijo en cuánta agua tomo.',
        pronunciationTip: 'En inglés americano, la "t" de "water" suena suave como una "r" rápida española ([ˈwɑɾɚ] en muchas variedades de Estados Unidos).',
      },
      {
        en: 'How much coffee do I drink now?',
        es: '¿Cuánto café tomo ahora?',
        pronunciationTip: 'Acentúa la primera sílaba en "COF-fee" (/ˈkɒfi/) y deja bajar suavemente la entonación al final por ser pregunta con "How much".',
      },
      {
        en: 'Getting eight hours of rest makes my memory sharper.',
        es: 'Dormir ocho horas me ayuda a recordar mejor.',
        pronunciationTip: 'En "eight" la "gh" es muda (/eɪt/) y enlaza directamente con "hours": /eɪt ˈaʊərz/.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'Why did the speaker stay up until two in the morning last semester?',
        questionEs: '¿Por qué se quedaba despierto el hablante hasta las dos de la mañana el semestre pasado?',
        hintEs: 'Revisa la primera oración del texto.',
        sampleAnswer: 'Because they stayed up late debugging code.',
        sampleAnswerEs: 'Porque se quedaba hasta tarde depurando código.',
      },
      {
        id: 'q2',
        question: 'How many hours did the speaker sleep each night back then?',
        questionEs: '¿Cuántas horas dormía por noche en esa época?',
        hintEs: 'Fíjate en la respuesta dentro de la segunda oración.',
        sampleAnswer: 'They got barely five hours of sleep a night.',
        sampleAnswerEs: 'Dormía apenas cinco horas por noche.',
      },
      {
        id: 'q3',
        question: 'How much water and coffee does the speaker consume now?',
        questionEs: '¿Cuánta agua y cuánto café toma ahora el hablante?',
        hintEs: 'Consulta la quinta y sexta oración.',
        sampleAnswer: 'They drink two liters of water every day and just one small cup of coffee in the morning.',
        sampleAnswerEs: 'Bebe dos litros de agua cada día y solo una taza pequeña de café por la mañana.',
      },
      {
        id: 'q4',
        question: 'What two things does the speaker do at night before sleeping?',
        questionEs: '¿Qué dos cosas hace el hablante por la noche antes de dormir?',
        hintEs: 'Mira la séptima oración.',
        sampleAnswer: 'They dim their monitor light and read ten pages of a paper book.',
        sampleAnswerEs: 'Baja el brillo de su monitor y lee diez páginas de un libro en papel.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'On a normal weekday, I sleep ______ hours and drink ______ of water.',
        instructionEs: 'Comparte tus datos reales de sueño e hidratación.',
        example: 'On a normal weekday, I sleep seven hours and drink two bottles of water.',
        exampleEs: 'En un día normal entre semana, duermo siete horas y bebo dos botellas de agua.',
      },
      {
        id: 'p2',
        template: 'When I do not get enough sleep, it is hard to ______.',
        instructionEs: 'Explica cómo te afecta dormir poco en tus estudios o programación.',
        example: 'When I do not get enough sleep, it is hard to spot simple syntax errors.',
        exampleEs: 'Cuando no duermo lo suficiente, es difícil detectar errores simples de sintaxis.',
      },
      {
        id: 'p3',
        template: 'To protect my energy, I try not to drink too much ______ at night.',
        instructionEs: 'Usa "too much" con un sustantivo incontable (coffee, soda, sugar, caffeine).',
        example: 'To protect my energy, I try not to drink too much coffee at night.',
        exampleEs: 'Para no quedarme sin energía, trato de no tomar demasiado café por la noche.',
      },
    ],
    speaking: {
      title: 'My Sleep and Energy Habits',
      promptEs: 'En 60 segundos, cuenta qué haces para rendir mejor al estudiar: cuánto duermes, cuánta agua y cafeína tomas y cuántas pausas haces. Usa "how many" y "how much".',
      promptEn: 'Talk for 60 seconds about how you manage your sleep, water, caffeine, and breaks to stay sharp for studying, using both "how many" and "how much".',
      durationSeconds: 60,
      guidingPoints: [
        'How many hours you usually sleep',
        'How much water or coffee you drink daily',
        'How many short breaks you take while coding',
        'One habit that keeps your mind sharper',
      ],
      guidingPointsEs: [
        'Cuántas horas sueles dormir',
        'Cuánta agua o café bebes a diario',
        'Cuántas pausas haces mientras programas',
        'Un hábito que te ayuda a pensar con más claridad',
      ],
    },
    grammar: {
      title: 'How much / How many',
      explanationEs: 'Usamos "How many" con sustantivos contables en plural (cosas que puedes contar una por una: hours, breaks, cups, pages). Usamos "How much" con sustantivos incontables (líquidos, sustancias o conceptos generales sin plural: water, coffee, sleep, energy, time). Ejemplo: "How many cups of coffee?" vs "How much coffee?".',
      examples: [
        {
          en: 'How many hours of sleep do you get?',
          es: '¿Cuántas horas duermes?',
        },
        {
          en: 'How much water do you drink every day?',
          es: '¿Cuánta agua bebes cada día?',
        },
        {
          en: 'How many breaks do you take during a study session?',
          es: '¿Cuántas pausas haces cuando estudias?',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la opción correcta: "______ time do you spend reviewing English vocabulary each day?"',
        promptEs: 'Elige la opción correcta: "¿___ tiempo pasas repasando vocabulario en inglés cada día?"',
        options: ['How many', 'How much', 'How often', 'How long many'],
        answer: 'How much',
        feedbackEs: '¡Exacto! "Time" (tiempo) es un sustantivo incontable en inglés, así que usamos "How much".',
      },
    },
  },
  {
    dayId: 28,
    date: '2027-01-28',
    month: 1,
    week: 4,
    level: 'A1+',
    category: 'software',
    title: 'Writing Clean Notes in English',
    topicEs: 'Tomar notas técnicas claras en inglés',
    reading: {
      sentences: [
        {
          en: 'Writing short technical notes in English is one of my favorite study habits.',
          es: 'Escribir notas técnicas cortas en inglés es uno de mis hábitos de estudio favoritos.',
        },
        {
          en: 'Every day, I open a simple Markdown folder on my laptop after class.',
          es: 'Todos los días después de clase, abro en mi laptop una carpeta con archivos Markdown.',
        },
        {
          en: 'I write clear headings, bullet points, and one small code snippet for each topic.',
          es: 'Para cada tema, escribo títulos claros, hago una lista con viñetas e incluyo un fragmento breve de código.',
        },
        {
          en: 'Twice a week, I review my old notes and fix any confusing sentences.',
          es: 'Dos veces por semana, reviso mis apuntes anteriores y aclaro las frases que no se entienden bien.',
        },
        {
          en: 'I also save useful error messages so I remember how to fix those problems later.',
          es: 'También guardo mensajes de error útiles para recordar cómo solucionar esos problemas más adelante.',
        },
        {
          en: 'Once a week, I share a clear summary with my study group on Discord.',
          es: 'Una vez a la semana, comparto un resumen claro con mi grupo de estudio en Discord.',
        },
        {
          en: 'Good notes save me hours before exams and make my README files much clearer.',
          es: 'Unos buenos apuntes me ahorran horas antes de los exámenes y hacen que mis archivos README sean mucho más claros.',
        },
        {
          en: 'After one full month of daily practice, thinking in English feels much more natural.',
          es: 'Después de un mes entero de práctica diaria, pensar en inglés me resulta mucho más natural.',
        },
      ],
      glossary: [
        {
          term: 'headings',
          translation: 'títulos / encabezados de sección',
          pronunciation: '/ˈhedɪŋz/ (jédinz)',
          usage: 'Títulos jerárquicos (#, ##) que estructuran un documento Markdown.',
        },
        {
          term: 'bullet points',
          translation: 'viñetas / puntos de lista',
          pronunciation: '/ˈbʊlɪt pɔɪnts/ (búlit póints)',
          usage: 'Puntos de una lista que te permiten encontrar información rápidamente.',
        },
        {
          term: 'code snippet',
          translation: 'fragmento de código',
          pronunciation: '/koʊd ˈsnɪpɪt/ (kóud snípit)',
          usage: 'Pequeño bloque reutilizable de código de ejemplo.',
        },
        {
          term: 'confusing',
          translation: 'confuso',
          pronunciation: '/kənˈfjuːzɪŋ/ (konfiúzin)',
          usage: 'Describe una explicación o frase difícil de entender.',
        },
        {
          term: 'summary',
          translation: 'resumen',
          pronunciation: '/ˈsʌməri/ (sámari)',
          usage: 'Versión corta con las ideas principales de una clase o lectura.',
        },
        {
          term: 'full month',
          translation: 'mes completo',
          pronunciation: '/fʊl mʌnθ/ (ful manth)',
          usage: 'Un mes entero, como el que completas al terminar la semana 4.',
        },
      ],
    },
    shadowing: [
      {
        en: 'Every day, I open a simple Markdown folder.',
        es: 'Todos los días abro una carpeta con archivos Markdown.',
        pronunciationTip: 'Pronuncia "every" en dos sílabas naturales (/ˈevri/), no tres.',
      },
      {
        en: 'I write clear headings and one small code snippet.',
        es: 'Escribo títulos claros y un pequeño fragmento de código.',
        pronunciationTip: 'En "snippet" no agregues una "e" antes de la "s": empieza directo con /snɪpɪt/.',
      },
      {
        en: 'Twice a week, I review my old notes.',
        es: 'Dos veces por semana, reviso mis apuntes anteriores.',
        pronunciationTip: 'Enlaza "twice a week" suavemente (/twaɪs ə wiːk/) y acentúa "review" al final (/rɪˈvjuː/).',
      },
      {
        en: 'Once a week, I share a clear summary on Discord.',
        es: 'Una vez a la semana, comparto un resumen claro en Discord.',
        pronunciationTip: 'En "once" la pronunciación inicial lleva sonido de "w": /wʌns/ ("uáns").',
      },
      {
        en: 'Thinking in English feels much more natural.',
        es: 'Pensar en inglés me resulta mucho más natural.',
        pronunciationTip: 'Mantén la "th" suave en "thinking" (/ˈθɪŋkɪŋ/) y pronuncia "natural" como /ˈnætʃrəl/.',
      },
    ],
    comprehension: [
      {
        id: 'q1',
        question: 'What does the speaker include inside each Markdown note?',
        questionEs: '¿Qué incluye el hablante en cada nota de Markdown?',
        hintEs: 'Busca los tres elementos mencionados en la tercera oración.',
        sampleAnswer: 'They include clear headings, bullet points, and one small code snippet.',
        sampleAnswerEs: 'Incluye títulos claros, viñetas y un fragmento breve de código.',
      },
      {
        id: 'q2',
        question: 'How often does the speaker review old notes and fix confusing sentences?',
        questionEs: '¿Con qué frecuencia revisa el hablante sus apuntes anteriores y corrige las frases que no se entienden?',
        hintEs: 'Fíjate en la expresión de frecuencia al inicio de la cuarta oración.',
        sampleAnswer: 'They review their old notes twice a week.',
        sampleAnswerEs: 'Revisa sus apuntes anteriores dos veces por semana.',
      },
      {
        id: 'q3',
        question: 'Why does the speaker save useful error messages?',
        questionEs: '¿Por qué guarda el hablante mensajes de error útiles?',
        hintEs: 'Revisa la quinta oración del texto.',
        sampleAnswer: 'So they remember how to solve those errors later.',
        sampleAnswerEs: 'Para recordar cómo resolver esos errores más adelante.',
      },
      {
        id: 'q4',
        question: 'What happens once a week on Discord?',
        questionEs: '¿Qué sucede una vez a la semana en Discord?',
        hintEs: 'Mira la sexta oración.',
        sampleAnswer: 'The speaker shares a clear summary with their study group on Discord.',
        sampleAnswerEs: 'El hablante comparte un resumen claro con su grupo de estudio en Discord.',
      },
    ],
    personalization: [
      {
        id: 'p1',
        template: 'Every day, I practice ______ for ______ minutes.',
        instructionEs: 'Usa "every day" para describir tu hábito diario más constante.',
        example: 'Every day, I practice speaking English aloud for fifteen minutes.',
        exampleEs: 'Todos los días, practico mi inglés en voz alta durante quince minutos.',
      },
      {
        id: 'p2',
        template: 'Twice a week, I review ______ in my notes.',
        instructionEs: 'Usa "twice a week" para un repaso técnico o de vocabulario.',
        example: 'Twice a week, I review JavaScript array methods and flashcards in my notes.',
        exampleEs: 'Dos veces por semana, reviso en mis apuntes los métodos de los arreglos en JavaScript y las tarjetas que uso para repasar.',
      },
      {
        id: 'p3',
        template: 'Once a week, I like to ______ to track my progress.',
        instructionEs: 'Usa "once a week" para describir cómo evalúas tu avance semanal.',
        example: 'Once a week, I like to push a small demo project to GitHub to track my progress.',
        exampleEs: 'Una vez a la semana, me gusta subir a GitHub una demo pequeña para ver cuánto he avanzado.',
      },
    ],
    speaking: {
      title: 'My Monthly Reflection and Note-Taking Routine',
      promptEs: "¡Celebra el final de la semana 4! Habla durante 60 segundos sobre cómo tomas apuntes y con qué frecuencia practicas programación e inglés usando expresiones de frecuencia como every day, once a week y twice a week.",
      promptEn: 'Celebrate finishing Week 4! Speak for 60 seconds about how you take study notes and how often you practice coding and English using frequency expressions like every day, once a week, and twice a week.',
      durationSeconds: 60,
      guidingPoints: [
        'Where you write your study or coding notes',
        'Something you do every day',
        'Something you do twice a week',
        'Something you do once a week and how you feel after Month 1',
      ],
      guidingPointsEs: [
        'Dónde escribes tus notas de estudio o programación',
        'Algo que haces todos los días',
        'Algo que haces dos veces por semana',
        'Algo que haces una vez a la semana y cómo te sientes al terminar el mes 1',
      ],
    },
    grammar: {
      title: 'Expresiones de frecuencia (every day, twice a week)',
      explanationEs: 'Las expresiones de frecuencia como "every day" (todos los días), "once a week" (una vez a la semana), "twice a week" (dos veces a la semana) y "three times a month" (tres veces al mes) suelen ir al final o al principio de la oración. En cambio, con adverbios como "always" y "often", lo más común es que vayan antes del verbo principal. Para preguntar con qué frecuencia ocurre algo, usa "How often...?".',
      examples: [
        {
          en: 'I open my Markdown folder every day.',
          es: 'Abro mi carpeta de Markdown todos los días.',
        },
        {
          en: 'Twice a week, I review my old notes.',
          es: 'Dos veces por semana, reviso mis apuntes anteriores.',
        },
        {
          en: 'How often do you share summaries? — Once a week.',
          es: '¿Con qué frecuencia compartes resúmenes? — Una vez a la semana.',
        },
      ],
      exercise: {
        type: 'choice',
        prompt: 'Elige la oración con el orden natural correcto en inglés:',
        promptEs: 'Elige la oración con el orden de palabras más natural en inglés ("Reviso mis notas dos veces por semana"):',
        options: [
          'I twice a week review my notes.',
          'I review twice a week my notes.',
          'I review my notes twice a week.',
          'I review my notes two time a week.',
        ],
        answer: 'I review my notes twice a week.',
        feedbackEs: '¡Excelente! Las expresiones como "twice a week" van al final (o al principio) de la oración, y para dos veces usamos "twice", no "two time".',
      },
    },
  },
]
