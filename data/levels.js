/**
 * Catálogo ampliado de niveles y pruebas de "Aventura de la Nutrición"
 * 5 niveles × 3 pruebas = 15 pruebas.
 * Total actual: 141 ítems (42 Test + 30 Verdadero/Falso + 42 Parejas + 27 Palabras de Sopa).
 * Todas las pruebas seleccionan ítems al azar en cada partida.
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
          },
          {
            question: "¿Qué tres cosas necesitan los seres humanos para mantenerse con vida según el tema?",
            options: ["Nutrientes, agua y oxígeno", "Azúcar, sal y aceite", "Solo agua y luz solar", "Dióxido de carbono y proteínas"],
            correct: 0,
            explanation: "Necesitamos nutrientes, agua y oxígeno para vivir."
          },
          {
            question: "¿Qué aparato se encarga de obtener los nutrientes de los alimentos que comemos?",
            options: ["Aparato respiratorio", "Aparato digestivo", "Aparato excretor", "Aparato circulatorio"],
            correct: 1,
            explanation: "El aparato digestivo extrae los nutrientes de los alimentos."
          },
          {
            question: "¿Qué grupo de nutrientes regula y protege nuestro cuerpo?",
            options: ["Vitaminas y minerales", "Hidratos de carbono", "Grasas animales", "Almidones"],
            correct: 0,
            explanation: "Las vitaminas y minerales (frutas y verduras) regulan y protegen el organismo."
          },
          {
            question: "¿Cuál de estos alimentos es rico principalmente en hidratos de carbono?",
            options: ["Cereales, pan y pasta", "Aceite de oliva", "Filete de carne", "Agua mineral"],
            correct: 0,
            explanation: "Los cereales y almidones (féculas) son la principal fuente de hidratos de carbono."
          },
          {
            question: "¿Por qué es mejor comprar alimentos producidos localmente?",
            options: [
              "Porque tardan menos en transportarse y son más frescos",
              "Porque no tienen ningún nutriente",
              "Porque siempre llevan la letra E",
              "Porque se congelan durante meses"
            ],
            correct: 0,
            explanation: "Al viajar menos desde la granja a la tienda, llegan más frescos y con nutrientes de mayor calidad."
          },
          {
            question: "¿Qué información nos muestra la etiqueta alimentaria de un producto?",
            options: [
              "Su origen, sus ingredientes y a menudo su puntuación nutricional",
              "El nombre del cocinero y la receta",
              "Solo el precio y el peso",
              "La temperatura de la tienda"
            ],
            correct: 0,
            explanation: "La etiqueta indica de dónde viene el producto, sus ingredientes y su puntuación nutricional (A–E)."
          }
        ]
      },
      {
        id: "L1-T2",
        type: "match",
        title: "Conecta Nutrientes y Alimentos",
        instruction: "Pulsa un concepto a la izquierda y conéctalo con su pareja a la derecha.",
        pointsPerPair: 80,
        pairsPerRound: 4,
        pairs: [
          { left: "Hidratos de carbono", right: "Cereales, pan y almidones" },
          { left: "Proteínas", right: "Carne, lácteos y legumbres" },
          { left: "Vitaminas y minerales", right: "Regulan y protegen el cuerpo" },
          { left: "Agua", right: "Componente esencial de células y sangre" },
          { left: "Grasas", right: "Dan energía y aíslan del frío" },
          { left: "Rueda de los alimentos", right: "Indica cuánto comer de cada grupo" },
          { left: "Letra A en la etiqueta", right: "Alimento más saludable" },
          { left: "Alimentos locales", right: "Más frescos y con mejor calidad nutricional" }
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
          },
          {
            statement: "El agua es un componente esencial tanto de las células como de la sangre.",
            answer: true,
            explanation: "Sin agua no podrían funcionar nuestras células ni circular la sangre."
          },
          {
            statement: "Los productos con la letra E en su etiqueta nutricional deben comerse solo de vez en cuando.",
            answer: true,
            explanation: "La puntuación va de la A (más saludable) a la E (consumo ocasional)."
          },
          {
            statement: "Todos los tipos de nutrientes cumplen exactamente la misma función en el cuerpo.",
            answer: false,
            explanation: "Cada grupo de nutrientes tiene una función diferente; por eso necesitamos una dieta equilibrada."
          },
          {
            statement: "El aparato excretor se encarga de transportar los nutrientes por todo el cuerpo.",
            answer: false,
            explanation: "Eso lo hace el aparato circulatorio; el aparato excretor elimina los desechos."
          },
          {
            statement: "Un nutriente es una sustancia que nuestro cuerpo absorbe de los alimentos que comemos.",
            answer: true,
            explanation: "Esa es exactamente la definición de nutriente."
          },
          {
            statement: "Las legumbres y los productos lácteos son buenas fuentes de proteínas.",
            answer: true,
            explanation: "Carne, productos lácteos y legumbres nos aportan proteínas."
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
        question: "Busca en esta sopa de letras 4 palabras clave del aparato digestivo (horizontales, verticales o diagonales):",
        gridSize: 9,
        allowDiagonal: true,
        allowReverse: false,
        wordsPerRound: 4,
        pointsPerWord: 100,
        words: [
          { word: "BOCA", hint: "Donde se mastica el alimento y se mezcla con la saliva" },
          { word: "ESOFAGO", hint: "Tubo por el que baja el bolo alimenticio" },
          { word: "ESTOMAGO", hint: "Donde los jugos gástricos forman el quimo" },
          { word: "HIGADO", hint: "Órgano accesorio que produce la bilis" },
          { word: "FARINGE", hint: "Parte del tubo digestivo entre la boca y el esófago" },
          { word: "PANCREAS", hint: "Órgano accesorio que produce jugo pancreático" },
          { word: "SALIVA", hint: "Líquido de la boca que ayuda a formar el bolo" },
          { word: "QUIMO", hint: "Mezcla en la que se convierte el bolo en el estómago" },
          { word: "BILIS", hint: "Sustancia del hígado que ayuda a digerir en el intestino delgado" }
        ]
      },
      {
        id: "L2-T2",
        type: "quiz",
        title: "Test: El Viaje de la Digestión",
        instruction: "Responde antes de que el cronómetro llegue a cero.",
        timePerQuestion: 18,
        pointsPerCorrect: 120,
        questionsPerRound: 4,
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
          },
          {
            question: "¿Qué dos sustancias continúan descomponiendo el quimo en el intestino delgado?",
            options: [
              "El jugo pancreático y la bilis",
              "La saliva y el sudor",
              "El plasma y las plaquetas",
              "El aire y la orina"
            ],
            correct: 0,
            explanation: "En el intestino delgado actúan el jugo pancreático y la bilis del hígado."
          },
          {
            question: "¿Por qué tubo desciende el bolo alimenticio hasta llegar al estómago?",
            options: ["Por la tráquea", "Por el esófago", "Por la uretra", "Por los uréteres"],
            correct: 1,
            explanation: "El bolo alimenticio baja por el esófago hasta el estómago."
          },
          {
            question: "¿En qué se transforma el bolo alimenticio al mezclarse con los jugos gástricos?",
            options: ["En quimo", "En heces", "En bilis", "En saliva"],
            correct: 0,
            explanation: "Los jugos gástricos del estómago descomponen el alimento y forman el quimo."
          },
          {
            question: "¿Qué forman los restos de alimentos que no se absorben y por dónde salen?",
            options: [
              "Forman las heces y salen por el ano",
              "Forman la orina y salen por la boca",
              "Forman el quimo y salen por el hígado",
              "Forman el bolo y salen por la nariz"
            ],
            correct: 0,
            explanation: "Los restos no absorbidos forman las heces, expulsadas a través del ano."
          },
          {
            question: "¿Qué órgano produce la bilis?",
            options: ["El hígado", "El estómago", "La faringe", "El intestino grueso"],
            correct: 0,
            explanation: "El hígado es un órgano accesorio que produce la bilis."
          },
          {
            question: "¿Cuál de estos hábitos ayuda a mantener sano el aparato digestivo?",
            options: [
              "Beber mucha agua, comer dieta equilibrada e ir al baño con regularidad",
              "No beber agua durante todo el día",
              "Comer solo alimentos con etiqueta E",
              "Tragar la comida sin masticarla"
            ],
            correct: 0,
            explanation: "Nutrientes de buena calidad, dieta equilibrada, mucha agua e ir al baño con regularidad cuidan el aparato digestivo."
          }
        ]
      },
      {
        id: "L2-T3",
        type: "match",
        title: "Relaciona la Digestión",
        instruction: "Une cada elemento digestivo con su papel exacto.",
        pointsPerPair: 90,
        pairsPerRound: 4,
        pairs: [
          { left: "Jugos gástricos", right: "Descomponen el bolo en el estómago" },
          { left: "Bilis", right: "Sustancia producida por el hígado" },
          { left: "Quimo", right: "Mezcla semidigerida que sale del estómago" },
          { left: "Heces", right: "Restos no absorbidos expulsados por el ano" },
          { left: "Glándulas salivales", right: "Producen saliva en la boca" },
          { left: "Intestino delgado", right: "Absorbe los nutrientes hacia la sangre" },
          { left: "Intestino grueso", right: "Absorbe el agua con ayuda de bacterias" },
          { left: "Tubo digestivo", right: "Órganos por los que pasa el alimento" }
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
        questionsPerRound: 4,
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
          },
          {
            statement: "El aparato respiratorio está formado por las vías respiratorias y los pulmones.",
            answer: true,
            explanation: "Esas son las dos grandes partes del aparato respiratorio."
          },
          {
            statement: "Durante la exhalación expulsamos aire rico en dióxido de carbono.",
            answer: true,
            explanation: "Al exhalar eliminamos el CO₂ que viene de la sangre."
          },
          {
            statement: "El oxígeno pasa desde la sangre hacia los pulmones para ser expulsado.",
            answer: false,
            explanation: "Al revés: el oxígeno pasa de los pulmones a la sangre, y el CO₂ sale de la sangre a los pulmones."
          },
          {
            statement: "El diafragma es un músculo situado debajo de los pulmones que ayuda en la respiración.",
            answer: true,
            explanation: "Al contraerse y relajarse, el diafragma permite que los pulmones se expandan y se contraigan."
          },
          {
            statement: "El aparato respiratorio enfría el aire inhalado antes de que llegue a los pulmones.",
            answer: false,
            explanation: "Regula la temperatura calentándolo para igualarla a la temperatura corporal."
          },
          {
            statement: "Nuestras células necesitan oxígeno para realizar sus funciones vitales.",
            answer: true,
            explanation: "El oxígeno es imprescindible para las funciones vitales celulares."
          }
        ]
      },
      {
        id: "L3-T2",
        type: "wordsearch",
        title: "Sopa de Letras Respiratoria",
        question: "Busca en esta sopa de letras 5 partes o elementos del aparato respiratorio:",
        gridSize: 10,
        allowDiagonal: true,
        allowReverse: false,
        wordsPerRound: 5,
        pointsPerWord: 110,
        words: [
          { word: "NARIZ", hint: "Filtra y calienta el aire al entrar" },
          { word: "TRAQUEA", hint: "Conducto que lleva el aire hacia los bronquios" },
          { word: "PULMON", hint: "Órgano esponjoso donde entra el aire" },
          { word: "ALVEOLO", hint: "Pequeño saco donde ocurre el intercambio de gases" },
          { word: "LARINGE", hint: "Parte de las vías respiratorias sobre la tráquea" },
          { word: "BRONQUIO", hint: "Rama en la que se divide la tráquea al entrar al pulmón" },
          { word: "DIAFRAGMA", hint: "Músculo bajo los pulmones que se contrae al inhalar" },
          { word: "OXIGENO", hint: "Gas del aire que necesitan nuestras células" },
          { word: "LOBULO", hint: "Cada una de las partes (superior, medio, inferior) del pulmón" }
        ]
      },
      {
        id: "L3-T3",
        type: "match",
        title: "Conecta la Respiración",
        instruction: "Empareja cada concepto respiratorio con su descripción.",
        pointsPerPair: 100,
        pairsPerRound: 5,
        pairs: [
          { left: "Inhalación", right: "El diafragma se contrae y entra aire" },
          { left: "Exhalación", right: "Se expulsa aire con dióxido de carbono" },
          { left: "Diafragma", right: "Músculo bajo los pulmones que ayuda a respirar" },
          { left: "Alvéolos", right: "Pasan oxígeno a la sangre y recogen CO₂" },
          { left: "Vías respiratorias", right: "Conductos por los que viaja el aire" },
          { left: "Nariz", right: "Filtra y calienta el aire al entrar" },
          { left: "Oxígeno (O₂)", right: "Gas que pasa al torrente sanguíneo" },
          { left: "Dióxido de carbono (CO₂)", right: "Gas de desecho que expulsamos al respirar" }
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
        questionsPerRound: 4,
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
          },
          {
            question: "¿Qué tipo de células sanguíneas nos protegen de las infecciones?",
            options: ["Glóbulos rojos", "Glóbulos blancos", "Plaquetas", "Alvéolos"],
            correct: 1,
            explanation: "Los glóbulos blancos defienden nuestro cuerpo frente a infecciones."
          },
          {
            question: "¿Qué función cumplen las plaquetas cuando nos hacemos una herida abierta?",
            options: [
              "Forman coágulos de sangre para cerrar la herida",
              "Transportan dióxido de carbono",
              "Producen jugos gástricos",
              "Bombean sangre al cerebro"
            ],
            correct: 0,
            explanation: "Las plaquetas coagulan la sangre para taponar y cerrar las heridas."
          },
          {
            question: "¿Qué ocurre en el corazón durante la SÍSTOLE?",
            options: [
              "El corazón se contrae y la sangre sale del corazón",
              "El corazón se llena de aire",
              "El corazón se detiene",
              "La sangre se queda quieta"
            ],
            correct: 0,
            explanation: "En la sístole el músculo cardíaco se contrae e impulsa la sangre."
          },
          {
            question: "¿Qué vasos sanguíneos muy finos intercambian sustancias entre la sangre y las células?",
            options: ["Los capilares", "Las venas cavas", "La aorta", "La tráquea"],
            correct: 0,
            explanation: "Los capilares permiten el intercambio de oxígeno, nutrientes y desechos con las células."
          },
          {
            question: "¿Cómo se llaman las cavidades en las que se divide el corazón?",
            options: [
              "Aurículas y ventrículos",
              "Lóbulos y bronquios",
              "Uréteres y vejigas",
              "Faringes y esófagos"
            ],
            correct: 0,
            explanation: "El corazón tiene aurícula derecha, ventrículo derecho, aurícula izquierda y ventrículo izquierdo."
          },
          {
            question: "¿Qué circuito lleva la sangre oxigenada desde el corazón a todos los órganos y tejidos?",
            options: ["El circuito sistémico", "El circuito digestivo", "El circuito urinario", "El circuito pulmonar"],
            correct: 0,
            explanation: "El circuito sistémico reparte la sangre oxigenada a todo el cuerpo y devuelve el CO₂ al corazón."
          }
        ]
      },
      {
        id: "L4-T2",
        type: "match",
        title: "Células y Vasos Sanguíneos",
        instruction: "Conecta los 5 componentes de la sangre y la circulación con su función.",
        pointsPerPair: 110,
        pairsPerRound: 5,
        pairs: [
          { left: "Glóbulos rojos", right: "Transportan oxígeno y dióxido de carbono" },
          { left: "Glóbulos blancos", right: "Nos protegen de las infecciones" },
          { left: "Plaquetas", right: "Forman coágulos para cerrar heridas" },
          { left: "Capilares", right: "Intercambian sustancias con las células" },
          { left: "Venas", right: "Llevan sangre desoxigenada al corazón" },
          { left: "Arterias", right: "Transportan sangre oxigenada al cuerpo" },
          { left: "Diástole", right: "El corazón se llena de sangre" },
          { left: "Sístole", right: "El corazón se contrae y expulsa sangre" }
        ]
      },
      {
        id: "L4-T3",
        type: "truefalse",
        title: "Verdadero o Falso: Latido Rápido",
        instruction: "¡Solo 12 segundos por pregunta!",
        timePerQuestion: 12,
        pointsPerCorrect: 140,
        questionsPerRound: 4,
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
          },
          {
            statement: "El corazón es un músculo que bombea sangre por todo nuestro cuerpo.",
            answer: true,
            explanation: "Al contraerse y mover la sangre, produce el latido o pulso."
          },
          {
            statement: "Las venas llevan la sangre desoxigenada de vuelta al corazón.",
            answer: true,
            explanation: "Las arterias salen del corazón con oxígeno y las venas regresan con CO₂."
          },
          {
            statement: "La sangre solo transporta oxígeno, nunca recoge sustancias de desecho.",
            answer: false,
            explanation: "También retira el dióxido de carbono y otras sustancias de desecho de las células."
          },
          {
            statement: "En los capilares de los alvéolos, la sangre deja dióxido de carbono y recoge oxígeno.",
            answer: true,
            explanation: "Eso sucede durante el circuito pulmonar."
          },
          {
            statement: "El plasma es una célula sólida de color rojo.",
            answer: false,
            explanation: "El plasma es un líquido formado por agua, sales, nutrientes y desechos."
          },
          {
            statement: "Los glóbulos blancos nos ayudan a defendernos de las infecciones.",
            answer: true,
            explanation: "Son las células defensivas de nuestra sangre."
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
        question: "Busca en esta sopa de letras 6 partes o elementos del aparato urinario y la excreción (¡pueden estar en diagonal o al revés!):",
        gridSize: 11,
        allowDiagonal: true,
        allowReverse: true,
        wordsPerRound: 6,
        pointsPerWord: 140,
        words: [
          { word: "RIÑONES", hint: "Dos órganos que filtran la sangre y forman la orina" },
          { word: "URETERES", hint: "Tubos musculares que conectan los riñones con la vejiga" },
          { word: "VEJIGA", hint: "Almacena la orina hasta que es expulsada" },
          { word: "URETRA", hint: "Tubo que lleva la orina al exterior del cuerpo" },
          { word: "SUDOR", hint: "Sustancia de desecho que regula la temperatura corporal" },
          { word: "POROS", hint: "Aberturas de la piel por donde sale el sudor" },
          { word: "ORINA", hint: "Líquido con desechos formado en los riñones" },
          { word: "PIEL", hint: "Órgano donde se encuentran las glándulas sudoríparas" },
          { word: "CAPILAR", hint: "Vaso sanguíneo que lleva la sangre a las glándulas sudoríparas" }
        ]
      },
      {
        id: "L5-T2",
        type: "quiz",
        title: "Gran Reto Final de la Nutrición",
        instruction: "Nivel Experto: 12 segundos por pregunta. ¡Demuestra que lo sabes todo!",
        timePerQuestion: 12,
        pointsPerCorrect: 180,
        questionsPerRound: 5,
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
          },
          {
            question: "¿Cómo mueven los uréteres la orina desde los riñones hasta la vejiga?",
            options: [
              "Están hechos de tejido muscular que se contrae para desplazarla",
              "Gracias al aire de los pulmones",
              "Mediante la saliva",
              "Por los poros de la piel"
            ],
            correct: 0,
            explanation: "Los uréteres tienen tejido muscular que se contrae para impulsar la orina hacia la vejiga."
          },
          {
            question: "¿Por dónde sale el sudor al exterior de nuestro cuerpo?",
            options: ["Por los poros de la piel", "Por la uretra", "Por los alvéolos", "Por los capilares"],
            correct: 0,
            explanation: "El sudor sale a la superficie a través de los poros de la piel."
          },
          {
            question: "¿En qué zonas del cuerpo son más abundantes las glándulas sudoríparas?",
            options: [
              "Palmas de las manos, axilas, ingles y cara",
              "Solo en las uñas y el pelo",
              "Dentro del estómago y el esófago",
              "En el interior de los pulmones"
            ],
            correct: 0,
            explanation: "Están por toda la piel, pero abundan más en palmas, axilas, ingles y cara."
          },
          {
            question: "¿Qué ocurre con la sangre después de que las glándulas sudoríparas extraen desechos y agua?",
            options: [
              "La sangre filtrada vuelve a los capilares sanguíneos",
              "La sangre sale al exterior por los poros",
              "La sangre se convierte en orina",
              "La sangre pasa al intestino grueso"
            ],
            correct: 0,
            explanation: "La sangre ya filtrada regresa a los capilares sanguíneos."
          },
          {
            question: "¿Por qué debemos eliminar los desechos mediante la excreción?",
            options: [
              "Porque pueden ser perjudiciales para la salud si se acumulan en el cuerpo",
              "Porque son las únicas sustancias que nos dan energía",
              "Para que el corazón deje de latir",
              "Para producir más dióxido de carbono"
            ],
            correct: 0,
            explanation: "Los desechos son sustancias que el cuerpo no necesita y resultan dañinas si se acumulan."
          },
          {
            question: "¿Qué hacen los riñones con el plasma sanguíneo?",
            options: [
              "Lo filtran, extraen los desechos de la sangre y los convierten en orina",
              "Lo mezclan con saliva para formar el bolo",
              "Lo envían a la tráquea para exhalarlo",
              "Lo transforman en glóbulos rojos"
            ],
            correct: 0,
            explanation: "Los riñones filtran el plasma sanguíneo y convierten los desechos en orina."
          },
          {
            question: "¿Qué aparato del cuerpo humano NO forma parte de los cuatro aparatos de la nutrición?",
            options: [
              "Aparato digestivo",
              "Aparato respiratorio",
              "Aparato locomotor (huesos y músculos de piernas)",
              "Aparato circulatorio"
            ],
            correct: 2,
            explanation: "En la nutrición intervienen los aparatos digestivo, respiratorio, circulatorio y excretor."
          }
        ]
      },
      {
        id: "L5-T3",
        type: "match",
        title: "Conexión Maestra de Órganos",
        instruction: "Última prueba: une cada órgano o proceso con su función o aparato.",
        pointsPerPair: 130,
        pairsPerRound: 6,
        pairs: [
          { left: "Riñones y vejiga", right: "Aparato urinario / excretor" },
          { left: "Glándulas sudoríparas", right: "Producen sudor en la piel" },
          { left: "Alvéolos y tráquea", right: "Aparato respiratorio" },
          { left: "Aurículas y ventrículos", right: "Aparato circulatorio" },
          { left: "Esófago e intestino delgado", right: "Aparato digestivo" },
          { left: "Uréteres", right: "Conectan los riñones con la vejiga" },
          { left: "Uretra", right: "Lleva la orina al exterior del cuerpo" },
          { left: "Poros", right: "Por donde sale el sudor en la piel" },
          { left: "Hígado y páncreas", right: "Órganos accesorios de la digestión" },
          { left: "Capilares sanguíneos", right: "Intercambian nutrientes, gases y desechos" }
        ]
      }
    ]
  }
];
