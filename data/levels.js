/**
 * Catálogo de niveles y pruebas de "Aventura de la Nutrición"
 * Estructura modular: 5 niveles × 3 pruebas = 15 pruebas.
 * Para ampliar el catálogo en el futuro, basta con añadir preguntas a cada prueba
 * o nuevos bloques dentro de cada nivel.
 *
 * Tipos de prueba soportados:
 *  - "quiz"       : Preguntas tipo test con tiempo
 *  - "wordsearch" : Sopa de letras basada en una pregunta
 *  - "truefalse"  : Preguntas Verdadero o Falso con tiempo
 *  - "match"      : Relaciona conceptos (conectar columna izquierda con derecha)
 */

window.GAME_LEVELS = [
  // =========================================================================
  // NIVEL 1 — FÁCIL: NUTRICIÓN Y DIETA SALUDABLE
  // =========================================================================
  {
    id: 1,
    title: "Nutrición y Dieta Saludable",
    subtitle: "Nivel 1 · Explorador",
    difficulty: "Fácil",
    difficultyStars: 1,
    color: "#2ec4b6",
    accent: "#159a8e",
    icon: "nutrition",
    description: "Descubre qué son los nutrientes, para qué sirven y cómo llevar una dieta equilibrada.",
    trials: [
      {
        id: "L1-T1",
        type: "quiz",
        title: "Test Rápido: Los Nutrientes",
        instruction: "Elige la respuesta correcta antes de que se acabe el tiempo.",
        timePerQuestion: 22,
        pointsPerCorrect: 100,
        questionsPerRound: 4,
        questions: [
          {
            question: "¿Qué proceso transforma los nutrientes, el agua y el oxígeno en energía para vivir?",
            options: ["La nutrición", "La fotosíntesis", "La hibernación", "La evaporación"],
            correct: 0,
            explanation: "La nutrición transforma los nutrientes en energía gracias a cuatro aparatos."
          },
          {
            question: "¿Qué grupo de nutrientes nos ayuda a formar células y tejidos?",
            options: ["El agua", "Las proteínas", "Las vitaminas", "Los hidratos de carbono"],
            correct: 1,
            explanation: "Las proteínas (carne, lácteos, legumbres) forman células y tejidos."
          },
          {
            question: "¿Qué nutrientes nos dan energía y además nos aíslan del frío?",
            options: ["Las grasas", "Las vitaminas", "El agua", "Los minerales"],
            correct: 0,
            explanation: "Las grasas saludables y animales aportan energía y aislamiento térmico."
          },
          {
            question: "En la etiqueta nutricional, ¿qué letra indica el producto más saludable?",
            options: ["La letra E", "La letra C", "La letra A", "La letra D"],
            correct: 2,
            explanation: "La puntuación nutricional va de la A (más saludable) a la E (consumo ocasional)."
          }
        ]
      },
      {
        id: "L1-T2",
        type: "match",
        title: "Conecta Nutrientes y Alimentos",
        instruction: "Pulsa un nutriente a la izquierda y conéctalo con su ejemplo o función a la derecha.",
        pointsPerPair: 80,
        pairsPerRound: 4,
        pairs: [
          { left: "Hidratos de carbono", right: "Cereales, pan y almidones" },
          { left: "Proteínas", right: "Carne, lácteos y legumbres" },
          { left: "Vitaminas y minerales", right: "Regulan y protegen el cuerpo" },
          { left: "Agua", right: "Componente esencial de células y sangre" }
        ]
      },
      {
        id: "L1-T3",
        type: "truefalse",
        title: "¿Verdadero o Falso?: Dieta Sana",
        instruction: "Decide rápido si cada afirmación es verdadera o falsa.",
        timePerQuestion: 18,
        pointsPerCorrect: 90,
        questionsPerRound: 4,
        questions: [
          {
            statement: "Debemos comer los alimentos de la zona roja de la rueda con más frecuencia que los de la zona verde.",
            answer: false,
            explanation: "Al revés: debemos consumir menos frecuentemente los alimentos de las partes roja y amarilla."
          },
          {
            statement: "Comprar alimentos producidos localmente hace que lleguen más frescos y con nutrientes de mejor calidad.",
            answer: true,
            explanation: "Al tardar menos en transportarse de la granja a la tienda, son más frescos."
          },
          {
            statement: "Las células usan los nutrientes para realizar sus funciones vitales.",
            answer: true,
            explanation: "Todos los nutrientes que absorbemos sirven para que las células funcionen."
          },
          {
            statement: "Las frutas y verduras son ejemplos principalmente de grasas animales.",
            answer: false,
            explanation: "Las frutas y verduras nos aportan sobre todo vitaminas y minerales."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // NIVEL 2 — NORMAL: EL APARATO DIGESTIVO
  // =========================================================================
  {
    id: 2,
    title: "El Aparato Digestivo",
    subtitle: "Nivel 2 · Aprendiz",
    difficulty: "Normal",
    difficultyStars: 2,
    color: "#ff9f1c",
    accent: "#d97706",
    icon: "digestive",
    description: "Sigue el viaje de los alimentos desde la boca hasta que los nutrientes pasan a la sangre.",
    trials: [
      {
        id: "L2-T1",
        type: "wordsearch",
        title: "Sopa de Letras Digestiva",
        question: "Busca en esta sopa de letras 4 órganos del aparato digestivo (horizontales, verticales o diagonales):",
        gridSize: 9,
        allowDiagonal: true,
        allowReverse: false,
        wordsPerRound: 4,
        pointsPerWord: 100,
        words: [
          { word: "BOCA", hint: "Donde se mastica el alimento y se mezcla con la saliva" },
          { word: "ESOFAGO", hint: "Tubo por el que baja el bolo alimenticio" },
          { word: "ESTOMAGO", hint: "Donde los jugos gástricos forman el quimo" },
          { word: "HIGADO", hint: "Órgano accesorio que produce la bilis" }
        ]
      },
      {
        id: "L2-T2",
        type: "quiz",
        title: "Test: El Viaje de la Digestión",
        instruction: "Responde antes de que el cronómetro llegue a cero.",
        timePerQuestion: 18,
        pointsPerCorrect: 120,
        questions: [
          {
            question: "¿Qué se forma en la boca al masticar el alimento y mezclarlo con saliva?",
            options: ["El quimo", "El bolo alimenticio", "La bilis", "El plasma"],
            correct: 1,
            explanation: "En la boca, alimento + saliva forman el bolo alimenticio."
          },
          {
            question: "¿Dónde pasan los nutrientes a los capilares sanguíneos y al torrente sanguíneo?",
            options: ["En el esófago", "En el estómago", "En el intestino delgado", "En la faringe"],
            correct: 2,
            explanation: "En el intestino delgado se extraen y absorben los nutrientes hacia la sangre."
          },
          {
            question: "¿Qué ocurre en el intestino grueso?",
            options: [
              "Se produce la saliva",
              "Se absorbe el agua y las bacterias intestinales terminan la digestión",
              "Se fabrica la bilis",
              "El alimento se mezcla con jugos gástricos"
            ],
            correct: 1,
            explanation: "En el intestino grueso se absorbe agua y se forman las heces."
          },
          {
            question: "¿Cuál de estos es un órgano accesorio (glándula aneja) y NO parte del tubo digestivo?",
            options: ["El estómago", "El esófago", "El páncreas", "La faringe"],
            correct: 2,
            explanation: "Las glándulas salivales, el hígado y el páncreas son órganos accesorios."
          }
        ]
      },
      {
        id: "L2-T3",
        type: "match",
        title: "Relaciona la Digestión",
        instruction: "Une cada elemento digestivo con su papel exacto.",
        pointsPerPair: 90,
        pairs: [
          { left: "Jugos gástricos", right: "Descomponen el bolo en el estómago" },
          { left: "Bilis", right: "Sustancia producida por el hígado" },
          { left: "Quimo", right: "Mezcla semidigerida que sale del estómago" },
          { left: "Heces", right: "Restos no absorbidos expulsados por el ano" }
        ]
      }
    ]
  },

  // =========================================================================
  // NIVEL 3 — MEDIO: EL APARATO RESPIRATORIO
  // =========================================================================
  {
    id: 3,
    title: "El Aparato Respiratorio",
    subtitle: "Nivel 3 · Investigador",
    difficulty: "Medio",
    difficultyStars: 3,
    color: "#3a86ff",
    accent: "#1d5fd6",
    icon: "respiratory",
    description: "Inhala profundo y domina cómo llega el oxígeno a tus células y sale el dióxido de carbono.",
    trials: [
      {
        id: "L3-T1",
        type: "truefalse",
        title: "¿Verdadero o Falso?: Respiración",
        instruction: "¡Cuidado! El tiempo es más corto en el nivel 3.",
        timePerQuestion: 15,
        pointsPerCorrect: 120,
        questions: [
          {
            statement: "Cuando el aire entra por la nariz, se filtra y se calienta a la temperatura corporal.",
            answer: true,
            explanation: "La nariz calienta el aire y evita que entren microorganismos y sustancias nocivas."
          },
          {
            statement: "Durante la inhalación, el diafragma se relaja y los pulmones se contraen.",
            answer: false,
            explanation: "En la inhalación, el diafragma se contrae y los pulmones se expanden."
          },
          {
            statement: "El intercambio de oxígeno y dióxido de carbono ocurre en los alvéolos.",
            answer: true,
            explanation: "A través de los alvéolos, el O₂ pasa a la sangre y el CO₂ sale hacia los pulmones."
          },
          {
            statement: "Al realizar una actividad física intensa, nuestro cuerpo necesita menos oxígeno.",
            answer: false,
            explanation: "Cuando hacemos ejercicio intenso, nuestras células necesitan más oxígeno."
          }
        ]
      },
      {
        id: "L3-T2",
        type: "wordsearch",
        title: "Sopa de Letras Respiratoria",
        question: "Busca en esta sopa de letras 5 partes del aparato respiratorio:",
        gridSize: 10,
        allowDiagonal: true,
        allowReverse: false,
        pointsPerWord: 110,
        words: [
          { word: "NARIZ", hint: "Filtra y calienta el aire al entrar" },
          { word: "TRAQUEA", hint: "Conducto que lleva el aire hacia los bronquios" },
          { word: "PULMON", hint: "Órgano esponjoso donde entra el aire" },
          { word: "ALVEOLO", hint: "Pequeño saco donde ocurre el intercambio de gases" },
          { word: "LARINGE", hint: "Parte de las vías respiratorias sobre la tráquea" }
        ]
      },
      {
        id: "L3-T3",
        type: "match",
        title: "Conecta la Respiración",
        instruction: "Empareja cada concepto respiratorio con su descripción.",
        pointsPerPair: 100,
        pairs: [
          { left: "Inhalación", right: "El diafragma se contrae y entra aire" },
          { left: "Exhalación", right: "Se expulsa aire con dióxido de carbono" },
          { left: "Diafragma", right: "Músculo bajo los pulmones que ayuda a respirar" },
          { left: "Alvéolos", right: "Pasan oxígeno a la sangre y recogen CO₂" },
          { left: "Vías respiratorias", right: "Conductos por los que viaja el aire" }
        ]
      }
    ]
  },

  // =========================================================================
  // NIVEL 4 — DIFÍCIL: EL APARATO CIRCULATORIO
  // =========================================================================
  {
    id: 4,
    title: "El Aparato Circulatorio",
    subtitle: "Nivel 4 · Especialista",
    difficulty: "Difícil",
    difficultyStars: 4,
    color: "#ef476f",
    accent: "#c92a54",
    icon: "circulatory",
    description: "Recorre los dos circuitos de la sangre, los latidos del corazón y sus tres tipos de células.",
    trials: [
      {
        id: "L4-T1",
        type: "quiz",
        title: "Test: Corazón y Circuitos",
        instruction: "Nivel difícil: ¡piensa rápido y no falles!",
        timePerQuestion: 15,
        pointsPerCorrect: 150,
        questions: [
          {
            question: "¿Qué ocurre en el corazón durante la DIÁSTOLE?",
            options: [
              "El corazón se contrae y la sangre sale",
              "El corazón se llena de sangre",
              "La sangre se convierte en plasma",
              "Los pulmones expulsan oxígeno"
            ],
            correct: 1,
            explanation: "En la diástole el corazón se llena de sangre; en la sístole se contrae y la impulsa."
          },
          {
            question: "En el circuito pulmonar, la sangre rica en CO₂ va desde el corazón hasta...",
            options: ["Los riñones", "El estómago", "Los pulmones", "Las glándulas sudoríparas"],
            correct: 2,
            explanation: "En los capilares de los alvéolos pulmonares deja CO₂ y recoge oxígeno."
          },
          {
            question: "¿Qué vasos sanguíneos llevan la sangre oxigenada desde el corazón al resto del cuerpo?",
            options: ["Las venas", "Las arterias", "Los uréteres", "Los bronquios"],
            correct: 1,
            explanation: "Las arterias transportan sangre oxigenada; las venas devuelven sangre desoxigenada."
          },
          {
            question: "¿Cuál es la parte líquida de la sangre formada por agua, sales, nutrientes y desechos?",
            options: ["Las plaquetas", "La bilis", "El plasma", "El quimo"],
            correct: 2,
            explanation: "El plasma es el líquido que transporta las células sanguíneas y otras sustancias."
          }
        ]
      },
      {
        id: "L4-T2",
        type: "match",
        title: "Células y Vasos Sanguíneos",
        instruction: "Conecta los 5 componentes de la sangre y la circulación con su función.",
        pointsPerPair: 110,
        pairs: [
          { left: "Glóbulos rojos", right: "Transportan oxígeno y dióxido de carbono" },
          { left: "Glóbulos blancos", right: "Nos protegen de las infecciones" },
          { left: "Plaquetas", right: "Forman coágulos para cerrar heridas" },
          { left: "Capilares", right: "Intercambian sustancias con las células" },
          { left: "Venas", right: "Llevan sangre desoxigenada al corazón" }
        ]
      },
      {
        id: "L4-T3",
        type: "truefalse",
        title: "Verdadero o Falso: Latido Rápido",
        instruction: "¡Solo 12 segundos por pregunta!",
        timePerQuestion: 12,
        pointsPerCorrect: 140,
        questions: [
          {
            statement: "El corazón tiene dos aurículas y dos ventrículos.",
            answer: true,
            explanation: "Aurícula derecha, ventrículo derecho, aurícula izquierda y ventrículo izquierdo."
          },
          {
            statement: "En la sístole, el corazón se relaja para llenarse de sangre.",
            answer: false,
            explanation: "En la sístole el corazón se contrae para que la sangre salga."
          },
          {
            statement: "El circuito sistémico lleva la sangre oxigenada a los órganos, tejidos y células.",
            answer: true,
            explanation: "Tras volver oxigenada al corazón, la sangre entra en el circuito sistémico."
          },
          {
            statement: "Las plaquetas son las encargadas de transportar el oxígeno por el cuerpo.",
            answer: false,
            explanation: "Eso lo hacen los glóbulos rojos; las plaquetas cierran heridas formando coágulos."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // NIVEL 5 — EXPERTO: APARATO EXCRETOR Y RETO FINAL
  // =========================================================================
  {
    id: 5,
    title: "Aparato Excretor y Reto Final",
    subtitle: "Nivel 5 · Maestro Científico",
    difficulty: "Experto",
    difficultyStars: 5,
    color: "#8338ec",
    accent: "#601ec2",
    icon: "excretory",
    description: "Supera la prueba final sobre el aparato urinario, las glándulas sudoríparas y toda la nutrición.",
    trials: [
      {
        id: "L5-T1",
        type: "wordsearch",
        title: "Sopa de Letras: Aparato Urinario y Excreción",
        question: "Busca en esta sopa de letras las partes del aparato urinario y la excreción (¡pueden estar en diagonal o al revés!):",
        gridSize: 11,
        allowDiagonal: true,
        allowReverse: true,
        pointsPerWord: 140,
        words: [
          { word: "RINONES", hint: "Dos órganos que filtran la sangre y forman la orina" },
          { word: "URETERES", hint: "Tubos musculares que conectan los riñones con la vejiga" },
          { word: "VEJIGA", hint: "Almacena la orina hasta que es expulsada" },
          { word: "URETRA", hint: "Tubo que lleva la orina al exterior del cuerpo" },
          { word: "SUDOR", hint: "Sustancia de desecho que regula la temperatura corporal" },
          { word: "POROS", hint: "Aberturas de la piel por donde sale el sudor" }
        ]
      },
      {
        id: "L5-T2",
        type: "quiz",
        title: "Gran Reto Final de la Nutrición",
        instruction: "Nivel Experto: 12 segundos por pregunta. ¡Demuestra que lo sabes todo!",
        timePerQuestion: 12,
        pointsPerCorrect: 180,
        questions: [
          {
            question: "¿Qué dos elementos forman el aparato excretor según el libro?",
            options: [
              "El estómago y el hígado",
              "El aparato urinario y las glándulas sudoríparas",
              "Los pulmones y las venas",
              "Los riñones y el páncreas"
            ],
            correct: 1,
            explanation: "El aparato excretor está formado por el aparato urinario y las glándulas sudoríparas."
          },
          {
            question: "¿Cuál es la función PRINCIPAL del sudor?",
            options: [
              "Digerir las grasas",
              "Regular nuestra temperatura corporal",
              "Bombear sangre a las manos",
              "Absorber oxígeno del aire"
            ],
            correct: 1,
            explanation: "Su función principal es regular la temperatura corporal, aunque también ayuda en la excreción."
          },
          {
            question: "¿Qué órgano avisa al sistema nervioso cuando está lleno de orina?",
            options: ["La uretra", "El uréter", "La vejiga", "El riñón"],
            correct: 2,
            explanation: "La vejiga almacena la orina y envía una señal al sistema nervioso cuando está llena."
          },
          {
            question: "¿Qué combinación de sustancias extraídas de la sangre forma el sudor?",
            options: [
              "Oxígeno y proteínas",
              "Desechos y agua",
              "Bilis y saliva",
              "Glóbulos rojos y plasma"
            ],
            correct: 1,
            explanation: "Las glándulas sudoríparas extraen desechos y agua de los capilares para formar el sudor."
          },
          {
            question: "¿En qué orden pasa el alimento por el tubo digestivo?",
            options: [
              "Boca → Estómago → Esófago → Intestino grueso → Intestino delgado",
              "Boca → Faringe → Esófago → Estómago → Intestino delgado → Intestino grueso",
              "Boca → Tráquea → Estómago → Hígado → Ano",
              "Faringe → Boca → Esófago → Intestino delgado → Estómago"
            ],
            correct: 1,
            explanation: "Ese es el recorrido completo del tubo digestivo."
          }
        ]
      },
      {
        id: "L5-T3",
        type: "match",
        title: "Conexión Maestra de Órganos",
        instruction: "Última prueba: une cada órgano con su aparato correspondiente.",
        pointsPerPair: 130,
        pairs: [
          { left: "Riñones y vejiga", right: "Aparato urinario / excretor" },
          { left: "Glándulas sudoríparas", right: "Producen sudor en la piel" },
          { left: "Alvéolos y tráquea", right: "Aparato respiratorio" },
          { left: "Aurículas y ventrículos", right: "Aparato circulatorio" },
          { left: "Esófago e intestino delgado", right: "Aparato digestivo" },
          { left: "Uréteres", right: "Conectan los riñones con la vejiga" }
        ]
      }
    ]
  }
];
