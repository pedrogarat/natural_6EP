/**
 * English Catalog for "Nutrition Adventure" — using exact British English textbook vocabulary
 * (Natural Science Year 6: What is nutrition?, A healthy diet, Digestive, Respiratory, Circulatory, Excretory, Review).
 * 5 levels × 3 trials = 15 trials, randomized on every playthrough.
 */

window.GAME_LEVELS_EN = [
  // =========================================================================
  // LEVEL 1 — EASY: NUTRITION & A HEALTHY DIET
  // =========================================================================
  {
    id: 1,
    title: "Nutrition & A Healthy Diet",
    subtitle: "Level 1 · Explorer",
    difficulty: "Easy",
    difficultyStars: 1,
    color: "#2ec4b6",
    accent: "#159a8e",
    icon: "nutrition",
    description: "Discover what nutrients are, what they do and how to follow a balanced diet.",
    trials: [
      {
        id: "L1-T1",
        type: "quiz",
        title: "Quick Quiz: Nutrients",
        instruction: "Choose the correct answer before time runs out.",
        timePerQuestion: 22,
        pointsPerCorrect: 100,
        questionsPerRound: 4,
        questions: [
          {
            question: "What is the process by which our body systems obtain and transform nutrients into energy?",
            options: ["Nutrition", "Photosynthesis", "Hibernation", "Evaporation"],
            correct: 0,
            explanation: "Human beings need nutrients, water and oxygen; nutrition transforms nutrients into energy."
          },
          {
            question: "Which group of nutrients helps form cells and tissue?",
            options: ["Water", "Proteins", "Vitamins", "Carbohydrates"],
            correct: 1,
            explanation: "Proteins (meat, dairy products and pulses) help form cells and tissue."
          },
          {
            question: "Which nutrients give us energy and insulate us from the cold?",
            options: ["Fats", "Vitamins", "Water", "Minerals"],
            correct: 0,
            explanation: "Healthy oils and animal fats give us energy and insulate us from the cold."
          },
          {
            question: "On a food label, which letter shows the healthiest product?",
            options: ["Letter E", "Letter C", "Letter A", "Letter D"],
            correct: 2,
            explanation: "The nutritional score goes from A (healthiest) to E (products we should eat only sometimes)."
          },
          {
            question: "What three things do human beings need to stay alive?",
            options: ["Nutrients, water and oxygen", "Sugar, salt and oil", "Only water and sunlight", "Carbon dioxide and proteins"],
            correct: 0,
            explanation: "Human beings need nutrients, water and oxygen to stay alive."
          },
          {
            question: "Which body system obtains the nutrients our body needs from food?",
            options: ["Respiratory system", "Digestive system", "Excretory system", "Circulatory system"],
            correct: 1,
            explanation: "The digestive system obtains the nutrients our body needs."
          },
          {
            question: "Which group of nutrients regulates and protects our body?",
            options: ["Vitamins and minerals", "Carbohydrates", "Animal fats", "Starches"],
            correct: 0,
            explanation: "Vitamins and minerals (fruit and vegetables) regulate and protect our body."
          },
          {
            question: "Which foods are examples of carbohydrates?",
            options: ["Grains and starches", "Olive oil", "Meat", "Mineral water"],
            correct: 0,
            explanation: "Grains and starches (bread, pasta, rice) are rich in carbohydrates."
          },
          {
            question: "Why is it important to buy food that is produced locally?",
            options: [
              "It takes less time to transport, so products are fresher and nutrients are higher quality",
              "It contains no nutrients",
              "It always has letter E on the label",
              "It is frozen for months"
            ],
            correct: 0,
            explanation: "Local food travels less from the farm to the shop, keeping nutrients fresher and higher quality."
          },
          {
            question: "According to the WHO, what does 'malnutrition' refer to?",
            options: [
              "Deficiencies, excesses or imbalances in nutrient and energy intake",
              "Eating fresh fruit and vegetables",
              "Drinking plenty of water",
              "Exercising every day"
            ],
            correct: 0,
            explanation: "Malnutrition includes both undernutrition (not enough nutrients) and overnutrition (too many or bad-quality nutrients)."
          },
          {
            question: "Which health problems can be directly caused by a bad diet?",
            options: ["Anaemia and type 2 diabetes", "The flu", "Eye infections", "A sprained ankle"],
            correct: 0,
            explanation: "A bad diet can lead to heart disease, lack of energy, type 2 diabetes and anaemia."
          },
          {
            question: "What does the food wheel tell us?",
            options: [
              "How much of each food group we should eat",
              "The price of food at the supermarket",
              "The exact time to eat dinner",
              "How to cook pasta"
            ],
            correct: 0,
            explanation: "The food wheel shows the right proportions of each food group for a balanced diet."
          }
        ]
      },
      {
        id: "L1-T2",
        type: "match",
        title: "Match Nutrients & Foods",
        instruction: "Tap a concept on the left and connect it to its match on the right.",
        pointsPerPair: 80,
        pairsPerRound: 4,
        pairs: [
          { left: "Carbohydrates", right: "Grains and starches; give us energy" },
          { left: "Proteins", right: "Meat, dairy products and pulses" },
          { left: "Vitamins and minerals", right: "Regulate and protect our body" },
          { left: "Water", right: "Essential component of cells and blood" },
          { left: "Fats", right: "Give us energy and insulate us from the cold" },
          { left: "Food wheel", right: "Shows how much of each group we should eat" },
          { left: "Food label", right: "Shows origin, ingredients and nutritional score" },
          { left: "Undernutrition", right: "Not getting enough essential nutrients" },
          { left: "Overnutrition", right: "Getting more nutrients or calories than needed" },
          { left: "Balanced diet", right: "Taking in the right nutrients to work properly" }
        ]
      },
      {
        id: "L1-T3",
        type: "truefalse",
        title: "True or False: Healthy Diet",
        instruction: "Decide quickly whether each statement is true or false.",
        timePerQuestion: 18,
        pointsPerCorrect: 90,
        questionsPerRound: 4,
        questions: [
          {
            statement: "We should eat foods in the red part of the food wheel more frequently than those in the green part.",
            answer: false,
            explanation: "We need to consume foods in the red and yellow parts less frequently than those in the green part."
          },
          {
            statement: "Locally produced food is fresher and its nutrients are of a higher quality.",
            answer: true,
            explanation: "It takes less time to transport from the farm to the shop."
          },
          {
            statement: "The cells in our body use nutrients to perform their vital functions.",
            answer: true,
            explanation: "Nutrients absorbed from food allow cells to perform their vital functions."
          },
          {
            statement: "Fruit and vegetables are mainly examples of animal fats.",
            answer: false,
            explanation: "Fruit and vegetables are examples of vitamins and minerals."
          },
          {
            statement: "Water is an essential component of cells and blood.",
            answer: true,
            explanation: "Water is vital for both our cells and our blood."
          },
          {
            statement: "Products with letter E on the food label should be eaten only sometimes.",
            answer: true,
            explanation: "The score goes from A (healthiest) to E (eat only sometimes)."
          },
          {
            statement: "The excretory system transports substances around our body.",
            answer: false,
            explanation: "The circulatory system transports substances; the excretory system eliminates waste."
          },
          {
            statement: "A nutrient is a substance that our body absorbs from the food we eat.",
            answer: true,
            explanation: "That is the exact definition of a nutrient."
          },
          {
            statement: "Malnutrition can refer to both undernutrition and overnutrition.",
            answer: true,
            explanation: "According to the WHO, malnutrition includes both deficiencies and excesses."
          },
          {
            statement: "The flu is directly caused by eating too few vegetables.",
            answer: false,
            explanation: "The flu is caused by a virus, not directly by a bad diet."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LEVEL 2 — NORMAL: THE DIGESTIVE SYSTEM
  // =========================================================================
  {
    id: 2,
    title: "A Healthy Digestive System",
    subtitle: "Level 2 · Apprentice",
    difficulty: "Normal",
    difficultyStars: 2,
    color: "#ff9f1c",
    accent: "#d97706",
    icon: "digestive",
    description: "Follow food from the mouth until nutrients enter the bloodstream.",
    trials: [
      {
        id: "L2-T1",
        type: "wordsearch",
        title: "Digestive Word Search",
        question: "Find 4 key words from the digestive system (horizontal, vertical or diagonal):",
        gridSize: 10,
        allowDiagonal: true,
        allowReverse: false,
        wordsPerRound: 4,
        pointsPerWord: 100,
        words: [
          { word: "MOUTH", hint: "Where food is chewed and mixed with saliva" },
          { word: "STOMACH", hint: "Where gastric juices turn the bolus into chyme" },
          { word: "LIVER", hint: "Accessory organ that produces bile" },
          { word: "PHARYNX", hint: "Part of the digestive tract after the mouth" },
          { word: "PANCREAS", hint: "Accessory organ that produces pancreatic juice" },
          { word: "SALIVA", hint: "Liquid in the mouth that helps make a bolus" },
          { word: "CHYME", hint: "Partially digested food leaving the stomach" },
          { word: "BILE", hint: "Substance from the liver that breaks down chyme" },
          { word: "BOLUS", hint: "Chewed food mixed with saliva" },
          { word: "FAECES", hint: "Waste material expelled through the anus" },
          { word: "RECTUM", hint: "Final section of the large intestine" }
        ]
      },
      {
        id: "L2-T2",
        type: "quiz",
        title: "Quiz: The Journey of Digestion",
        instruction: "Answer before the timer reaches zero.",
        timePerQuestion: 18,
        pointsPerCorrect: 120,
        questionsPerRound: 4,
        questions: [
          {
            question: "What is formed in the mouth when food is chewed and mixed with saliva?",
            options: ["Chyme", "A bolus", "Bile", "Plasma"],
            correct: 1,
            explanation: "In the mouth, food is chewed and mixed with saliva to make a bolus."
          },
          {
            question: "Where are nutrients absorbed by blood capillaries into the bloodstream?",
            options: ["In the oesophagus", "In the stomach", "In the small intestine", "In the pharynx"],
            correct: 2,
            explanation: "In the small intestine, nutrients are extracted and absorbed into the bloodstream."
          },
          {
            question: "What happens in the large intestine?",
            options: [
              "Saliva is produced",
              "Water is absorbed and gut bacteria finish digestion",
              "Bile is produced",
              "Food mixes with gastric juices"
            ],
            correct: 1,
            explanation: "Water is absorbed in the large intestine and gut bacteria finish digestion."
          },
          {
            question: "Which of these is an accessory organ (NOT part of the digestive tract)?",
            options: ["Stomach", "Oesophagus", "Pancreas", "Pharynx"],
            correct: 2,
            explanation: "The salivary glands, liver and pancreas are accessory organs."
          },
          {
            question: "Which two substances continue breaking down chyme in the small intestine?",
            options: [
              "Pancreatic juice and bile",
              "Saliva and sweat",
              "Plasma and platelets",
              "Air and urine"
            ],
            correct: 0,
            explanation: "Pancreatic juice and bile from the liver continue breaking down chyme."
          },
          {
            question: "Down which tube does the bolus travel to reach the stomach?",
            options: ["Trachea", "Oesophagus", "Urethra", "Ureters"],
            correct: 1,
            explanation: "The bolus travels down the oesophagus to the stomach."
          },
          {
            question: "What does the bolus become when it mixes with gastric juices in the stomach?",
            options: ["Chyme", "Faeces", "Bile", "Saliva"],
            correct: 0,
            explanation: "Gastric juices break down the food and it becomes chyme."
          },
          {
            question: "What is formed from waste material that remains unabsorbed, and how is it expelled?",
            options: [
              "Faeces, expelled through the anus",
              "Urine, expelled through the mouth",
              "Chyme, expelled through the liver",
              "Bolus, expelled through the nose"
            ],
            correct: 0,
            explanation: "Unabsorbed remains form faeces, which are expelled through the anus."
          },
          {
            question: "Which organ produces bile?",
            options: ["The liver", "The stomach", "The pharynx", "The large intestine"],
            correct: 0,
            explanation: "The liver is an accessory organ that releases bile."
          },
          {
            question: "How can you keep your digestive system healthy?",
            options: [
              "Eat good-quality nutrients, have a balanced diet, drink lots of water and go to the toilet regularly",
              "Never drink water",
              "Eat only sweets",
              "Swallow food without chewing"
            ],
            correct: 0,
            explanation: "Good-quality nutrients, a balanced diet, water and regular toilet habits keep it healthy."
          }
        ]
      },
      {
        id: "L2-T3",
        type: "match",
        title: "Match Digestion Parts",
        instruction: "Connect each digestive term with its exact role.",
        pointsPerPair: 90,
        pairsPerRound: 4,
        pairs: [
          { left: "Gastric juices", right: "Help break down the bolus in the stomach" },
          { left: "Bile", right: "Substance released by the liver" },
          { left: "Chyme", right: "Partially digested food leaving the stomach" },
          { left: "Faeces", right: "Waste material expelled through the anus" },
          { left: "Salivary glands", right: "Accessory organs that produce saliva" },
          { left: "Small intestine", right: "Absorbs nutrients into blood capillaries" },
          { left: "Large intestine", right: "Absorbs water with the help of gut bacteria" },
          { left: "Digestive tract", right: "All the organs that food goes through" },
          { left: "Gallbladder", right: "Stores bile produced by the liver" },
          { left: "Bolus", right: "Food chewed and mixed with saliva" }
        ]
      }
    ]
  },

  // =========================================================================
  // LEVEL 3 — MEDIUM: THE RESPIRATORY SYSTEM
  // =========================================================================
  {
    id: 3,
    title: "A Healthy Respiratory System",
    subtitle: "Level 3 · Researcher",
    difficulty: "Medium",
    difficultyStars: 3,
    color: "#3a86ff",
    accent: "#1d5fd6",
    icon: "respiratory",
    description: "Take a deep breath and master how oxygen enters the blood and carbon dioxide leaves.",
    trials: [
      {
        id: "L3-T1",
        type: "truefalse",
        title: "True or False: Breathing",
        instruction: "Watch out! Less time per statement in Level 3.",
        timePerQuestion: 15,
        pointsPerCorrect: 120,
        questionsPerRound: 4,
        questions: [
          {
            statement: "When air enters through our nose, it is filtered and warmed to match body temperature.",
            answer: true,
            explanation: "The nose warms inhaled air and helps block microorganisms and harmful substances."
          },
          {
            statement: "During inhalation, the diaphragm relaxes and the lungs contract.",
            answer: false,
            explanation: "During inhalation, the diaphragm contracts and the lungs expand."
          },
          {
            statement: "The exchange of oxygen and carbon dioxide takes place in the alveoli.",
            answer: true,
            explanation: "Oxygen passes through the alveoli into the bloodstream while CO₂ leaves the blood."
          },
          {
            statement: "When we do intense physical activity, our bodies need less oxygen.",
            answer: false,
            explanation: "During intense activity, our bodies need more oxygen."
          },
          {
            statement: "The respiratory system is made up of the respiratory tract and the lungs.",
            answer: true,
            explanation: "Those are the two main parts of the respiratory system."
          },
          {
            statement: "During exhalation, air containing carbon dioxide is expelled.",
            answer: true,
            explanation: "Exhalation expels carbon dioxide from the lungs."
          },
          {
            statement: "The exchange of gases takes place in the trachea.",
            answer: false,
            explanation: "The trachea carries air; gas exchange happens in the alveoli."
          },
          {
            statement: "The diaphragm is a muscle located below the lungs that helps in breathing.",
            answer: true,
            explanation: "The diaphragm contracts and relaxes to expand and contract the lungs."
          },
          {
            statement: "Air is cooled when it enters our nose.",
            answer: false,
            explanation: "Air is warmed and filtered when it enters through the nose."
          },
          {
            statement: "You need more oxygen when running after a bus than when sleeping.",
            answer: true,
            explanation: "Running is an intense activity that requires extra oxygen."
          }
        ]
      },
      {
        id: "L3-T2",
        type: "wordsearch",
        title: "Respiratory Word Search",
        question: "Find 5 parts or elements of the respiratory system:",
        gridSize: 10,
        allowDiagonal: true,
        allowReverse: false,
        wordsPerRound: 5,
        pointsPerWord: 110,
        words: [
          { word: "NOSE", hint: "Filters and warms inhaled air" },
          { word: "TRACHEA", hint: "Tube carrying air towards the bronchi" },
          { word: "LUNGS", hint: "Main breathing organs where air enters" },
          { word: "ALVEOLI", hint: "Tiny sacs that exchange oxygen and CO₂" },
          { word: "LARYNX", hint: "Part of the respiratory tract above the trachea" },
          { word: "BRONCHUS", hint: "Main airway branch entering each lung" },
          { word: "DIAPHRAGM", hint: "Muscle below the lungs that contracts to inhale" },
          { word: "OXYGEN", hint: "Gas from the air that cells need" },
          { word: "LOBE", hint: "Upper, middle or lower section of a lung" },
          { word: "AIR", hint: "What enters our lungs when we inhale" }
        ]
      },
      {
        id: "L3-T3",
        type: "match",
        title: "Connect Breathing Concepts",
        instruction: "Match each respiratory term with its description.",
        pointsPerPair: 100,
        pairsPerRound: 5,
        pairs: [
          { left: "Inhalation", right: "Diaphragm contracts and air enters the lungs" },
          { left: "Exhalation", right: "Air containing carbon dioxide is expelled" },
          { left: "Diaphragm", right: "Muscle below the lungs that helps breathing" },
          { left: "Alveoli", right: "Tiny sacs where oxygen and CO₂ are exchanged" },
          { left: "Respiratory tract", right: "Pathway air travels through to the lungs" },
          { left: "Nose", right: "Filters and warms air to body temperature" },
          { left: "Bronchioles", right: "Smaller airways leading to the alveoli" },
          { left: "Oxygen (O₂)", right: "Passes from the alveoli into the bloodstream" },
          { left: "Carbon dioxide (CO₂)", right: "Travels from the blood into the lungs to be expelled" }
        ]
      }
    ]
  },

  // =========================================================================
  // LEVEL 4 — HARD: THE CIRCULATORY SYSTEM
  // =========================================================================
  {
    id: 4,
    title: "A Healthy Circulatory System",
    subtitle: "Level 4 · Specialist",
    difficulty: "Hard",
    difficultyStars: 4,
    color: "#ef476f",
    accent: "#c92a54",
    icon: "circulatory",
    description: "Explore the two blood circuits, heartbeats (diastole & systole) and blood cells.",
    trials: [
      {
        id: "L4-T1",
        type: "quiz",
        title: "Quiz: Heart & Blood Circuits",
        instruction: "Hard level: think fast!",
        timePerQuestion: 15,
        pointsPerCorrect: 150,
        questionsPerRound: 4,
        questions: [
          {
            question: "What happens in the heart during DIASTOLE?",
            options: [
              "The heart contracts and blood leaves",
              "The heart fills with blood",
              "Blood turns into plasma",
              "The lungs expel oxygen"
            ],
            correct: 1,
            explanation: "In diastole, the heart fills with blood; in systole, it contracts and pumps blood out."
          },
          {
            question: "In the pulmonary circuit, blood high in carbon dioxide is pumped from the heart to...",
            options: ["The kidneys", "The stomach", "The lungs", "The sweat glands"],
            correct: 2,
            explanation: "In the capillaries of the alveoli, it deposits CO₂ and collects oxygen."
          },
          {
            question: "Which blood vessels transport oxygenated blood from the heart to the rest of the body?",
            options: ["Veins", "Arteries", "Ureters", "Bronchi"],
            correct: 1,
            explanation: "Arteries carry oxygenated blood to the body; veins carry deoxygenated blood back to the heart."
          },
          {
            question: "What is the liquid component of blood made of water, salts, nutrients and cellular waste?",
            options: ["Platelets", "Bile", "Plasma", "Chyme"],
            correct: 2,
            explanation: "Plasma is the liquid part of blood that carries blood cells and dissolved substances."
          },
          {
            question: "Which blood cells protect us from infections?",
            options: ["Red blood cells", "White blood cells", "Platelets", "Alveoli"],
            correct: 1,
            explanation: "White blood cells protect our body from infections."
          },
          {
            question: "What do platelets do when we have an open wound?",
            options: [
              "Form blood clots to close open wounds",
              "Transport carbon dioxide",
              "Produce gastric juices",
              "Pump blood to the brain"
            ],
            correct: 0,
            explanation: "Platelets form blood clots to stop bleeding and close open wounds."
          },
          {
            question: "What happens during SYSTOLE?",
            options: [
              "The heart contracts and blood leaves the heart",
              "The heart fills with air",
              "The heart stops beating",
              "Blood stays still"
            ],
            correct: 0,
            explanation: "In systole, the heart muscle contracts and pumps blood out."
          },
          {
            question: "Which tiny blood vessels exchange substances between cells and blood?",
            options: ["Capillaries", "Venae cavae", "Trachea", "Ureters"],
            correct: 0,
            explanation: "Capillaries connect blood and cells to exchange oxygen, nutrients and waste."
          },
          {
            question: "What are the two types of chambers in the heart called?",
            options: [
              "Atrium and ventricle",
              "Lobe and bronchus",
              "Ureter and bladder",
              "Pharynx and oesophagus"
            ],
            correct: 0,
            explanation: "The heart has right atrium, right ventricle, left atrium and left ventricle."
          },
          {
            question: "Which circuit carries oxygenated blood from the heart to all organs, tissues and cells?",
            options: ["The systemic circuit", "The digestive circuit", "The urinary circuit", "The pulmonary circuit"],
            correct: 0,
            explanation: "The systemic circuit delivers oxygen to the body and returns CO₂ to the heart."
          }
        ]
      },
      {
        id: "L4-T2",
        type: "match",
        title: "Blood Cells & Vessels",
        instruction: "Connect the 5 circulatory components with their function.",
        pointsPerPair: 110,
        pairsPerRound: 5,
        pairs: [
          { left: "Red blood cells", right: "Transport oxygen and carbon dioxide" },
          { left: "White blood cells", right: "Protect us from infections" },
          { left: "Platelets", right: "Form blood clots to close open wounds" },
          { left: "Capillaries", right: "Exchange substances between cells and blood" },
          { left: "Veins", right: "Carry deoxygenated blood back to the heart" },
          { left: "Arteries", right: "Transport oxygenated blood to the body" },
          { left: "Diastole", right: "The heart fills with blood" },
          { left: "Systole", right: "The heart contracts and blood leaves" },
          { left: "Plasma", right: "Liquid part of blood with water and nutrients" }
        ]
      },
      {
        id: "L4-T3",
        type: "truefalse",
        title: "True or False: Fast Heartbeat",
        instruction: "Only 12 seconds per statement!",
        timePerQuestion: 12,
        pointsPerCorrect: 140,
        questionsPerRound: 4,
        questions: [
          {
            statement: "The heart has two atria (right and left atrium) and two ventricles.",
            answer: true,
            explanation: "Right atrium, right ventricle, left atrium and left ventricle."
          },
          {
            statement: "In systole, the heart relaxes to fill with blood.",
            answer: false,
            explanation: "In systole, the heart contracts so blood leaves the heart."
          },
          {
            statement: "The systemic circuit delivers oxygenated blood to organs, tissues and cells.",
            answer: true,
            explanation: "After returning oxygenated from the lungs, blood is pumped into the systemic circuit."
          },
          {
            statement: "Platelets transport oxygen around the body.",
            answer: false,
            explanation: "Red blood cells transport oxygen; platelets form blood clots to close wounds."
          },
          {
            statement: "The heart is a muscle that pumps blood around our body.",
            answer: true,
            explanation: "As the heart contracts and blood moves, it produces your heartbeat or pulse."
          },
          {
            statement: "Red blood cells protect us against infections.",
            answer: false,
            explanation: "White blood cells protect us against infections; red blood cells carry O₂ and CO₂."
          },
          {
            statement: "Platelets are the most numerous cells in our blood.",
            answer: false,
            explanation: "Red blood cells are the most numerous cells in blood."
          },
          {
            statement: "Blood also removes carbon dioxide and waste substances from cells.",
            answer: true,
            explanation: "Blood delivers oxygen and nutrients and removes CO₂ and waste."
          },
          {
            statement: "Your heartbeat gets faster after doing twenty jumping jacks.",
            answer: true,
            explanation: "Exercise increases your heart rate to supply more oxygen to muscles."
          },
          {
            statement: "Plasma is a solid red cell.",
            answer: false,
            explanation: "Plasma is the liquid component of blood made of water and other substances."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LEVEL 5 — EXPERT: EXCRETORY SYSTEM & FINAL BIOLOGY CHALLENGE
  // =========================================================================
  {
    id: 5,
    title: "Excretory System & Final Challenge",
    subtitle: "Level 5 · Science Master",
    difficulty: "Expert",
    difficultyStars: 5,
    color: "#8338ec",
    accent: "#601ec2",
    icon: "excretory",
    description: "Conquer the final challenge on the urinary system, sweat glands, cells and tissues.",
    trials: [
      {
        id: "L5-T1",
        type: "wordsearch",
        title: "Word Search: Excretion & Biology",
        question: "Find 6 words from the urinary system, sweat glands and biology (can be diagonal or backwards!):",
        gridSize: 11,
        allowDiagonal: true,
        allowReverse: true,
        wordsPerRound: 6,
        pointsPerWord: 140,
        words: [
          { word: "KIDNEYS", hint: "Two organs that filter blood and turn waste into urine" },
          { word: "URETERS", hint: "Muscular tubes connecting the kidneys to the bladder" },
          { word: "BLADDER", hint: "Organ that stores urine until it is expelled" },
          { word: "URETHRA", hint: "Tube that takes urine outside the body" },
          { word: "SWEAT", hint: "Waste substance that helps regulate body temperature" },
          { word: "PORES", hint: "Tiny openings in the skin where sweat leaves" },
          { word: "URINE", hint: "Liquid waste produced by the kidneys" },
          { word: "SKIN", hint: "Where the sweat glands are located" },
          { word: "PLASMA", hint: "Liquid part of blood filtered by the kidneys" },
          { word: "CELL", hint: "Smallest living unit in our body" },
          { word: "TISSUE", hint: "Group of similar cells performing a function" }
        ]
      },
      {
        id: "L5-T2",
        type: "quiz",
        title: "Final Biology Challenge",
        instruction: "Expert Level: 12 seconds per question. Show what you know!",
        timePerQuestion: 12,
        pointsPerCorrect: 180,
        questionsPerRound: 5,
        questions: [
          {
            question: "What two parts form the excretory system?",
            options: [
              "The stomach and liver",
              "The urinary system and the sweat glands",
              "The lungs and veins",
              "The kidneys and pancreas"
            ],
            correct: 1,
            explanation: "The excretory system is formed by the urinary system and the sweat glands."
          },
          {
            question: "What is the MAIN purpose of sweat?",
            options: [
              "To digest fats",
              "To help regulate our body temperature",
              "To pump blood",
              "To absorb oxygen"
            ],
            correct: 1,
            explanation: "Sweat's main purpose is to regulate body temperature, and it also plays a role in excretion."
          },
          {
            question: "Which organ sends a signal to the nervous system when it is full of urine?",
            options: ["Urethra", "Ureter", "Bladder", "Kidney"],
            correct: 2,
            explanation: "The bladder stores urine and signals the nervous system when it is full."
          },
          {
            question: "Which two substances are extracted from blood in the sweat glands to make sweat?",
            options: [
              "Oxygen and proteins",
              "Waste and water",
              "Bile and saliva",
              "Red blood cells and plasma"
            ],
            correct: 1,
            explanation: "Sweat glands extract waste and water from blood capillaries to make sweat."
          },
          {
            question: "In which order does food pass through the digestive tract?",
            options: [
              "Mouth → Stomach → Oesophagus → Large intestine → Small intestine",
              "Mouth → Pharynx → Oesophagus → Stomach → Small intestine → Large intestine",
              "Mouth → Trachea → Stomach → Liver → Anus",
              "Pharynx → Mouth → Oesophagus → Small intestine → Stomach"
            ],
            correct: 1,
            explanation: "That is the exact pathway of the digestive tract."
          },
          {
            question: "How do the ureters move urine from the kidneys to the bladder?",
            options: [
              "They are made of muscle tissue that contracts to move urine along",
              "Using air from the lungs",
              "Through saliva",
              "Through skin pores"
            ],
            correct: 0,
            explanation: "Ureters are muscular tubes that contract to push urine to the bladder."
          },
          {
            question: "Where are sweat glands most abundant on our skin?",
            options: [
              "Palms of the hands, under the arms, the groin and the face",
              "Only in nails and hair",
              "Inside the stomach",
              "Inside the lungs"
            ],
            correct: 0,
            explanation: "They are all over the skin, especially in palms, underarms, groin and face."
          },
          {
            question: "What vital function means reacting to stimuli and responding to changes in the environment?",
            options: ["Interaction", "Nutrition", "Reproduction", "Digestion"],
            correct: 0,
            explanation: "The three vital functions are nutrition, interaction (reacting to stimuli) and reproduction."
          },
          {
            question: "Which type of tissue allows movement?",
            options: ["Muscle tissue", "Epithelial tissue", "Connective tissue", "Nervous tissue"],
            correct: 0,
            explanation: "Muscle tissue contracts to allow movement."
          },
          {
            question: "Which type of tissue lines and protects organs?",
            options: ["Epithelial tissue", "Nervous tissue", "Muscle tissue", "Connective tissue"],
            correct: 0,
            explanation: "Epithelial tissue lines organs and covers surfaces."
          },
          {
            question: "Which type of tissue plays a role in transmitting impulses?",
            options: ["Nervous tissue", "Epithelial tissue", "Connective tissue", "Muscle tissue"],
            correct: 0,
            explanation: "Nervous tissue transmits nerve impulses."
          },
          {
            question: "Which type of tissue connects or separates other tissues?",
            options: ["Connective tissue", "Epithelial tissue", "Muscle tissue", "Nervous tissue"],
            correct: 0,
            explanation: "Connective tissue connects, supports or separates other tissues."
          }
        ]
      },
      {
        id: "L5-T3",
        type: "match",
        title: "Master Biology Connection",
        instruction: "Final challenge: match each organ, tissue or system with its description.",
        pointsPerPair: 130,
        pairsPerRound: 6,
        pairs: [
          { left: "Kidneys & bladder", right: "Urinary / excretory system" },
          { left: "Sweat glands", right: "Produce sweat in the skin" },
          { left: "Alveoli & trachea", right: "Respiratory system" },
          { left: "Atria & ventricles", right: "Circulatory system" },
          { left: "Oesophagus & small intestine", right: "Digestive system" },
          { left: "Ureters", right: "Connect the kidneys to the bladder" },
          { left: "Urethra", right: "Takes urine outside the body" },
          { left: "Pores", right: "Where sweat leaves the skin" },
          { left: "Muscle tissue", right: "Allows movement" },
          { left: "Epithelial tissue", right: "Lines organs" },
          { left: "Nervous tissue", right: "Transmits impulses" },
          { left: "Connective tissue", right: "Connects or separates other tissues" }
        ]
      }
    ]
  }
];
