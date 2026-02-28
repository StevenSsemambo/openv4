// Open Shelf v4 — Content Database
// Powered by SEMATECH DEVELOPERS
// Covers: UCE · UACE · KCSE · WAEC

const CONTENT = {
  subjects: [
    // ===================== BIOLOGY =====================
    { id:'biology', name:'Biology', icon:'🧬', color:'#2d9b5a', colorPale:'#e4f5ec', free:true, topicCount:35,
      units:[
        { name:'Cell Biology', topics:[
          { id:'cell_structure', name:'Cell Structure & Organisation', readTime:'8 min', difficulty:'Foundation',
            content:{
              simple:'A cell is the smallest unit of life. All cells have a membrane, cytoplasm, and DNA. Plants have extra structures: cell wall, chloroplasts, and a large vacuole.',
              standard:'Two main types: prokaryotic (no nucleus, e.g. bacteria) and eukaryotic (with nucleus, e.g. plants/animals). Organisation: Cell → Tissue → Organ → Organ System → Organism.',
              deep:'The endomembrane system (ER, Golgi, vesicles) coordinates protein synthesis and secretion. Mitochondria and chloroplasts show endosymbiotic origins — circular DNA, double membranes, 70S ribosomes.'
            },
            sections:[
              { title:'🔬 Key Organelles', text:'• Nucleus — Control centre, contains DNA\n• Cell membrane — Selectively permeable\n• Mitochondria — ATP production (powerhouse)\n• Chloroplasts — Photosynthesis (plant only)\n• Ribosome — Protein synthesis\n• Vacuole — Storage (large in plants)\n• Cell wall — Cellulose, rigid (plant only)\n• Golgi apparatus — Packages and secretes proteins\n• Endoplasmic reticulum — Rough (ribosomes, protein); Smooth (lipids)' },
              { title:'🌿 Plant vs Animal Cells', text:'PLANT ONLY: Cell wall, Large central vacuole, Chloroplasts, Regular shape\nANIMAL ONLY: Centrioles, Irregular shape, Small vacuoles\nBOTH: Nucleus, Cell membrane, Mitochondria, Ribosomes, Cytoplasm, ER' }
            ],
            keyFact:'Cell membrane is selectively permeable — allows some substances through but blocks others, maintaining homeostasis.',
            formula:null,
            example:'Red blood cell: NO nucleus (mature) → more space for haemoglobin. White blood cell: LARGE nucleus → produces antibodies.',
            examTip:'Never confuse cell WALL (plant only, cellulose, rigid) with cell MEMBRANE (both plant and animal, flexible, selectively permeable).',
            questions:[
              { q:'Which organelle produces ATP in a cell?', options:['Nucleus','Ribosome','Mitochondria','Vacuole'], answer:2, explanation:'Mitochondria carry out aerobic respiration to produce ATP — the cell\'s energy currency.' },
              { q:'Which structure is found in plant cells but NOT animal cells?', options:['Nucleus','Mitochondria','Cell membrane','Cell wall'], answer:3, explanation:'The cell wall is made of cellulose and provides rigid support in plant cells only.' },
              { q:'What is the function of ribosomes?', options:['Cell division','Protein synthesis','DNA storage','Energy production'], answer:1, explanation:'Ribosomes translate mRNA into proteins — they are the site of protein synthesis.' },
              { q:'Which organelle is responsible for photosynthesis?', options:['Mitochondria','Ribosome','Chloroplast','Nucleus'], answer:2, explanation:'Chloroplasts contain chlorophyll and are the site of photosynthesis in plant cells.' },
              { q:'The cell membrane is described as "selectively permeable". This means:', options:['It allows everything through','It blocks everything','It allows some substances through but not others','It only allows water through'], answer:2, explanation:'Selectively permeable means it controls which substances enter and exit based on size and polarity.' },
              { q:'What is the correct order of biological organisation?', options:['Organ → Cell → Tissue → System','Cell → Tissue → Organ → System','Tissue → Cell → Organ → System','System → Organ → Cell → Tissue'], answer:1, explanation:'Cell → Tissue → Organ → Organ System → Organism is the correct hierarchy.' }
            ]
          },
          { id:'osmosis_diffusion', name:'Osmosis, Diffusion & Active Transport', readTime:'10 min', difficulty:'Core',
            content:{
              simple:'Diffusion = particles spread from crowded to less crowded (no energy). Osmosis = only water moves through a membrane (no energy). Active transport = cells use energy (ATP) to move substances against the gradient.',
              standard:'Diffusion: net movement from high to low concentration, passive. Osmosis: water movement from high water potential (dilute) to low water potential (concentrated) through partially permeable membrane, passive. Active transport: against gradient, requires ATP + carrier proteins.',
              deep:'Water potential Ψ = Ψs + Ψp. Plasmolysis: plant in hypertonic solution → water exits → vacuole shrinks → membrane pulls from wall. Turgor: hypotonic solution → water enters → turgid. Active transport uses specific carrier proteins powered by ATP hydrolysis.'
            },
            sections:[{ title:'💧 Three Transport Mechanisms', text:'DIFFUSION:\n• High → Low concentration\n• Passive (no energy)\n• All substances\n• Examples: O₂ into cells, CO₂ out\n\nOSMOSIS:\n• Water ONLY through partially permeable membrane\n• High water potential → Low water potential\n• Passive (no energy)\n• Examples: water into root cells\n\nACTIVE TRANSPORT:\n• Low → High concentration (against gradient)\n• Requires ATP energy + carrier proteins\n• Examples: mineral ion absorption by roots, glucose reabsorption in kidney' }],
            keyFact:'Turgid = plant cell in dilute solution (water enters, firm). Plasmolysed = plant cell in concentrated solution (water exits, shrinks). This is why plants wilt without water!',
            formula:'Rate of Diffusion ∝ (Concentration Difference × Surface Area) ÷ Diffusion Distance',
            example:'Potato strips in salt water → SHRINK (water exits, outside more concentrated). Potato strips in pure water → SWELL (water enters, inside more concentrated).',
            examTip:'Always state DIRECTION: "Water moves FROM higher water potential (dilute) TO lower water potential (concentrated)." Many students reverse this and lose marks.',
            questions:[
              { q:'A red blood cell placed in distilled water will:', options:['Shrink (crenate)','Remain unchanged','Swell and may burst','Become turgid'], answer:2, explanation:'Distilled water has higher water potential than cell contents. Water enters by osmosis → cell swells → may burst (haemolysis).' },
              { q:'Which process requires ATP energy?', options:['Diffusion','Osmosis','Active transport','Facilitated diffusion'], answer:2, explanation:'Active transport moves substances against the concentration gradient using metabolic energy (ATP).' },
              { q:'Mineral ions are absorbed by root hair cells from soil even when soil concentration is lower. This is:', options:['Diffusion','Osmosis','Active transport','Plasmolysis'], answer:2, explanation:'Moving from low (soil) to high (root) concentration is against the gradient — requires active transport.' },
              { q:'A plant wilts in salty soil because:', options:['Salt poisons the roots','Water leaves the plant by osmosis','Sunlight is blocked','Photosynthesis stops'], answer:1, explanation:'Salty soil has lower water potential than root cells. Water exits by osmosis causing the plant to wilt.' },
              { q:'Which correctly describes diffusion?', options:['Requires ATP','Only for water','High to low concentration, passive','Needs carrier proteins always'], answer:2, explanation:'Diffusion is the passive movement of any substance from high to low concentration — no energy needed.' }
            ]
          },
          { id:'cell_division', name:'Cell Division: Mitosis & Meiosis', readTime:'12 min', difficulty:'Core',
            content:{
              simple:'Mitosis: 1 cell → 2 IDENTICAL cells (growth/repair). Meiosis: 1 cell → 4 DIFFERENT cells (sex cells). Key difference: meiosis halves the chromosome number.',
              standard:'Mitosis: 2 diploid identical daughter cells. Stages: PMAT (Prophase, Metaphase, Anaphase, Telophase). Used for growth, repair. Meiosis: 4 haploid gametes. Two divisions (I and II). Crossing over creates genetic variation.',
              deep:'During Meiosis I, homologous chromosomes pair (bivalents) and crossing over at chiasmata exchanges genetic material. Independent assortment creates 2ⁿ combinations. Non-disjunction causes trisomy (e.g. Down syndrome, trisomy 21).'
            },
            sections:[{ title:'🔄 Mitosis vs Meiosis Comparison', text:'MITOSIS:\n• 1 division → 2 daughter cells\n• Diploid (2n) → Diploid (2n)\n• Genetically IDENTICAL\n• Growth, repair, asexual reproduction\n• Occurs in all body cells\n\nMEIOSIS:\n• 2 divisions → 4 daughter cells\n• Diploid (2n) → Haploid (n)\n• Genetically DIFFERENT\n• Produces gametes (sperm/eggs)\n• Only in reproductive organs\n\nHUMAN NUMBERS:\n• Body cells: 46 chromosomes (2n=46)\n• Gametes: 23 chromosomes (n=23)\n• After fertilisation: 46 restored' }],
            keyFact:'Meiosis is essential for sexual reproduction: (1) produces haploid gametes so fertilisation restores diploid number; (2) crossing over generates genetic variation.',
            formula:'2n = diploid number | n = haploid number | Human: 2n = 46, n = 23',
            example:'Skin cells repair a cut by mitosis — new cells are identical (46 chromosomes). Sperm cells form by meiosis — 23 chromosomes each.',
            examTip:'"Why is meiosis important?" → TWO reasons: (1) Produces haploid cells so diploid number is maintained after fertilisation; (2) Crossing over creates genetic variation.',
            questions:[
              { q:'Which type of cell division produces gametes?', options:['Mitosis','Meiosis','Binary fission','Budding'], answer:1, explanation:'Meiosis produces haploid gametes (sperm and eggs) with half the chromosome number.' },
              { q:'How many chromosomes are in a human gamete?', options:['46','92','23','44'], answer:2, explanation:'Meiosis halves the chromosome number. Human body cells: 46; gametes: 23.' },
              { q:'Mitosis produces cells that are:', options:['Haploid and different','Diploid and identical','Haploid and identical','Diploid and different'], answer:1, explanation:'Mitosis produces 2 genetically identical diploid daughter cells.' },
              { q:'Crossing over during meiosis creates:', options:['More cells','Genetic variation','Identical cells','Faster division'], answer:1, explanation:'Crossing over exchanges DNA between homologous chromosomes, creating new gene combinations.' },
              { q:'A human body cell has 46 chromosomes. After meiosis, each daughter cell has:', options:['46','23','92','12'], answer:1, explanation:'Meiosis halves the chromosome number: 46 ÷ 2 = 23 chromosomes per gamete.' }
            ]
          }
        ]},
        { name:'Nutrition & Digestion', topics:[
          { id:'photosynthesis', name:'Photosynthesis', readTime:'12 min', difficulty:'Core',
            content:{
              simple:'Plants make food using sunlight. They take CO₂ from air + water from soil, use sunlight, and produce glucose + oxygen.',
              standard:'Photosynthesis converts light energy into chemical energy (glucose). Equation: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂. Occurs in chloroplasts. Two stages: light-dependent (thylakoids) and Calvin cycle (stroma).',
              deep:'Light-dependent: photolysis of water produces O₂, H⁺, electrons. Photosystems I & II generate ATP and NADPH. Calvin cycle: CO₂ fixed by RuBisCO to RuBP → 3C compounds → glucose using ATP and NADPH.'
            },
            sections:[{ title:'☀️ Photosynthesis Summary', text:'INPUTS:\n• CO₂ — through stomata\n• H₂O — absorbed by roots\n• Light energy — absorbed by chlorophyll\n\nOUTPUTS:\n• Glucose (C₆H₁₂O₆) — stored as starch\n• Oxygen (O₂) — released through stomata\n\nLIMITING FACTORS (slow the rate):\n• Low light intensity\n• Low CO₂ concentration\n• Low temperature (enzymes slow down)\n\nTESTING FOR STARCH (photosynthesis occurred):\n• Add iodine solution\n• Blue-black = starch present ✓\n• Yellow-brown = no starch ✗' }],
            keyFact:'Chlorophyll absorbs RED and BLUE light, reflects GREEN light — that is why plants appear green.',
            formula:'6CO₂ + 6H₂O + Light energy → C₆H₁₂O₆ + 6O₂',
            example:'Variegated leaf iodine test: Green parts → blue-black (have chlorophyll, photosynthesis occurred). White/yellow parts → yellow-brown (no chlorophyll, no photosynthesis, no starch).',
            examTip:'Three limiting factors ALWAYS come up in UCE: Light intensity, CO₂ concentration, Temperature. Learn all three.',
            questions:[
              { q:'Which pigment absorbs light energy for photosynthesis?', options:['Haemoglobin','Chlorophyll','Melanin','Carotene'], answer:1, explanation:'Chlorophyll is the green pigment in chloroplasts that absorbs red and blue light for photosynthesis.' },
              { q:'A plant in darkness for 48h tested with iodine shows:', options:['Blue-black colour','Yellow-brown colour','Red colour','Purple colour'], answer:1, explanation:'No light = no photosynthesis = no starch produced. Iodine remains yellow-brown.' },
              { q:'Which gas does a plant ABSORB during photosynthesis?', options:['Oxygen','Nitrogen','Carbon dioxide','Hydrogen'], answer:2, explanation:'Plants absorb CO₂ through stomata and release O₂ as a by-product.' },
              { q:'Where does photosynthesis occur in a plant cell?', options:['Mitochondria','Ribosome','Chloroplast','Vacuole'], answer:2, explanation:'Chloroplasts are the organelles where photosynthesis takes place.' },
              { q:'Which is NOT a limiting factor of photosynthesis?', options:['Light intensity','CO₂ concentration','Temperature','Wind speed'], answer:3, explanation:'Wind speed does not directly limit the rate of photosynthesis. Light, CO₂, and temperature are the three key limiting factors.' },
              { q:'The balanced equation for photosynthesis produces how many molecules of oxygen?', options:['3','4','6','12'], answer:2, explanation:'6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Six molecules of oxygen are produced.' }
            ]
          },
          { id:'human_digestion', name:'Human Digestive System', readTime:'14 min', difficulty:'Core',
            content:{
              simple:'Digestion breaks large food molecules into small ones that can be absorbed into blood. The digestive system is a long tube from mouth to anus with organs that add enzymes to speed up breakdown.',
              standard:'Mechanical digestion: physical breaking down (teeth, stomach churning). Chemical digestion: enzymes break specific molecules. Amylase (starch→maltose), Protease (protein→amino acids), Lipase (fat→fatty acids + glycerol). Absorption occurs mainly in the small intestine via villi.',
              deep:'Villi increase surface area for absorption (microvilli = brush border further increase area). Lacteals absorb fatty acids/glycerol into lymph. Capillaries absorb glucose/amino acids into blood → portal vein → liver. Bile from liver emulsifies fats (physical, not chemical digestion). Peristalsis moves food along by smooth muscle contractions.'
            },
            sections:[
              { title:'🦷 Organs and Their Functions', text:'MOUTH: Teeth chew (mechanical). Salivary glands → amylase (breaks starch → maltose)\nOESOPHAGUS: Muscular tube; peristalsis moves food to stomach\nSTOMACH: Churns food. Produces HCl (kills bacteria, pH 2) + Pepsin (protease, breaks proteins)\nSMALL INTESTINE: Main site of digestion and absorption. Pancreatic juice (amylase, protease, lipase) + Bile (emulsifies fat). Villi absorb nutrients\nLARGE INTESTINE: Absorbs water. Undigested material → faeces\nANUS: Egestion of faeces' },
              { title:'⚗️ Key Digestive Enzymes', text:'AMYLASE:\n• Where: Saliva + Pancreas\n• Breaks: Starch → Maltose\n\nPROTEASE (Pepsin in stomach):\n• Where: Stomach + Pancreas\n• Breaks: Proteins → Amino acids\n\nLIPASE:\n• Where: Pancreas\n• Breaks: Fats → Fatty acids + Glycerol\n\nBILE:\n• Made in: Liver, stored in Gall bladder\n• Action: Emulsifies fats (NOT an enzyme!)' }
            ],
            keyFact:'Villi in the small intestine have: (1) large surface area, (2) thin walls (one cell thick), (3) rich blood supply, (4) lacteals — all adaptations for efficient absorption.',
            formula:'Starch → (amylase) → Maltose | Protein → (protease) → Amino acids | Fat → (lipase) → Fatty acids + Glycerol',
            example:'Eating a meal: Starch in bread → amylase in saliva starts digestion → more amylase in small intestine → absorbed as glucose into blood. Meat protein → pepsin in stomach → proteases in small intestine → amino acids absorbed.',
            examTip:'Bile is NOT an enzyme — it cannot be. It is a chemical that emulsifies (breaks large fat droplets into smaller ones) to increase surface area for lipase. This distinction is frequently tested.',
            questions:[
              { q:'Where does protein digestion BEGIN?', options:['Mouth','Oesophagus','Stomach','Small intestine'], answer:2, explanation:'Pepsin (a protease) in the stomach begins protein digestion. The stomach also produces HCl to activate pepsin.' },
              { q:'Which enzyme breaks down starch?', options:['Pepsin','Lipase','Amylase','Bile'], answer:2, explanation:'Amylase breaks starch into maltose. Found in saliva and pancreatic juice.' },
              { q:'Bile is produced in which organ?', options:['Pancreas','Gall bladder','Stomach','Liver'], answer:3, explanation:'Bile is produced in the LIVER and stored in the GALL BLADDER before release into the small intestine.' },
              { q:'What are the final products of fat digestion?', options:['Glucose + water','Amino acids + glycerol','Fatty acids + glycerol','Fatty acids + glucose'], answer:2, explanation:'Lipase breaks fats (triglycerides) into fatty acids and glycerol, which are absorbed by lacteals in the villi.' },
              { q:'Villi are found in which organ?', options:['Stomach','Large intestine','Oesophagus','Small intestine'], answer:3, explanation:'Villi line the wall of the small intestine, greatly increasing the surface area for absorption of digested nutrients.' }
            ]
          }
        ]},
        { name:'Respiration & Gas Exchange', topics:[
          { id:'respiration', name:'Aerobic & Anaerobic Respiration', readTime:'11 min', difficulty:'Core',
            content:{
              simple:'Respiration releases energy from glucose. Aerobic = uses oxygen, lots of energy. Anaerobic = no oxygen, less energy, produces lactic acid (animals) or ethanol (yeast).',
              standard:'Aerobic respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP. Occurs in mitochondria. Anaerobic in animals: glucose → lactic acid + 2 ATP (muscle fatigue). Anaerobic in yeast: glucose → ethanol + CO₂ + 2 ATP (fermentation). Oxygen debt: extra O₂ needed after exercise to oxidise lactic acid.',
              deep:'Aerobic: Glycolysis (cytoplasm, 2ATP net) → Pyruvate → Acetyl-CoA → Krebs cycle (mitochondrial matrix) → Electron transport chain (inner mitochondrial membrane) → 34 ATP. NADH and FADH₂ carry electrons to ETC. Chemiosmosis: H⁺ gradient drives ATP synthase.'
            },
            sections:[{ title:'⚡ Aerobic vs Anaerobic', text:'AEROBIC RESPIRATION:\n• Requires: Oxygen\n• Products: CO₂ + Water + 38 ATP\n• Location: Mitochondria\n• Energy yield: HIGH\n• Use: Normal daily activity\n• Equation: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy\n\nANAEROBIC (Animals/Muscles):\n• No oxygen needed\n• Products: Lactic acid + 2 ATP\n• Location: Cytoplasm\n• Causes: Muscle fatigue, cramps\n• Example: Sprinting\n\nANAEROBIC (Yeast/Fermentation):\n• Products: Ethanol + CO₂ + 2 ATP\n• Used in: Bread making, beer brewing' }],
            keyFact:'Aerobic respiration produces 38 ATP. Anaerobic produces only 2 ATP. Aerobic is nearly 19 times more efficient!',
            formula:'Aerobic: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP\nAnaerobic (animals): C₆H₁₂O₆ → 2C₃H₆O₃ + 2 ATP\nAnaerobic (yeast): C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + 2 ATP',
            example:'Sprinting 100m: muscles need energy faster than O₂ can be supplied → anaerobic respiration → lactic acid builds up → burning feeling in muscles → "oxygen debt" after race.',
            examTip:'Key distinction: RESPIRATION is not breathing — it is the chemical process of releasing energy from glucose inside cells. Breathing = ventilation = moving air in/out of lungs.',
            questions:[
              { q:'What is the final product of anaerobic respiration in human muscles?', options:['Ethanol','Carbon dioxide','Lactic acid','Glucose'], answer:2, explanation:'In human muscles without oxygen: glucose → lactic acid + 2 ATP. Lactic acid causes muscle fatigue.' },
              { q:'How many ATP molecules does aerobic respiration produce?', options:['2','4','18','38'], answer:3, explanation:'Aerobic respiration produces approximately 38 ATP per glucose molecule — much more than anaerobic (2 ATP).' },
              { q:'Where does aerobic respiration occur in the cell?', options:['Nucleus','Ribosome','Mitochondria','Chloroplast'], answer:2, explanation:'Aerobic respiration occurs in the mitochondria, specifically in the matrix (Krebs cycle) and inner membrane (ETC).' },
              { q:'Yeast produces which products during anaerobic respiration?', options:['Lactic acid + water','Ethanol + CO₂','CO₂ + water','Glucose + oxygen'], answer:1, explanation:'Yeast fermentation: glucose → ethanol + CO₂ + 2 ATP. Used in bread making and brewing.' },
              { q:'After vigorous exercise, a person continues to breathe heavily. This is because:', options:['They enjoy breathing','Oxygen debt must be repaid','Lactic acid must be made','CO₂ needs to be stored'], answer:1, explanation:'Oxygen debt: extra oxygen is needed after exercise to oxidise the lactic acid that built up during anaerobic respiration.' }
            ]
          }
        ]},
        { name:'Ecology & Environment', topics:[
          { id:'ecology', name:'Ecosystems, Food Chains & Webs', readTime:'11 min', difficulty:'Foundation',
            content:{
              simple:'An ecosystem = all living things + their environment. Food chain: shows who eats who. Energy flows from Sun → Plants → Herbivores → Carnivores. Only 10% of energy passes to the next level.',
              standard:'Ecosystem components: biotic (living) and abiotic (non-living). Producers (plants) → Primary consumers (herbivores) → Secondary consumers (carnivores) → Tertiary consumers. Decomposers recycle nutrients. Energy transfer is ~10% efficient at each trophic level. Pyramids: of numbers, biomass, energy.',
              deep:'Energy losses at each trophic level: heat (respiration), excretion, indigestible material. Bioaccumulation: toxins (e.g. DDT) concentrate at higher trophic levels. Nitrogen cycle: nitrogen fixation (Rhizobium), nitrification, denitrification, decomposition. Carbon cycle: photosynthesis (CO₂ removed), respiration/combustion (CO₂ released).'
            },
            sections:[{ title:'🌿 Food Chain & Energy Flow', text:'FOOD CHAIN EXAMPLE:\nGrass → Grasshopper → Frog → Snake → Eagle\n(Producer) (1°Consumer) (2°Consumer) (3°Consumer) (4°Consumer)\n\nENERGY FLOW RULES:\n• Energy enters via PHOTOSYNTHESIS (Sun → Producers)\n• Only ~10% of energy passes to the next level\n• 90% lost as heat (respiration), excretion, indigestible parts\n• This is why food chains rarely exceed 5 levels\n\nPYRAMIDS:\n• Pyramid of numbers — number of organisms at each level\n• Pyramid of biomass — dry mass at each level (always a true pyramid)\n• Pyramid of energy — always a true pyramid' }],
            keyFact:'Only 10% of energy is transferred between trophic levels. This is why there are more plants than herbivores, and more herbivores than carnivores.',
            formula:'Energy efficiency = (Energy at next level ÷ Energy at current level) × 100%',
            example:'Grassland food web: Grass has 100,000 kJ. Zebra (eats grass) gets 10,000 kJ. Lion (eats zebra) gets 1,000 kJ. Eagle (eats lion) gets only 100 kJ.',
            examTip:'Pyramid of BIOMASS is always a true pyramid shape (wider at bottom). Pyramid of NUMBERS can be inverted (e.g. one oak tree → many caterpillars → few birds).',
            questions:[
              { q:'What is the original source of energy in most food chains?', options:['Wind','The Sun','Water','Soil'], answer:1, explanation:'The Sun provides light energy that plants convert to chemical energy through photosynthesis.' },
              { q:'Approximately what percentage of energy is transferred between trophic levels?', options:['1%','10%','50%','90%'], answer:1, explanation:'Only about 10% of energy is transferred to the next trophic level. 90% is lost as heat, excretion, and indigestible matter.' },
              { q:'What is the role of decomposers in an ecosystem?', options:['Produce food','Hunt prey','Break down dead organisms and recycle nutrients','Photosynthesize'], answer:2, explanation:'Decomposers (bacteria and fungi) break down dead organisms, releasing nutrients back into the soil for plants to use.' },
              { q:'A food chain ALWAYS begins with:', options:['An animal','A decomposer','A producer (plant)','A carnivore'], answer:2, explanation:'Food chains always begin with a producer (usually a green plant) that captures energy from sunlight.' }
            ]
          }
        ]}
      ]
    },
    // ===================== MATHEMATICS =====================
    { id:'mathematics', name:'Mathematics', icon:'📐', color:'#1a4a6b', colorPale:'#e4eef5', free:true, topicCount:38,
      units:[
        { name:'Algebra', topics:[
          { id:'quadratic_equations', name:'Quadratic Equations', readTime:'15 min', difficulty:'Core',
            content:{
              simple:'A quadratic has x² in it. Standard form: ax² + bx + c = 0. Three methods: (1) Factorise, (2) Complete the square, (3) Quadratic formula. The formula ALWAYS works.',
              standard:'Quadratic equation: ax² + bx + c = 0. Methods: factorisation, completing the square, quadratic formula: x = (-b ± √(b²-4ac)) / 2a. Discriminant b²-4ac determines the nature of roots.',
              deep:'Discriminant Δ = b²-4ac: Δ>0 → two distinct real roots; Δ=0 → one repeated root; Δ<0 → no real roots. Sum of roots = -b/a, product = c/a (Vieta\'s formulas). Completing the square reveals vertex form f(x) = a(x-h)² + k.'
            },
            sections:[
              { title:'📝 Three Solution Methods', text:'METHOD 1 — FACTORISATION:\nx² + 5x + 6 = 0\nFind two numbers: multiply to 6, add to 5 → (2 and 3)\n(x + 2)(x + 3) = 0\nx = -2 or x = -3\n\nMETHOD 2 — QUADRATIC FORMULA (always works):\nx = (-b ± √(b² - 4ac)) / 2a\nIdentify a, b, c then substitute\n\nMETHOD 3 — COMPLETING THE SQUARE:\nRewrite ax² + bx + c in form a(x+p)² + q\nUseful for finding vertex of a parabola' },
              { title:'🎯 Worked Formula Example', text:'Solve: 2x² - 5x - 3 = 0\nStep 1: a=2, b=-5, c=-3\nStep 2: Discriminant = (-5)² - 4(2)(-3) = 25+24 = 49\nStep 3: √49 = 7\nStep 4: x = (5 ± 7) / 4\nx = (5+7)/4 = 3  OR  x = (5-7)/4 = -½\nANSWER: x = 3 or x = -½\nCHECK: 2(9)-5(3)-3 = 18-15-3 = 0 ✓' }
            ],
            keyFact:'DISCRIMINANT: b²-4ac > 0 → 2 real roots | = 0 → 1 repeated root | < 0 → no real roots.',
            formula:'x = (-b ± √(b² - 4ac)) / 2a   |   Discriminant = b² - 4ac',
            example:'Ball thrown up: h = -5t² + 20t + 1. When does it hit ground (h=0)? Using formula: t ≈ 4.05 seconds.',
            examTip:'ALWAYS show full working. Write a=, b=, c= first. Many marks are for correct method even if arithmetic is wrong.',
            questions:[
              { q:'Solve x² - 7x + 12 = 0', options:['x=3 and x=4','x=-3 and x=-4','x=6 and x=2','x=1 and x=12'], answer:0, explanation:'(x-3)(x-4)=0. x=3 or x=4. Check: 3×4=12 ✓, 3+4=7 ✓' },
              { q:'For 3x² + 6x + 3 = 0, the discriminant equals:', options:['36','0','72','-36'], answer:1, explanation:'b²-4ac = 36 - 4(3)(3) = 36-36 = 0. One repeated root.' },
              { q:'Which quadratic has roots x=2 and x=-5?', options:['x²+3x-10=0','x²-3x-10=0','x²+3x+10=0','x²-7x+10=0'], answer:0, explanation:'Sum=-3=-b/a; Product=-10=c/a. So x²+3x-10=0.' },
              { q:'Solve: x² - 5x + 6 = 0 by factorisation', options:['x=2,x=3','x=-2,x=-3','x=1,x=6','x=-1,x=-6'], answer:0, explanation:'(x-2)(x-3)=0. x=2 or x=3.' },
              { q:'The discriminant of 2x² - 4x + 5 = 0 is:', options:['56','-24','24','-56'], answer:1, explanation:'b²-4ac = (-4)²-4(2)(5) = 16-40 = -24. Since Δ<0, no real roots.' },
              { q:'If one root of x² + bx + 12 = 0 is x = 3, find b.', options:['-7','7','-4','4'], answer:0, explanation:'If x=3 is a root: 9+3b+12=0 → 3b=-21 → b=-7.' }
            ]
          },
          { id:'simultaneous_equations', name:'Simultaneous Equations', readTime:'12 min', difficulty:'Foundation',
            content:{
              simple:'Two equations, two unknowns. Solve both at the same time. Methods: elimination (cancel one variable) or substitution (replace one with the other).',
              standard:'Linear simultaneous: elimination (multiply to create equal coefficients) or substitution (express y in terms of x, substitute). One linear + one quadratic: always substitute the linear into the quadratic.',
              deep:'Geometrically: intersecting lines = unique solution. Parallel lines = no solution. Identical lines = infinite solutions. Cramer\'s rule uses determinants for systematic solution.'
            },
            sections:[{ title:'⚡ Elimination & Substitution Methods', text:'SUBSTITUTION EXAMPLE:\n3x + 2y = 16 ... (1)\nx - y = 2  ... (2)\nFrom (2): x = y + 2\nSub into (1): 3(y+2) + 2y = 16\n3y+6+2y = 16 → 5y = 10 → y = 2\nThen x = 2+2 = 4\nCHECK: 3(4)+2(2)=16 ✓ and 4-2=2 ✓\n\nELIMINATION EXAMPLE:\n2x + 3y = 12 ... (1)\n4x - 3y = 6  ... (2)\nAdd (1)+(2): 6x = 18 → x = 3\nSub: 2(3)+3y=12 → 3y=6 → y=2' }],
            keyFact:'ALWAYS substitute final values back into BOTH original equations to verify. Prevents losing marks to arithmetic errors.',
            formula:'Elimination: multiply equations to match coefficients, then add/subtract to eliminate one variable.',
            example:'Pens cost 500/=, notebooks cost 1500/=. Maria: 3 pens + 2 notebooks = 4500/=. John: 1 pen + 3 notebooks = 5000/=. Set up: 3p+2n=4500, p+3n=5000. Solve to get p=500, n=1500.',
            examTip:'When one equation is linear and one is quadratic, ALWAYS substitute the linear into the quadratic — never the other way.',
            questions:[
              { q:'Solve: x+y=10 and x-y=4. Value of x is:', options:['3','5','7','8'], answer:2, explanation:'Adding both: 2x=14, x=7. Then 7+y=10, y=3. Check: 7-3=4 ✓' },
              { q:'If 2x+y=8 and y=3x-2, find x.', options:['1','2','3','4'], answer:1, explanation:'Substitute y: 2x+(3x-2)=8 → 5x=10 → x=2.' },
              { q:'Solve: 3x+2y=16 and x-y=2. Find y.', options:['1','2','3','4'], answer:1, explanation:'From x-y=2: x=y+2. Sub: 3(y+2)+2y=16 → 5y=10 → y=2.' },
              { q:'Two numbers sum to 20 and differ by 4. The larger number is:', options:['8','10','12','14'], answer:2, explanation:'x+y=20 and x-y=4. Adding: 2x=24, x=12. y=8.' }
            ]
          },
          { id:'linear_graphs', name:'Linear Graphs & Straight Lines', readTime:'10 min', difficulty:'Foundation',
            content:{
              simple:'A straight line has the equation y = mx + c. m = gradient (steepness). c = y-intercept (where line crosses y-axis). Gradient = rise ÷ run = change in y ÷ change in x.',
              standard:'y = mx + c: m is gradient (positive = slopes up, negative = slopes down), c is y-intercept. Gradient = (y₂-y₁)/(x₂-x₁). Parallel lines have equal gradients. Perpendicular lines: m₁ × m₂ = -1.',
              deep:'General form: ax + by + c = 0. Distance between two points: d = √[(x₂-x₁)² + (y₂-y₁)²]. Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2). Equation given point (x₁,y₁) and gradient m: y-y₁ = m(x-x₁).'
            },
            sections:[{ title:'📈 Key Formulas for Straight Lines', text:'GRADIENT:\nm = (y₂ - y₁) / (x₂ - x₁)\n\nEQUATION (given m and y-intercept c):\ny = mx + c\n\nEQUATION (given point and gradient):\ny - y₁ = m(x - x₁)\n\nPARALLEL LINES: same gradient (m₁ = m₂)\nPERPENDICULAR LINES: m₁ × m₂ = -1\n\nDISTANCE FORMULA:\nd = √[(x₂-x₁)² + (y₂-y₁)²]\n\nMIDPOINT:\nM = ((x₁+x₂)/2, (y₁+y₂)/2)' }],
            keyFact:'For perpendicular lines: gradients multiply to give -1. So if one line has gradient 2, the perpendicular has gradient -½.',
            formula:'y = mx + c  |  m = (y₂-y₁)/(x₂-x₁)  |  y - y₁ = m(x - x₁)',
            example:'Points A(1,3) and B(4,9). Gradient = (9-3)/(4-1) = 6/3 = 2. Equation: y-3=2(x-1) → y=2x+1.',
            examTip:'When finding a line equation: Step 1 find gradient, Step 2 substitute one point to find c (or use point-slope form). Always check by substituting both points.',
            questions:[
              { q:'Find the gradient of the line through (2,4) and (6,12).', options:['1','2','3','4'], answer:1, explanation:'m = (12-4)/(6-2) = 8/4 = 2.' },
              { q:'A line has equation y = 3x - 5. Its y-intercept is:', options:['3','-5','5','-3'], answer:1, explanation:'In y=mx+c, c is the y-intercept. Here c = -5.' },
              { q:'Two parallel lines have gradients:', options:['That multiply to -1','That are equal','That sum to 0','That are reciprocals'], answer:1, explanation:'Parallel lines never meet and have equal gradients.' },
              { q:'The gradient of a line perpendicular to y=2x+1 is:', options:['2','-2','½','-½'], answer:3, explanation:'Perpendicular: m₁×m₂=-1. So m₂ = -1/2 = -½.' }
            ]
          }
        ]},
        { name:'Geometry & Mensuration', topics:[
          { id:'circle_theorems', name:'Circle Theorems', readTime:'14 min', difficulty:'Advanced',
            content:{
              simple:'Circle theorems are rules about angles inside circles. There are 7 main rules. Know them all and you can find any missing angle without measuring.',
              standard:'The 7 circle theorems: (1) Angle at centre = 2× angle at circumference (same arc); (2) Angles in same segment are equal; (3) Angle in semicircle = 90°; (4) Opposite angles of cyclic quadrilateral = 180°; (5) Tangent-radius = 90°; (6) Two tangents from external point are equal; (7) Alternate segment theorem.',
              deep:'Proofs use isosceles triangles formed by equal radii. Power of a point: PA·PB = PC·PD for chords through P. Ptolemy\'s theorem for cyclic quadrilaterals: AC·BD = AB·CD + AD·BC.'
            },
            sections:[{ title:'⭕ All 7 Circle Theorems', text:'1. ANGLE AT CENTRE\nAngle at centre = TWICE angle at circumference (same arc)\n\n2. SAME SEGMENT\nAngles in same segment are EQUAL\n\n3. SEMICIRCLE\nAngle in a semicircle = EXACTLY 90°\n\n4. CYCLIC QUADRILATERAL\nOpposite angles ADD to 180°\n\n5. TANGENT-RADIUS\nTangent meets radius at 90°\n\n6. TWO TANGENTS\nFrom same external point: EQUAL in length\n\n7. ALTERNATE SEGMENT\nAngle between tangent and chord = angle in the alternate segment' }],
            keyFact:'Theorem 3 (semicircle = 90°) is the most tested. If you see a diameter and a point on the circumference — that angle is ALWAYS 90°. No exceptions.',
            formula:'Circumference = 2πr = πd   |   Area = πr²',
            example:'Angle AOB at centre = 116°. Point C on circumference. Angle ACB = 116° ÷ 2 = 58° (by Theorem 1).',
            examTip:'ALWAYS state which theorem you are using. Write "By the angle at centre theorem" or "Opposite angles of a cyclic quadrilateral sum to 180°". Without naming the theorem you lose method marks.',
            questions:[
              { q:'Angle at centre = 80°. Angle at circumference (same arc)?', options:['160°','80°','40°','20°'], answer:2, explanation:'Angle at circumference = ½ × angle at centre = ½ × 80° = 40°.' },
              { q:'ABCD is a cyclic quadrilateral. Angle A = 75°. Find angle C.', options:['75°','105°','285°','150°'], answer:1, explanation:'Opposite angles sum to 180°. Angle C = 180°-75° = 105°.' },
              { q:'A point on a semicircle subtends an angle of:', options:['45°','60°','90°','180°'], answer:2, explanation:'The angle in a semicircle is always 90° (Theorem 3).' },
              { q:'Two tangents are drawn from point P to a circle. They are:', options:['Perpendicular to each other','Equal in length','Parallel','Unequal in length'], answer:1, explanation:'Two tangents from the same external point to a circle are always equal in length.' }
            ]
          },
          { id:'mensuration', name:'Areas & Volumes', readTime:'13 min', difficulty:'Core',
            content:{
              simple:'Area = space inside a 2D shape. Volume = space inside a 3D shape. Learn the key formulas for rectangles, triangles, circles, cylinders, and prisms.',
              standard:'Areas: rectangle (lw), triangle (½bh), trapezium (½(a+b)h), circle (πr²), sector (θ/360 × πr²). Volumes: cuboid (lwh), cylinder (πr²h), prism (cross-section area × length), cone (⅓πr²h), sphere (⁴⁄₃πr³). Surface areas for 3D shapes.',
              deep:'Composite shapes: add/subtract standard shapes. Arc length = θ/360 × 2πr. Frustum volume = ⅓πh(R² + Rr + r²). Similar shapes: if linear scale factor k, area scale = k², volume scale = k³.'
            },
            sections:[{ title:'📐 Key Formulas', text:'2D AREAS:\n• Rectangle: A = l × w\n• Triangle: A = ½bh\n• Trapezium: A = ½(a+b)h\n• Circle: A = πr²\n• Sector: A = (θ/360) × πr²\n• Parallelogram: A = bh\n\n3D VOLUMES:\n• Cuboid: V = lwh\n• Cylinder: V = πr²h\n• Prism: V = cross-section area × length\n• Cone: V = ⅓πr²h\n• Sphere: V = ⁴⁄₃πr³\n\nSURFACE AREAS:\n• Cylinder: 2πrh + 2πr² (curved + 2 circles)\n• Cone: πrl + πr² (curved + base, l = slant height)' }],
            keyFact:'For similar shapes: if linear scale factor = k, then area scale factor = k², and volume scale factor = k³.',
            formula:'Circle: A = πr², C = 2πr | Cylinder: V = πr²h | Cone: V = ⅓πr²h | Sphere: V = ⁴⁄₃πr³',
            example:'Cylinder: radius 3 cm, height 10 cm. Volume = π×3²×10 = 90π ≈ 282.7 cm³. Curved surface area = 2π×3×10 = 60π ≈ 188.5 cm².',
            examTip:'Leave answers in terms of π unless asked to calculate. Use π = 3.142 or 22/7 as instructed. Always write UNITS (cm², m³ etc.) — losing marks for missing units is avoidable.',
            questions:[
              { q:'Area of a circle with radius 7 cm (π = 22/7):', options:['44 cm²','88 cm²','154 cm²','22 cm²'], answer:2, explanation:'A = πr² = (22/7) × 7 × 7 = 22 × 7 = 154 cm².' },
              { q:'Volume of a cylinder: radius 5 cm, height 8 cm:', options:['40π cm³','200π cm³','80π cm³','25π cm³'], answer:1, explanation:'V = πr²h = π × 25 × 8 = 200π cm³.' },
              { q:'Area of a trapezium with parallel sides 6 cm and 10 cm, height 4 cm:', options:['32 cm²','24 cm²','40 cm²','16 cm²'], answer:0, explanation:'A = ½(a+b)h = ½ × (6+10) × 4 = ½ × 64 = 32 cm².' },
              { q:'Volume of a cone: radius 3 cm, height 4 cm:', options:['12π cm³','36π cm³','9π cm³','4π cm³'], answer:0, explanation:'V = ⅓πr²h = ⅓ × π × 9 × 4 = 12π cm³.' }
            ]
          }
        ]},
        { name:'Statistics & Probability', topics:[
          { id:'statistics', name:'Statistics: Mean, Median, Mode & Range', readTime:'10 min', difficulty:'Foundation',
            content:{
              simple:'Mean = average (add all, divide by how many). Median = middle value when in order. Mode = most common value. Range = largest minus smallest.',
              standard:'Mean: Σx/n. Median: middle value of ordered data (odd n: middle; even n: average of two middle values). Mode: most frequent value. Range: max - min. Interquartile range (IQR) = Q3 - Q1. Standard deviation measures spread from mean.',
              deep:'For grouped data: mean = Σ(fx)/Σf using midpoints. Median from cumulative frequency curve at n/2. Quartiles at n/4 and 3n/4. Variance = Σ(x-x̄)²/n. Standard deviation = √variance. Normal distribution: mean = median = mode; 68% within 1σ, 95% within 2σ.'
            },
            sections:[{ title:'📊 The Four Averages', text:'MEAN:\n• Add all values, divide by number of values\n• Mean = Σx / n\n• Affected by extreme values (outliers)\n• Best for: symmetrical data\n\nMEDIAN:\n• Middle value when data is in ORDER\n• Odd values: the single middle value\n• Even values: average of the two middle values\n• Not affected by outliers\n• Best for: skewed data\n\nMODE:\n• Most FREQUENT (common) value\n• Can have 0, 1, or more modes\n• Only average that works for non-numerical data\n\nRANGE:\n• Range = Maximum - Minimum\n• Measures spread (not an average)' }],
            keyFact:'When data has outliers (extreme values), use the MEDIAN — it is not distorted by outliers. Mean is best when data is evenly spread.',
            formula:'Mean = Σx/n | Range = Max - Min | IQR = Q3 - Q1',
            example:'Data: 3, 7, 2, 8, 7, 5, 7, 1. Order: 1, 2, 3, 5, 7, 7, 7, 8. Mean=(3+7+2+8+7+5+7+1)/8=40/8=5. Median=(5+7)/2=6. Mode=7. Range=8-1=7.',
            examTip:'For median with even number of values: average the TWO middle values. For odd: the single middle value. Always sort data in ASCENDING ORDER first.',
            questions:[
              { q:'Data: 4, 7, 2, 9, 3, 7, 5. The median is:', options:['5','7','4.5','5.3'], answer:0, explanation:'Ordered: 2,3,4,5,7,7,9. Middle value (4th of 7) = 5.' },
              { q:'Data: 3, 5, 7, 9, 11, 13. The median is:', options:['7','8','9','10'], answer:1, explanation:'Even count (6 values). Two middle values: 7 and 9. Median = (7+9)/2 = 8.' },
              { q:'Which measure of average is LEAST affected by outliers?', options:['Mean','Median','Mode','Range'], answer:1, explanation:'The median is not affected by extreme values (outliers) since it only considers the middle value(s).' },
              { q:'Data: 2, 4, 4, 6, 8. The mean is:', options:['4','4.8','5','6'], answer:1, explanation:'Mean = (2+4+4+6+8)/5 = 24/5 = 4.8.' }
            ]
          }
        ]}
      ]
    },
    // ===================== CHEMISTRY =====================
    { id:'chemistry', name:'Chemistry', icon:'⚗️', color:'#6b3d1a', colorPale:'#f5ede4', free:false, topicCount:32,
      units:[
        { name:'Atomic Structure', topics:[
          { id:'atomic_structure', name:'Atomic Structure & Periodic Table', readTime:'10 min', difficulty:'Foundation',
            content:{
              simple:'An atom has a nucleus (protons + neutrons) with electrons orbiting in shells. Protons = atomic number. Electrons determine chemical behaviour.',
              standard:'Protons (+1, mass 1) + Neutrons (0, mass 1) in nucleus; Electrons (-1, negligible mass) in shells. Atomic number Z = protons. Mass number A = protons + neutrons. Isotopes: same element, different neutrons.',
              deep:'Quantum model: electrons in orbitals (s,p,d,f). Aufbau principle fills lowest energy first. Hund\'s rule: half-fill before doubling. Pauli exclusion: max 2 electrons per orbital. Effective nuclear charge explains periodic trends.'
            },
            sections:[{ title:'⚛️ Inside the Atom', text:'PARTICLES:\n• Proton: charge +1, mass 1 — in NUCLEUS\n• Neutron: charge 0, mass 1 — in NUCLEUS\n• Electron: charge -1, negligible — in SHELLS\n\nKEY RULES:\n• Atomic number = number of protons\n• Neutral atom: protons = electrons\n• Mass number = protons + neutrons\n• Neutrons = mass number - atomic number\n\nELECTRON SHELLS:\n• Shell 1: max 2 electrons\n• Shell 2: max 8 electrons\n• Shell 3: max 8 electrons (at this level)\n\nEXAMPLE: Sodium (Na), Z=11\n→ 11 protons, 11 electrons\n→ Configuration: 2, 8, 1' }],
            keyFact:'Isotopes: same protons (same element), different neutrons (different mass). SAME chemical properties, DIFFERENT physical properties.',
            formula:'A = Z + N  |  RAM = Σ(mass × %abundance) / 100',
            example:'Chlorine isotopes: ³⁵Cl (75%) and ³⁷Cl (25%). RAM = (35×75 + 37×25)/100 = 35.5. That\'s why chlorine\'s RAM on the periodic table is 35.5!',
            examTip:'ISOTOPE RAM TRICK: RAM = (m₁×%₁ + m₂×%₂) / 100. Always divide by 100. Do NOT divide by number of isotopes.',
            questions:[
              { q:'Atomic number 17, mass number 35. Number of neutrons:', options:['17','18','35','52'], answer:1, explanation:'Neutrons = 35-17 = 18. Element is Chlorine.' },
              { q:'Same element, different neutrons = ?', options:['Allotropes','Isomers','Isotopes','Ions'], answer:2, explanation:'Isotopes: same atomic number (same element), different mass numbers (different neutrons).' },
              { q:'Electronic config 2,8,6 is in which group?', options:['Group II','Group IV','Group VI','Group VIII'], answer:2, explanation:'Outer shell electrons = 6 → Group VI (e.g. Sulphur, Oxygen).' },
              { q:'In a neutral atom, the number of protons equals the number of:', options:['Neutrons','Electrons','Nucleons','Ions'], answer:1, explanation:'A neutral atom has no net charge: protons (+) = electrons (-) in number.' },
              { q:'Two isotopes of carbon: ¹²C (98%) and ¹³C (2%). Calculate RAM:', options:['12','12.02','13','12.5'], answer:1, explanation:'RAM = (12×98 + 13×2)/100 = (1176+26)/100 = 1202/100 = 12.02.' },
              { q:'An atom has 11 protons and 12 neutrons. Its mass number is:', options:['1','11','12','23'], answer:3, explanation:'Mass number = protons + neutrons = 11 + 12 = 23. This is sodium-23.' }
            ]
          }
        ]},
        { name:'Chemical Bonding', topics:[
          { id:'bonding', name:'Ionic, Covalent & Metallic Bonding', readTime:'13 min', difficulty:'Core',
            content:{
              simple:'Ionic bond: metal gives electrons to non-metal → both get full shells. Covalent bond: two non-metals SHARE electrons. Metallic bond: sea of electrons holds metal ions together.',
              standard:'Ionic: transfer of electrons; metal → cation (+), non-metal → anion (-); forms giant ionic lattice; high melting point; conducts when dissolved/molten. Covalent: sharing electrons; simple molecular or giant covalent; low MP (simple) or very high MP (giant). Metallic: delocalised electron sea; conducts electricity.',
              deep:'Electronegativity difference determines bond type: >1.7 ionic, <0.5 pure covalent, 0.5-1.7 polar covalent. Giant ionic lattice: strong electrostatic forces in all directions. Dot-and-cross diagrams show electron distribution. VSEPR theory predicts molecular shapes from electron pair repulsion.'
            },
            sections:[
              { title:'🔗 Three Types of Bonding', text:'IONIC BONDING:\n• Metal → Non-metal\n• Electron TRANSFER\n• Forms ions (+ and -)\n• Giant ionic lattice\n• High melting point\n• Conducts when molten or dissolved\n• Example: NaCl (Na⁺ + Cl⁻)\n\nCOVALENT BONDING:\n• Non-metal → Non-metal\n• Electron SHARING\n• Simple molecules: low MP, don\'t conduct\n• Giant covalent (e.g. diamond): very high MP\n• Example: H₂O, CO₂, CH₄\n\nMETALLIC BONDING:\n• Metal atoms only\n• "Sea" of delocalised electrons\n• Good conductor of heat and electricity\n• Malleable and ductile\n• Example: Copper, Iron, Gold' },
              { title:'📊 Properties Comparison', text:'IONIC: high MP/BP, brittle, conducts (molten/dissolved), soluble in water\nCOVALENT (simple): low MP/BP, does not conduct, may be soluble or insoluble\nCOVALENT (giant): very high MP (diamond), extremely hard, does not conduct (except graphite)\nMETALLIC: high MP, conducts (solid and liquid), malleable, shiny' }
            ],
            keyFact:'Ionic compounds conduct electricity when MOLTEN or DISSOLVED (free ions can move) but NOT when solid (ions are fixed in lattice).',
            formula:'Ionic: Metal + Non-metal → Salt | Covalent: shared electron pairs = bonds | Single bond = 2e⁻ shared',
            example:'NaCl formation: Na (2,8,1) loses 1 electron → Na⁺ (2,8). Cl (2,8,7) gains 1 electron → Cl⁻ (2,8,8). Both now have full outer shells. Strong electrostatic attraction between Na⁺ and Cl⁻.',
            examTip:'Dot-and-cross diagrams: show outer shell electrons only. Put shared pairs BETWEEN atoms. Each shared pair = ONE bond. Lone pairs stay on their own atom.',
            questions:[
              { q:'Which type of bonding involves electron TRANSFER?', options:['Covalent','Ionic','Metallic','Hydrogen'], answer:1, explanation:'Ionic bonding involves transfer of electrons from metal to non-metal, forming ions.' },
              { q:'Which compound is formed by COVALENT bonding?', options:['NaCl','MgO','H₂O','CaCl₂'], answer:2, explanation:'H₂O (water): two non-metals (H and O) share electrons. All others are ionic (metal + non-metal).' },
              { q:'Ionic compounds DO NOT conduct electricity when:', options:['Molten','Dissolved in water','In solid form','None of these'], answer:2, explanation:'In solid form, ions are fixed in the lattice and cannot move. Conduction requires free-moving ions.' },
              { q:'Metallic bonding is best described as:', options:['Transfer of electrons','Sharing of electrons','A sea of delocalised electrons holding positive ions','Covalent bonds between metal atoms'], answer:2, explanation:'Metallic bonding: positive metal ions are held together by a sea of delocalised (free-moving) electrons.' }
            ]
          }
        ]},
        { name:'Chemical Reactions', topics:[
          { id:'acids_bases', name:'Acids, Bases & Salts', readTime:'12 min', difficulty:'Core',
            content:{
              simple:'Acids: pH < 7, sour taste, turns blue litmus red. Bases: pH > 7, turns red litmus blue. Salt + water is formed when acid meets base (neutralisation). pH 7 = neutral.',
              standard:'Acids: release H⁺ ions in solution; strong acids fully ionise (HCl, H₂SO₄, HNO₃); weak acids partially ionise (CH₃COOH). Bases: accept H⁺; alkalis are soluble bases (NaOH, KOH). Neutralisation: acid + base → salt + water. Salt preparation: titration, crystallisation.',
              deep:'Brønsted-Lowry: acid = proton donor, base = proton acceptor. Lewis: acid = electron pair acceptor. pH = -log[H⁺]. Strong acid: [H⁺] high → low pH. Buffer solutions resist pH change. Kw = [H⁺][OH⁻] = 10⁻¹⁴ at 25°C.'
            },
            sections:[{ title:'⚗️ Acids & Bases Summary', text:'ACIDS:\n• pH 0-6\n• Contain H⁺ ions\n• Blue litmus → red\n• Examples: HCl, H₂SO₄, HNO₃, CH₃COOH\n• Taste sour (e.g. lemon juice, vinegar)\n\nBASES (ALKALIS are soluble bases):\n• pH 8-14\n• Contain OH⁻ ions\n• Red litmus → blue\n• Examples: NaOH, KOH, NH₃, Na₂CO₃\n• Feel soapy\n\nNEUTRAL: pH = 7 (pure water)\n\nNEUTRALISATION:\nAcid + Base → Salt + Water\nHCl + NaOH → NaCl + H₂O\nH₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O' }],
            keyFact:'Neutralisation ALWAYS produces a salt + water. The name of the salt comes from the ACID: HCl → chloride, H₂SO₄ → sulphate, HNO₃ → nitrate, H₃PO₄ → phosphate.',
            formula:'Acid + Base → Salt + Water | Acid + Metal → Salt + Hydrogen | Acid + Carbonate → Salt + Water + CO₂',
            example:'Indigestion (stomach too acidic - excess HCl). Antacid contains MgO or Mg(OH)₂. MgO + 2HCl → MgCl₂ + H₂O. Neutralisation reduces stomach acid pain.',
            examTip:'Name the salt: (acid name) + (metal from base). HCl gives chloride salts. H₂SO₄ gives sulphate salts. HNO₃ gives nitrate salts. H₂CO₃ gives carbonate salts.',
            questions:[
              { q:'A solution has pH = 2. It is:', options:['Neutral','Weakly acidic','Strongly acidic','Alkaline'], answer:2, explanation:'pH 0-6 is acidic. pH 2 is strongly acidic (low pH = high H⁺ concentration).' },
              { q:'What products form when HCl reacts with NaOH?', options:['NaCl + H₂','NaCl + H₂O','NaCl + CO₂','NaOH + HCl'], answer:1, explanation:'Acid + Base → Salt + Water. HCl + NaOH → NaCl + H₂O (neutralisation).' },
              { q:'Which indicator turns RED in acid?', options:['Methyl orange (it turns yellow)','Litmus (it turns red)','Phenolphthalein','Universal indicator (it turns blue)'], answer:1, explanation:'Litmus turns RED in acid and BLUE in alkali. It is a natural dye extracted from lichens.' },
              { q:'What salt is formed when sulphuric acid reacts with potassium hydroxide?', options:['Potassium chloride','Potassium nitrate','Potassium sulphate','Potassium carbonate'], answer:2, explanation:'H₂SO₄ produces sulphate salts. H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O. Salt = potassium sulphate.' }
            ]
          }
        ]}
      ]
    },
    // ===================== PHYSICS =====================
    { id:'physics', name:'Physics', icon:'⚡', color:'#4b1a6b', colorPale:'#f0e4f5', free:false, topicCount:30,
      units:[
        { name:'Mechanics', topics:[
          { id:'newtons_laws', name:"Newton's Laws of Motion", readTime:'11 min', difficulty:'Core',
            content:{
              simple:"Newton's 3 laws: (1) Things stay still/moving unless a force acts. (2) F = ma. (3) Every action has equal and opposite reaction on a DIFFERENT object.",
              standard:"1st Law (Inertia): body stays at rest/uniform motion unless resultant force acts. 2nd Law: F = ma. 3rd Law: every action force has equal, opposite reaction force on a DIFFERENT body.",
              deep:"Full 2nd law: F = dp/dt. Impulse-momentum: Ft = Δ(mv). Action-reaction pairs are simultaneous and cannot cancel — they act on different objects. Non-inertial frames require pseudo-forces."
            },
            sections:[{ title:"🚀 Three Laws Explained", text:"LAW 1 — INERTIA:\n'At rest stays at rest; in motion stays in motion — unless unbalanced force acts'\n• Passengers jerk forward when car brakes (body wants to keep moving)\n• Tablecloth trick: pull fast, plates stay (inertia)\n\nLAW 2 — F = ma:\n'Resultant force = mass × acceleration'\n• Double force → double acceleration\n• Double mass → half acceleration\n• Example: Heavy lorry needs more force than car for same acceleration\n\nLAW 3 — ACTION-REACTION:\n'Equal and opposite reaction on a DIFFERENT object'\n• Rocket: gas expelled backwards (action) → rocket moves forward (reaction)\n• You push floor down (action) → floor pushes you up (reaction)\n• KEY: Forces act on DIFFERENT objects — they cannot cancel!" }],
            keyFact:"3rd Law pairs ALWAYS act on DIFFERENT objects. Book on table: book pushes DOWN on table (action) → table pushes UP on book (reaction). They CANNOT cancel!",
            formula:'F = ma  |  W = mg  |  p = mv  |  Impulse = Ft = Δ(mv)',
            example:'1200 kg car: 0 to 20 m/s in 8 seconds. a = 20/8 = 2.5 m/s². F = 1200 × 2.5 = 3000 N net force required.',
            examTip:'MASS (kg) = constant everywhere. WEIGHT (N) = mg = changes on different planets. On Moon: same mass, weight = 1/6 of Earth weight. This is a very common exam trick.',
            questions:[
              { q:'Net force 24 N on a 6 kg object. Acceleration?', options:['4 m/s²','18 m/s²','144 m/s²','0.25 m/s²'], answer:0, explanation:'a = F/m = 24/6 = 4 m/s².' },
              { q:'Rocket moves forward when gas expelled backwards. Which law?', options:['First Law','Second Law','Third Law','Law of Gravity'], answer:2, explanation:"Newton's Third Law: equal and opposite reaction. Gas pushed back (action) → rocket pushed forward (reaction)." },
              { q:'A 5 kg object weighs how much on Earth (g=10 m/s²)?', options:['0.5 N','5 N','50 N','500 N'], answer:2, explanation:'W = mg = 5 × 10 = 50 N. Weight is the gravitational force, not the same as mass.' },
              { q:'Which best explains why you slide forward when a bus suddenly brakes?', options:['Third Law reaction','Gravity','Inertia (First Law)','Second Law'], answer:2, explanation:'Newton\'s First Law (Inertia): your body continues moving forward at the same speed even as the bus decelerates.' }
            ]
          },
          { id:'work_energy_power', name:'Work, Energy & Power', readTime:'12 min', difficulty:'Core',
            content:{
              simple:'Work = force × distance. Energy = ability to do work. Power = how fast work is done. Energy cannot be created or destroyed — only converted.',
              standard:'Work done W = Fd (force parallel to displacement). Kinetic energy KE = ½mv². Potential energy PE = mgh. Conservation of energy: total energy constant. Power P = W/t = Fv. Efficiency = useful output ÷ total input × 100%.',
              deep:'Work-energy theorem: net work done = change in KE. Conservative forces (gravity, springs) have associated potential energy. Non-conservative forces (friction) convert mechanical energy to thermal. Power = dW/dt = F·v (dot product for non-parallel forces).'
            },
            sections:[{ title:'⚡ Work, Energy & Power Formulas', text:'WORK DONE:\nW = F × d (force parallel to displacement)\nUnit: Joules (J)\nWork is done only if object MOVES in direction of force\n\nKINETIC ENERGY:\nKE = ½mv²\nDoubling speed QUADRUPLES KE (v² effect!)\n\nGRAVITATIONAL POTENTIAL ENERGY:\nPE = mgh\n\nCONSERVATION OF ENERGY:\nKE + PE = constant (no friction)\nAt max height: all PE. At bottom: all KE.\n\nPOWER:\nP = W/t = Energy/time\nUnit: Watts (W) or J/s\nAlso: P = Fv\n\nEFFICIENCY:\n% efficiency = (useful output / total input) × 100' }],
            keyFact:'Doubling the speed of an object QUADRUPLES its kinetic energy (KE = ½mv²). This is why high-speed collisions are so much more destructive.',
            formula:'W = Fd | KE = ½mv² | PE = mgh | P = W/t | Efficiency = (useful output/total input) × 100%',
            example:'A 2 kg ball dropped from 5 m height. At ground: all PE → KE. PE = mgh = 2×10×5 = 100 J. KE = 100 J = ½×2×v² → v² = 100 → v = 10 m/s.',
            examTip:'For efficiency, always identify USEFUL output energy vs TOTAL input energy. Wasted energy usually goes to heat due to friction or resistance.',
            questions:[
              { q:'A 10 N force moves object 3 m. Work done:', options:['3.3 J','13 J','30 J','0.3 J'], answer:2, explanation:'W = Fd = 10 × 3 = 30 J.' },
              { q:'KE of 4 kg object moving at 6 m/s:', options:['24 J','48 J','72 J','144 J'], answer:2, explanation:'KE = ½mv² = ½ × 4 × 36 = 72 J.' },
              { q:'A machine uses 500 J but produces 400 J useful work. Efficiency:', options:['40%','50%','80%','125%'], answer:2, explanation:'Efficiency = (400/500) × 100 = 80%.' },
              { q:'A 3 kg object is lifted 4 m (g=10). Gain in PE:', options:['7 J','12 J','40 J','120 J'], answer:3, explanation:'PE = mgh = 3 × 10 × 4 = 120 J.' }
            ]
          }
        ]},
        { name:'Electricity', topics:[
          { id:'electricity', name:'Current, Voltage & Resistance (Ohm\'s Law)', readTime:'12 min', difficulty:'Core',
            content:{
              simple:'Current = flow of electric charge. Voltage = push driving the current. Resistance = opposition to current. Ohm\'s Law: V = IR. Bigger resistance → less current for same voltage.',
              standard:'Current I (Amperes) = charge/time. Voltage V (Volts) = energy/charge. Resistance R (Ohms Ω). Ohm\'s Law: V = IR. Series circuit: same current, voltages add. Parallel circuit: same voltage, currents add. Power P = IV = I²R = V²/R.',
              deep:'Resistivity ρ: R = ρL/A. Non-ohmic conductors (e.g. diode, filament lamp) don\'t follow Ohm\'s law. Kirchhoff\'s laws: (1) Sum of currents at junction = 0; (2) Sum of EMFs = sum of voltage drops in a loop. Internal resistance: terminal voltage = EMF - Ir.'
            },
            sections:[{ title:'🔌 Circuit Rules', text:"OHM'S LAW: V = IR\n(Voltage = Current × Resistance)\n\nSERIES CIRCUIT:\n• Same current flows throughout\n• Voltages ADD: V_total = V₁ + V₂ + V₃\n• Resistances ADD: R_total = R₁ + R₂ + R₃\n• One break → whole circuit stops\n\nPARALLEL CIRCUIT:\n• Same voltage across each branch\n• Currents ADD: I_total = I₁ + I₂ + I₃\n• 1/R_total = 1/R₁ + 1/R₂\n• One branch breaks → others still work\n\nPOWER:\nP = IV = I²R = V²/R\n\nENERGY:\nE = Pt = VIt" }],
            keyFact:'In a parallel circuit, adding more branches DECREASES total resistance. This is why home appliances are connected in parallel — each gets full mains voltage.',
            formula:'V = IR | P = IV = I²R = V²/R | Series: R_T = R₁+R₂ | Parallel: 1/R_T = 1/R₁ + 1/R₂',
            example:'V=12V, R=4Ω. Current I = V/R = 12/4 = 3A. Power P = IV = 3×12 = 36W. Or P = I²R = 9×4 = 36W.',
            examTip:'Learn all three forms of power: P = IV = I²R = V²/R. In exams, you\'re given different information so you need to know which form to use.',
            questions:[
              { q:'Voltage = 20 V, Resistance = 4 Ω. Current:', options:['80 A','5 A','0.2 A','16 A'], answer:1, explanation:'I = V/R = 20/4 = 5 A (Ohm\'s Law).' },
              { q:'Current = 2A, Resistance = 6Ω. Voltage:', options:['3 V','4 V','8 V','12 V'], answer:3, explanation:'V = IR = 2 × 6 = 12 V.' },
              { q:'In a series circuit, resistors 3Ω and 5Ω. Total resistance:', options:['1.9 Ω','8 Ω','15 Ω','2 Ω'], answer:1, explanation:'Series: R_total = R₁ + R₂ = 3 + 5 = 8 Ω.' },
              { q:'A 60W bulb connected to 240V. Current drawn:', options:['4000 A','0.25 A','14400 A','0.004 A'], answer:1, explanation:'I = P/V = 60/240 = 0.25 A.' }
            ]
          }
        ]}
      ]
    },
    // ===================== HISTORY =====================
    { id:'history', name:'History', icon:'🏛️', color:'#4a3a1a', colorPale:'#f5f0e4', free:false, topicCount:24,
      units:[
        { name:'African History', topics:[
          { id:'scramble_africa', name:'The Scramble for Africa & Colonisation', readTime:'14 min', difficulty:'Core',
            content:{
              simple:'European countries divided Africa among themselves in the late 1800s. The Berlin Conference (1884-85) set the rules. Africans were not invited. By 1914, almost all of Africa was under European control.',
              standard:'The Berlin Conference (1884-85) formalised partition rules: effective occupation, free trade in Congo Basin, anti-slave trade commitments. Causes: economic (raw materials, markets), political (nationalism, prestige), social (missionary work, "civilising mission"). Methods of control: direct rule, indirect rule, military conquest.',
              deep:'Economic causes: Industrial Revolution created need for raw materials and markets. Suez Canal (1869) increased strategic value of Africa. Technological factors: quinine (malaria prevention), repeating rifles, steamships enabled interior penetration. Resistance: military (Zulu, Ethiopian at Adwa 1896), diplomatic, religious (Maji Maji rebellion).'
            },
            sections:[
              { title:'🌍 Key Facts: Scramble for Africa', text:'THE BERLIN CONFERENCE (1884-1885):\n• Called by Bismarck (Germany)\n• 14 European nations attended\n• NO African representation\n• Rules for claiming African territory\n• "Effective occupation" principle\n\nMAIN COLONIAL POWERS:\n• Britain: largest empire (Uganda, Kenya, Nigeria, South Africa)\n• France: West Africa, North Africa\n• Germany: Tanganyika, Cameroon, South-West Africa\n• Belgium: Congo (King Leopold II)\n• Portugal: Angola, Mozambique\n• Italy: Libya, Eritrea, Somalia\n\nCAUSES (3 Ms):\n• Markets (sell European goods)\n• Materials (raw materials for factories)\n• Missionaries (spread Christianity)\n+ Prestige and nationalism' },
              { title:'🗺️ Methods of Colonial Control', text:'DIRECT RULE (France, Germany):\n• Europeans replaced African leaders\n• Assimilation policy (France) — Africans become "French"\n• Harsh enforcement\n\nINDIRECT RULE (Britain):\n• Used existing African leaders as administrators\n• Cheaper, less resistance\n• Frederick Lugard developed this in Nigeria\n\nIMPACT OF COLONISATION:\n• Positive: infrastructure (roads, railways), education, hospitals\n• Negative: land alienation, forced labour, tax, cultural destruction, artificial borders causing modern conflicts' }
            ],
            keyFact:'Ethiopia was the ONLY African country to successfully defeat a European colonial power — at the Battle of Adwa (1896), Ethiopia defeated Italy. This made Ethiopia a symbol of African resistance worldwide.',
            formula:null,
            example:'Uganda under British rule: The British used indirect rule through the Kabaka (king) of Buganda. The 1900 Uganda Agreement gave Buganda a special status. This is why Buganda had more autonomy than other regions.',
            examTip:'UCE key questions: (1) Causes of the scramble (economic, political, social); (2) Methods of control (direct vs indirect rule); (3) Impact of colonialism. Always give specific examples with country names.',
            questions:[
              { q:'The Berlin Conference that partitioned Africa was held in:', options:['1848','1864','1884','1904'], answer:2, explanation:'The Berlin Conference was held in 1884-1885, hosted by Bismarck to set rules for European colonisation of Africa.' },
              { q:'Which African country defeated Italy at the Battle of Adwa (1896)?', options:['Sudan','Kenya','Nigeria','Ethiopia'], answer:3, explanation:'Ethiopia under Emperor Menelik II defeated Italy at Adwa (1896), remaining the only uncolonised African country.' },
              { q:'Indirect rule in British colonies used:', options:['European governors only','Existing African leaders as administrators','Military occupation alone','French assimilation methods'], answer:1, explanation:'Indirect rule: British used existing African chiefs and kings to administer colonies. Developed by Frederick Lugard in Nigeria.' },
              { q:'Which country had the largest colonial empire in Africa?', options:['France','Belgium','Germany','Britain'], answer:3, explanation:'Britain had the largest African empire, controlling territories from Egypt to South Africa.' }
            ]
          },
          { id:'independence_movements', name:'African Independence Movements', readTime:'13 min', difficulty:'Core',
            content:{
              simple:'After World War II, Africans demanded independence from European colonial powers. Nationalist movements grew. Most African countries became independent between 1956 and 1965, with South Africa achieving full democracy in 1994.',
              standard:'Factors enabling independence: African nationalism (growth of educated elite, Pan-Africanism), impact of World Wars (Africans fought, expected rights), UN pressure (self-determination), cost of empire, Cold War (USA/USSR supported decolonisation). First sub-Saharan country: Ghana (1957), led by Kwame Nkrumah.',
              deep:'Pan-Africanism: Marcus Garvey, W.E.B. Du Bois, Manchester Pan-African Congress (1945). Kwame Nkrumah\'s CPP used mass mobilisation. Frantz Fanon\'s Wretched of the Earth articulated violence as necessary for decolonisation. Mau Mau revolt in Kenya (1952-1960) accelerated independence. Negritude movement (Senghor) in French Africa.'
            },
            sections:[{ title:'🏳️ Road to Independence', text:'FACTORS THAT ENABLED INDEPENDENCE:\n1. African nationalism — educated Africans demanded rights\n2. Pan-Africanism — "Africa for Africans" movement\n3. World Wars — African soldiers fought, expected reward\n4. UN Charter (1945) — right to self-determination\n5. Cost of empire — colonial powers couldn\'t afford it\n6. Cold War — USA and USSR both opposed colonialism\n\nKEY INDEPENDENCE DATES:\n• 1956 — Sudan, Morocco, Tunisia\n• 1957 — Ghana (first sub-Saharan, Kwame Nkrumah)\n• 1960 — "Year of Africa" — 17 countries independent\n• 1962 — Uganda independent\n• 1963 — Kenya independent (Jomo Kenyatta)\n• 1994 — South Africa fully democratic (Nelson Mandela)' }],
            keyFact:'1960 is called the "Year of Africa" — 17 African countries became independent in a single year. This marked the rapid collapse of European colonial empires across the continent.',
            formula:null,
            example:'Ghana 1957: Kwame Nkrumah formed the CPP (Convention People\'s Party), organised strikes and boycotts, was imprisoned by British then released, won elections, and led Ghana to become the first sub-Saharan country to gain independence.',
            examTip:'Know the KEY leaders: Kwame Nkrumah (Ghana), Jomo Kenyatta (Kenya), Julius Nyerere (Tanzania), Obafemi Awolowo/Nnamdi Azikiwe (Nigeria), Kenneth Kaunda (Zambia). Each question asking about independence leaders — know which country they led.',
            questions:[
              { q:'Ghana became the first sub-Saharan African country to gain independence in:', options:['1945','1957','1960','1963'], answer:1, explanation:'Ghana gained independence on March 6, 1957, led by Kwame Nkrumah — the first sub-Saharan independence.' },
              { q:'Why is 1960 called the "Year of Africa"?', options:['Pan-African conference held','17 countries became independent','African Union formed','First African UN member'], answer:1, explanation:'In 1960, 17 African countries gained independence, mostly from France and Britain.' },
              { q:'Which leader led Kenya to independence?', options:['Julius Nyerere','Kenneth Kaunda','Jomo Kenyatta','Milton Obote'], answer:2, explanation:'Jomo Kenyatta led Kenya to independence in 1963 and became its first Prime Minister, later President.' },
              { q:'Pan-Africanism promoted the idea of:', options:['African countries remaining colonies','Unity among all African peoples','European guidance for Africa','Tribal separatism'], answer:1, explanation:'Pan-Africanism promoted unity among all African people, both on the continent and in the diaspora, opposing colonialism.' }
            ]
          }
        ]}
      ]
    },
    // ===================== GEOGRAPHY =====================
    { id:'geography', name:'Geography', icon:'🌍', color:'#1a4a4a', colorPale:'#e4f5f5', free:false, topicCount:26,
      units:[
        { name:'Physical Geography', topics:[
          { id:'climate_weather', name:'Weather, Climate & Climate Change', readTime:'13 min', difficulty:'Core',
            content:{
              simple:'Weather = what the atmosphere is doing NOW (today\'s rain). Climate = average weather over 30+ years in a region. Climate change = long-term shifts in global climate patterns, mostly caused by human activities.',
              standard:'Climate factors: latitude, altitude, distance from sea, ocean currents, prevailing winds. Climate zones: equatorial, tropical, savanna, desert, Mediterranean, temperate, polar. Global warming: greenhouse gases (CO₂, CH₄, N₂O) trap heat. Effects: rising sea levels, extreme weather, ice melt, ecosystem disruption.',
              deep:'Hadley, Ferrel, and Polar cells drive global atmospheric circulation. ITCZ (Inter-Tropical Convergence Zone) migrates seasonally causing wet/dry seasons in East Africa. El Niño/La Niña: ENSO variations affect rainfall globally. Koppen classification system. Carbon cycle: photosynthesis removes CO₂, respiration/combustion adds CO₂.'
            },
            sections:[
              { title:'🌤️ Climate Factors & Types', text:'FACTORS AFFECTING CLIMATE:\n1. LATITUDE — Equator hottest; poles coldest\n2. ALTITUDE — Higher = colder (1°C per 100m up)\n3. DISTANCE FROM SEA — Sea moderates temperature\n4. OCEAN CURRENTS — Warm currents warm land; cold currents cool land\n5. PREVAILING WINDS — Direction affects rainfall\n\nCLIMATE ZONES IN AFRICA:\n• Equatorial (Congo Basin): hot, wet all year, >2000mm rainfall\n• Tropical/Savanna (Uganda, Kenya): wet and dry seasons\n• Semi-arid (Sahel): unreliable rainfall\n• Desert (Sahara, Kalahari): <250mm rain, extreme temperatures\n• Mediterranean (S. Africa): hot dry summers, cool wet winters' },
              { title:'🌡️ Climate Change', text:'CAUSES:\n• Burning fossil fuels → CO₂ released\n• Deforestation → less CO₂ absorbed\n• Agriculture → methane (CH₄) from livestock, rice paddies\n• Industry → N₂O and other gases\n\nGREENHOUSE EFFECT:\nSun\'s rays → Earth → reflected infrared → trapped by CO₂, CH₄ → Earth warms\n\nEFFECTS ON AFRICA:\n• More frequent droughts and floods\n• Rising sea levels threaten coastal cities\n• Shifting growing seasons\n• Increased malaria risk\n• Lake Victoria water level changes\n\nSOLUTIONS:\n• Renewable energy (solar, wind, hydro)\n• Afforestation\n• International agreements (Paris Agreement)' }
            ],
            keyFact:'East Africa has TWO wet seasons because the ITCZ (Inter-Tropical Convergence Zone) passes through TWICE a year — once moving north and once moving south.',
            formula:'Temperature lapse rate: -0.65°C per 100m increase in altitude | Rainfall: >2000mm = tropical; <250mm = desert',
            example:'Uganda\'s climate: Located near the equator. Two wet seasons (March-May and September-November) due to ITCZ movement. Modified by altitude (highlands cooler) and Lake Victoria (rainfall around shores).',
            examTip:'Common UCE question: "Explain TWO factors that affect the climate of East Africa." Answer: Latitude (near equator, high temperatures), Altitude (highlands cooler — 0.65°C per 100m), Distance from sea, Ocean currents.',
            questions:[
              { q:'What is the main difference between weather and climate?', options:['Weather is hotter','Climate is short-term, weather is long-term','Weather is day-to-day, climate is 30+ year average','They are the same thing'], answer:2, explanation:'Weather = current atmospheric conditions (hours/days). Climate = average conditions over 30+ years for a region.' },
              { q:'Temperature decreases with altitude at approximately:', options:['1°C per 10m','0.65°C per 100m','5°C per 100m','0.1°C per 100m'], answer:1, explanation:'The environmental lapse rate is approximately 0.65°C per 100 metres increase in altitude.' },
              { q:'Which greenhouse gas contributes MOST to current climate change?', options:['Oxygen','Nitrogen','Carbon dioxide','Hydrogen'], answer:2, explanation:'CO₂ from burning fossil fuels is the primary greenhouse gas driving current climate change.' },
              { q:'East Africa experiences two wet seasons each year because of the:', options:['Trade winds','ITCZ passing twice yearly','Indian Ocean currents','Altitude of the region'], answer:1, explanation:'The ITCZ (Inter-Tropical Convergence Zone) migrates north and south of the equator seasonally, bringing rain to East Africa twice.' }
            ]
          }
        ]},
        { name:'Human Geography', topics:[
          { id:'population', name:'Population: Growth, Distribution & Migration', readTime:'12 min', difficulty:'Core',
            content:{
              simple:'Population growth = more births than deaths. Africa has the fastest growing population in the world. People migrate (move) for better jobs, safety, or escaping disasters.',
              standard:'Population growth rate = (Birth rate - Death rate + Net migration) / 1000. Demographic Transition Model: Stage 1 (high BR, high DR), Stage 2 (high BR, falling DR), Stage 3 (falling BR, low DR), Stage 4 (low BR, low DR). Factors affecting distribution: climate, soils, water, resources, history.',
              deep:'Malthusian theory: population grows geometrically, food arithmetically — inevitable crisis. Neo-Malthusians: resource limits. Boserup: population growth drives agricultural innovation. Push factors (poverty, drought, conflict) vs pull factors (jobs, education, stability) drive migration. Urbanisation: rural-urban migration increasing in Africa.'
            },
            sections:[{ title:'👥 Population Concepts', text:'KEY TERMS:\n• Birth rate: live births per 1000 people per year\n• Death rate: deaths per 1000 people per year\n• Natural increase: birth rate - death rate\n• Population density: people per km²\n\nAFRICA\'S POPULATION FACTS:\n• Fastest growing population in the world\n• Uganda has one of the world\'s highest birth rates (~40/1000)\n• Life expectancy increasing but still below world average\n\nDISTRIBUTION FACTORS (why people live where they do):\n• PHYSICAL: Water (rivers, lakes), fertile soil, flat land, good climate\n• HUMAN: Economic opportunity, transport routes, history, safety\n\nMIGRATION TYPES:\n• Rural-urban: from countryside to cities\n• International: crossing borders\n• Forced: conflict, disasters\n• Voluntary: economic opportunity' }],
            keyFact:'Uganda has one of the world\'s highest population growth rates (~3.6% per year) and youngest populations — over 50% of Ugandans are under 15 years old.',
            formula:'Population growth rate = (BR - DR)/10 % | Population density = Population / Area (km²)',
            example:'Uganda: Population ~48 million (2024). Area ~241,000 km². Density ≈ 200 people/km². Very unevenly distributed — denser in south (Kampala, around Lake Victoria) and west (fertile highlands).',
            examTip:'Know THREE factors causing dense population AND THREE factors causing sparse population. Physical factors dominate: rivers/lakes, fertile soil, flat land increase density. Deserts, mountains, disease reduce density.',
            questions:[
              { q:'Birth rate = 40 per 1000, death rate = 15 per 1000. Natural increase rate:', options:['25%','2.5%','0.25%','55%'], answer:1, explanation:'Natural increase = BR - DR = 40-15 = 25 per 1000 = 2.5% per year.' },
              { q:'Which factor most strongly influences population distribution in Africa?', options:['Political boundaries','Availability of water and fertile land','Television coverage','Internet access'], answer:1, explanation:'Physical factors — especially water availability and fertile agricultural land — most strongly determine where people live in Africa.' },
              { q:'Rural-urban migration in Africa is mainly caused by:', options:['Better weather in cities','More jobs and services in cities','Cheaper food in cities','Better soil in cities'], answer:1, explanation:'People migrate to cities seeking better employment opportunities, education, healthcare, and services (pull factors).' },
              { q:'Which describes Uganda\'s current population structure?', options:['Rapidly ageing population','Very young population (over 50% under 15)','Declining population','Equally distributed age groups'], answer:1, explanation:'Uganda has one of the world\'s youngest populations, with over 50% under 15 years old, driven by high birth rates.' }
            ]
          }
        ]}
      ]
    },
    // ===================== ENGLISH =====================
    { id:'english', name:'English Language', icon:'✍️', color:'#2a1a6b', colorPale:'#e8e4f5', free:false, topicCount:20,
      units:[
        { name:'Grammar & Composition', topics:[
          { id:'grammar_essentials', name:'Grammar Essentials: Parts of Speech & Sentence Structure', readTime:'12 min', difficulty:'Foundation',
            content:{
              simple:'Eight parts of speech: noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection. Every sentence needs a SUBJECT (who/what) and a PREDICATE (what they do/are).',
              standard:'Nouns (person/place/thing/idea), Pronouns (replace nouns), Verbs (action/state), Adjectives (describe nouns), Adverbs (describe verbs/adjectives/other adverbs), Prepositions (show relationship), Conjunctions (join words/clauses), Interjections (exclamations). Sentence types: simple, compound, complex, compound-complex.',
              deep:'Clause types: independent (complete thought), dependent/subordinate (incomplete alone). Relative clauses (who, which, that). Subjunctive mood for hypotheticals. Active vs passive voice. Reported speech tense shifts. Phrasal verbs and collocations in academic writing.'
            },
            sections:[
              { title:'📝 Eight Parts of Speech', text:'1. NOUN — person, place, thing, idea\n   Types: Common (book), Proper (Kampala), Abstract (love), Collective (team)\n\n2. PRONOUN — replaces a noun\n   Types: Personal (I, he, she), Relative (who, which), Demonstrative (this, these)\n\n3. VERB — action or state of being\n   Types: Action (run, write), Linking (is, seem), Auxiliary (have, will)\n\n4. ADJECTIVE — describes a noun\n   "The TALL boy" | "THREE books" | "This pen"\n\n5. ADVERB — modifies verb, adjective, or adverb\n   "He ran QUICKLY" | "She is VERY tall"\n\n6. PREPOSITION — shows relationship\n   "in, on, at, by, for, with, under, over, between"\n\n7. CONJUNCTION — joins words or clauses\n   Coordinating: FANBOYS (For, And, Nor, But, Or, Yet, So)\n   Subordinating: because, although, when, while, if\n\n8. INTERJECTION — exclamation\n   "Oh! Wow! Ouch! Congratulations!"' },
              { title:'🔤 Sentence Types', text:'SIMPLE SENTENCE:\n• One independent clause\n• "The student passed the exam."\n\nCOMPOUND SENTENCE:\n• Two or more independent clauses joined by FANBOYS\n• "The student studied hard, and she passed the exam."\n\nCOMPLEX SENTENCE:\n• One independent + one/more dependent clause\n• "Although she was nervous, the student answered confidently."\n\nCOMPOUND-COMPLEX:\n• Two+ independent + one+ dependent clause\n• "She studied hard because exams were near, and she passed."\n\nKEY PUNCTUATION:\n• Comma before FANBOYS joining clauses\n• Comma after subordinating clause at start\n• Semicolon between closely related independent clauses' }
            ],
            keyFact:'FANBOYS = For, And, Nor, But, Or, Yet, So — the seven coordinating conjunctions. Use a comma BEFORE them when joining two independent clauses.',
            formula:null,
            example:'"The hardworking student from Kampala studied every night" → student (noun/subject), hardworking (adjective), from Kampala (prepositional phrase/adjective), studied (verb), every night (adverbial phrase).',
            examTip:'UCE loves asking you to identify parts of speech IN CONTEXT — not just define them. Underline the word, then ask: What is it DOING in the sentence? Is it naming (noun), doing/being (verb), describing (adjective/adverb), or connecting (conjunction/preposition)?',
            questions:[
              { q:'In "She sings beautifully", the word "beautifully" is a/an:', options:['Adjective','Adverb','Verb','Noun'], answer:1, explanation:'"Beautifully" modifies the verb "sings" — telling HOW she sings. Words that modify verbs are adverbs.' },
              { q:'"Although it was raining, they continued playing." This is a:', options:['Simple sentence','Compound sentence','Complex sentence','Fragment'], answer:2, explanation:'One dependent clause ("Although it was raining") + one independent clause ("they continued playing") = complex sentence.' },
              { q:'Which word is a coordinating conjunction?', options:['Although','Because','But','When'], answer:2, explanation:'"But" is a coordinating conjunction (FANBOYS). "Although", "because", "when" are subordinating conjunctions.' },
              { q:'Identify the VERB in: "The excited crowd cheered loudly for their team."', options:['excited','crowd','cheered','loudly'], answer:2, explanation:'"Cheered" is the action verb — it tells what the crowd DID.' }
            ]
          }
        ]},
        { name:'Reading Comprehension', topics:[
          { id:'comprehension', name:'Comprehension & Summary Skills', readTime:'10 min', difficulty:'Core',
            content:{
              simple:'Comprehension = understanding what you read. Summary = expressing main ideas in your own words, shorter than the original. Both test your ability to extract and restate information.',
              standard:'Reading skills: skimming (quick overview), scanning (finding specific info), detailed reading. Answer types: literal (directly in text), inferential (read between lines), evaluative (your judgment). Summary: identify main points, write in own words, correct length, no direct quotes from passage.',
              deep:'Critical reading: distinguish fact from opinion, identify bias, evaluate evidence quality, recognise rhetorical devices. Tone and mood. Connotation vs denotation. Paragraph organisation: topic sentence, supporting details, concluding sentence. Register: formal vs informal language.'
            },
            sections:[{ title:'📖 Comprehension Answering Skills', text:'BEFORE READING:\n• Read the questions FIRST\n• Predict what the passage is about\n• Note any key terms in questions\n\nLITERAL QUESTIONS (answer directly in text):\n• Find the exact words/information in passage\n• Quote or paraphrase directly\n• "According to the passage..." questions\n\nINFERENTIAL QUESTIONS (read between lines):\n• Information is implied, not stated\n• Use clues in text + your knowledge\n• "Suggest why..." or "What does this imply..."\n\nEVALUATIVE QUESTIONS:\n• Your opinion backed by evidence from text\n• "Do you agree that...?" + justify\n\nSUMMARY WRITING:\n1. Read passage carefully\n2. Identify main points (usually 1 per paragraph)\n3. Write in YOUR OWN WORDS\n4. Keep within word limit given\n5. No direct quotes — paraphrase\n6. No personal opinion — just the text\'s ideas' }],
            keyFact:'In summary writing: count your words. UCE often specifies "in not more than 100 words." Every word over the limit is penalised. Practice writing exactly to the word limit.',
            formula:null,
            example:'Question: "Why did the author feel proud?" — Don\'t just copy from text. Find the relevant section, understand WHY, then explain in your own words, starting with "The author felt proud because..."',
            examTip:'Write comprehension answers in COMPLETE SENTENCES — not bullet points or single words. Start your answer with part of the question. "The main cause was..." not just "Poverty."',
            questions:[
              { q:'A LITERAL comprehension question requires you to:', options:['Give your opinion','Find information directly stated in the passage','Read between the lines','Write a summary'], answer:1, explanation:'Literal questions have answers that are directly and explicitly stated in the passage text.' },
              { q:'When writing a summary, you should:', options:['Copy the best sentences from the passage','Use your own words','Include your personal opinion','Add information from outside the passage'], answer:1, explanation:'A summary must be in your own words (paraphrased), not copied directly from the passage.' },
              { q:'SKIMMING a passage means:', options:['Reading every word carefully','Reading quickly for overall meaning','Looking for specific information','Reading aloud'], answer:1, explanation:'Skimming is fast reading to get the general gist (overall meaning) of a text, not reading every word.' },
              { q:'An INFERENTIAL question requires you to:', options:['Quote directly from the text','Work out information that is implied but not stated','Write a summary','Give a definition'], answer:1, explanation:'Inferential questions ask you to "read between the lines" — the answer is implied or suggested, not directly stated.' }
            ]
          }
        ]}
      ]
    },
    // ===================== COMMERCE =====================
    { id:'commerce', name:'Commerce', icon:'💼', color:'#1a3a1a', colorPale:'#e4f0e4', free:false, topicCount:22,
      units:[
        { name:'Trade & Business', topics:[
          { id:'trade', name:'Trade: Home Trade, Foreign Trade & Aids to Trade', readTime:'12 min', difficulty:'Foundation',
            content:{
              simple:'Trade = buying and selling goods/services. Home trade = within one country. Foreign trade = between countries. Aids to trade make trading easier (banking, insurance, transport, warehousing, advertising, communication).',
              standard:'Home trade: wholesale (producer→retailer) and retail (retailer→consumer). Foreign trade: imports (bought from abroad) and exports (sold abroad). Balance of trade = exports - imports. Visible trade = goods; invisible trade = services. Aids to trade: banking, insurance, transport, warehousing, advertising, communication.',
              deep:'Comparative advantage: countries specialise in goods they produce most efficiently. Terms of trade = export price index / import price index × 100. Protectionism: tariffs, quotas, subsidies protect domestic industries. WTO regulates international trade. Common markets (EAC, ECOWAS) reduce trade barriers.'
            },
            sections:[
              { title:'🤝 Types of Trade', text:'HOME TRADE (within one country):\n\nWHOLESALE TRADE:\n• Buys in BULK from producers/manufacturers\n• Sells in smaller quantities to retailers\n• Examples: wholesalers, distributors, importers\n\nRETAIL TRADE:\n• Buys from wholesalers\n• Sells in small quantities to FINAL CONSUMERS\n• Examples: supermarkets, shops, market stalls\n\nFOREIGN (INTERNATIONAL) TRADE:\n• IMPORTS: goods/services brought INTO the country\n• EXPORTS: goods/services sent OUT of the country\n• BALANCE OF TRADE = Exports - Imports\n  → Favourable/Surplus: Exports > Imports (good)\n  → Unfavourable/Deficit: Imports > Exports (bad)' },
              { title:'🏦 Aids to Trade', text:'AIDS TO TRADE (help trade happen smoothly):\n\n1. BANKING — provides finance, transfers money\n2. INSURANCE — protects against risk/loss\n3. TRANSPORT — moves goods from producer to consumer\n4. WAREHOUSING — stores goods until needed\n5. ADVERTISING — informs consumers about products\n6. COMMUNICATION — enables contact between buyers/sellers\n\nEach removes a barrier to trade:\n• Without banking: no money transfers\n• Without insurance: too much risk\n• Without transport: goods can\'t move\n• Without storage: supply/demand imbalance' }
            ],
            keyFact:'A FAVOURABLE balance of trade (exports > imports) means a country earns more from selling abroad than it spends on foreign goods — good for the economy. Uganda exports coffee, tea, fish, flowers.',
            formula:'Balance of Trade = Total Exports - Total Imports | Favourable = positive (+) | Unfavourable = negative (-)',
            example:'Uganda imports petroleum products, machinery, medicines. Uganda exports coffee, tea, fish, cut flowers, gold. If exports = $3 billion and imports = $5 billion: Balance of trade = -$2 billion (unfavourable deficit).',
            examTip:'Six AIDS TO TRADE — memorise them as BITAWAC: Banking, Insurance, Transport, Advertising, Warehousing, Communication. UCE frequently asks you to name and explain them.',
            questions:[
              { q:'A wholesaler sells goods to:', options:['Final consumers','Manufacturers','Retailers','The government'], answer:2, explanation:'Wholesalers buy in bulk from manufacturers and sell in smaller quantities to RETAILERS (shops, supermarkets).' },
              { q:'If a country\'s imports exceed its exports, the balance of trade is:', options:['Favourable','Balanced','Unfavourable','Surplus'], answer:2, explanation:'Imports > Exports = unfavourable balance of trade (deficit). The country is spending more on foreign goods than it earns.' },
              { q:'Which of the following is an AID TO TRADE?', options:['Manufacturing','Farming','Insurance','Mining'], answer:2, explanation:'Insurance is an aid to trade — it protects traders against risks/losses, making trade possible. Manufacturing and farming PRODUCE goods but don\'t aid their exchange.' },
              { q:'Goods sold to foreign countries are called:', options:['Imports','Exports','Wholesale goods','Retail goods'], answer:1, explanation:'EXPORTS = goods/services sent OUT of the country. IMPORTS = goods/services brought IN to the country.' }
            ]
          }
        ]}
      ]
    },
    // ===================== AGRICULTURE =====================
    { id:'agriculture', name:'Agriculture', icon:'🌾', color:'#2d5a1a', colorPale:'#edf5e4', free:false, topicCount:24,
      units:[
        { name:'Crop Production', topics:[
          { id:'soils', name:'Soils: Types, Composition & Management', readTime:'12 min', difficulty:'Foundation',
            content:{
              simple:'Soil = weathered rock + organic matter + water + air + living organisms. Plants grow in soil, so soil quality determines crop yield. Sandy soil = drains fast. Clay soil = holds water. Loam soil = best for farming.',
              standard:'Soil composition: mineral particles (rock fragments), organic matter (humus), water, air, living organisms. Soil types: sandy (large particles, drains fast, low nutrients), clay (small particles, waterlogged, sticky), loam (mixture, best for crops). Soil management: fertilisers, liming, irrigation, crop rotation, conservation.',
              deep:'Soil horizons: O (organic), A (topsoil), B (subsoil), C (weathered rock), R (bedrock). Cation exchange capacity (CEC) measures nutrient-holding ability. pH affects nutrient availability: 6-7 optimal for most crops. Nitrogen cycle in soil: fixation, nitrification, ammonification, denitrification. Erosion types: sheet, rill, gully.'
            },
            sections:[
              { title:'🌱 Soil Types Comparison', text:'SANDY SOIL:\n• Large particles\n• Well-drained (drains too fast)\n• Low water retention\n• Low in nutrients\n• Easy to work\n• Good for: groundnuts, cassava\n\nCLAY SOIL:\n• Very small particles\n• Poorly drained (waterlogged)\n• High water retention\n• High in nutrients\n• Sticky when wet, hard when dry\n• Good for: rice (when managed)\n\nLOAM SOIL (BEST FOR FARMING):\n• Mix of sand, silt, clay\n• Good drainage AND water retention\n• Rich in nutrients\n• Holds structure well\n• Suitable for: most crops\n\nSILT SOIL:\n• Medium particle size\n• Good water retention\n• Moderately fertile\n• Found along river floodplains' },
              { title:'🚜 Soil Management Practices', text:'1. FERTILISATION:\n• Organic: manure, compost, green manure\n• Inorganic: NPK fertilisers (Nitrogen, Phosphorus, Potassium)\n\n2. LIMING:\n• Adding calcium carbonate to acidic soils\n• Raises pH to neutral (6-7)\n• Improves nutrient availability\n\n3. CROP ROTATION:\n• Change crops each season\n• Legumes fix nitrogen (improve soil)\n• Breaks pest/disease cycles\n\n4. IRRIGATION:\n• Adds water to dry soils\n• Drip, furrow, sprinkler methods\n\n5. SOIL CONSERVATION:\n• Terracing on slopes\n• Cover crops prevent erosion\n• Contour ploughing\n• Windbreaks (trees/hedges)' }
            ],
            keyFact:'Loam soil is the BEST for agriculture because it combines the advantages of sandy and clay soils — good drainage AND good water/nutrient retention.',
            formula:'Soil composition: 45% minerals + 25% water + 25% air + 5% organic matter (ideal proportions)',
            example:'A farmer in Kabale (Uganda) with acidic volcanic soil adds lime before planting Irish potatoes. This raises the pH from 5.0 to 6.5 — potatoes grow best at pH 6-7. Yield increases significantly.',
            examTip:'UCE loves: "Give THREE advantages of loam soil over clay soil OR sandy soil." Loam: balanced drainage, water retention, nutrient-rich, easy to work. Always give 3 CLEAR advantages with explanation.',
            questions:[
              { q:'Which soil type is BEST for most crop production?', options:['Sandy soil','Clay soil','Loam soil','Rocky soil'], answer:2, explanation:'Loam soil combines good drainage, water retention, and high nutrient content — making it ideal for most crops.' },
              { q:'A farmer adds lime to his soil. This is done to:', options:['Add nitrogen','Raise soil pH (reduce acidity)','Improve drainage','Compact the soil'], answer:1, explanation:'Liming adds calcium carbonate which neutralises acidic soils, raising pH to the optimal range (6-7) for most crops.' },
              { q:'Crop rotation helps the soil by:', options:['Adding sand','Adding lime','Legumes fixing nitrogen','Removing pests only'], answer:2, explanation:'Legumes in rotation fix atmospheric nitrogen into soil, improving fertility. Rotation also breaks pest/disease cycles.' },
              { q:'Clay soil has a problem with:', options:['Too much drainage','Low nutrient content','Waterlogging','Lack of structure'], answer:2, explanation:'Clay soil has very small particles that pack tightly, preventing drainage and causing waterlogging — roots suffocate.' }
            ]
          }
        ]}
      ]
    }
  ],
  // ===================== EXAM RADAR =====================
  examRadar:[
    { topic:'Osmosis & Diffusion', subject:'Biology', probability:'Very High', level:'high' },
    { topic:'Quadratic Equations', subject:'Mathematics', probability:'Very High', level:'high' },
    { topic:'Photosynthesis', subject:'Biology', probability:'Very High', level:'high' },
    { topic:'Atomic Structure', subject:'Chemistry', probability:'High', level:'medium' },
    { topic:"Newton's Laws of Motion", subject:'Physics', probability:'High', level:'medium' },
    { topic:'Circle Theorems', subject:'Mathematics', probability:'High', level:'medium' },
    { topic:'Acids, Bases & Salts', subject:'Chemistry', probability:'High', level:'medium' },
    { topic:'Electricity (Ohm\'s Law)', subject:'Physics', probability:'High', level:'medium' },
    { topic:'Scramble for Africa', subject:'History', probability:'High', level:'medium' },
    { topic:'Simultaneous Equations', subject:'Mathematics', probability:'High', level:'medium' },
    { topic:'Climate & Weather', subject:'Geography', probability:'Medium', level:'low' },
    { topic:'Trade & Commerce', subject:'Commerce', probability:'Medium', level:'low' },
    { topic:'Soil Types', subject:'Agriculture', probability:'Medium', level:'low' },
    { topic:'Comprehension Skills', subject:'English', probability:'Very High', level:'high' },
    { topic:'Cell Division', subject:'Biology', probability:'Medium', level:'low' }
  ],

  // ===================== DAILY CHALLENGES =====================
  dailyChallenges:[
    { question:'A plant cell in concentrated solution — what happens?', options:['Turgid','Plasmolysis','Bursts','Nothing'], answer:1, explanation:'Water exits by osmosis → vacuole shrinks → plasmolysis.', subject:'Biology' },
    { question:'Solve: 2x + 3 = 11. What is x?', options:['x=2','x=3','x=4','x=7'], answer:2, explanation:'2x=8 → x=4.', subject:'Mathematics' },
    { question:'Element with atomic number 8 is in which period?', options:['Period 1','Period 2','Period 3','Period 4'], answer:1, explanation:'O (8) = config 2,6 → Period 2.', subject:'Chemistry' },
    { question:'10 kg object on Earth (g=10). Its weight:', options:['1 N','10 N','100 N','1000 N'], answer:2, explanation:'W = mg = 10×10 = 100N.', subject:'Physics' },
    { question:'Berlin Conference (Scramble for Africa) was held in:', options:['1864','1874','1884','1904'], answer:2, explanation:'Berlin Conference: 1884-1885.', subject:'History' },
    { question:'Which soil type is best for farming?', options:['Sandy','Clay','Loam','Rocky'], answer:2, explanation:'Loam = best drainage AND water retention + nutrients.', subject:'Agriculture' },
    { question:'A summary should be written in:', options:['Direct quotes','Your own words','Point form only','The author\'s style'], answer:1, explanation:'Always paraphrase in your own words in a summary.', subject:'English' },
    { question:'Balance of trade = Exports - Imports. If exports < imports, trade balance is:', options:['Favourable','Balanced','Unfavourable','Neutral'], answer:2, explanation:'Imports > Exports = unfavourable balance of trade.', subject:'Commerce' },
    { question:'Which gas do plants absorb during photosynthesis?', options:['Oxygen','Nitrogen','Carbon dioxide','Hydrogen'], answer:2, explanation:'Plants absorb CO₂ and release O₂ during photosynthesis.', subject:'Biology' },
    { question:'KE of a 2kg object moving at 4 m/s:', options:['8 J','16 J','32 J','4 J'], answer:1, explanation:'KE = ½mv² = ½×2×16 = 16J.', subject:'Physics' }
  ],

  // ===================== PAST PAPERS =====================
  pastPapers:[
    { id:'pp_bio_2023', subject:'biology', name:'UCE Biology 2023 Paper 1', year:2023, questions:[
      { q:'Explain the process of osmosis and state TWO factors that affect its rate.', marks:4, type:'long' },
      { q:'State THREE differences between mitosis and meiosis.', marks:3, type:'short' },
      { q:'Draw and label a diagram showing a plant cell and an animal cell. Give TWO differences.', marks:5, type:'diagram' }
    ]},
    { id:'pp_bio_2022', subject:'biology', name:'UCE Biology 2022 Paper 1', year:2022, questions:[
      { q:'State THREE differences between plant cells and animal cells.', marks:3, type:'short' },
      { q:'Describe the process of osmosis and explain what happens to a red blood cell placed in distilled water.', marks:5, type:'long' },
      { q:'Name and state the function of THREE organelles found in both plant and animal cells.', marks:3, type:'short' }
    ]},
    { id:'pp_bio_2021', subject:'biology', name:'UCE Biology 2021 Paper 1', year:2021, questions:[
      { q:'Explain the difference between diffusion and active transport. Give ONE example of each.', marks:4, type:'short' },
      { q:'Name the THREE limiting factors of photosynthesis and explain how each affects the rate.', marks:6, type:'long' },
      { q:'What is the balanced chemical equation for aerobic respiration?', marks:2, type:'short' }
    ]},
    { id:'pp_math_2023', subject:'mathematics', name:'UCE Mathematics 2023 Paper 1', year:2023, questions:[
      { q:'Solve the quadratic equation 2x² - 7x + 3 = 0 using the formula.', marks:4, type:'long' },
      { q:'Find the gradient of the line passing through points A(1,3) and B(5,11).', marks:3, type:'short' },
      { q:'The angle at the centre of a circle is 130°. Find the angle at the circumference subtended by the same arc.', marks:2, type:'short' }
    ]},
    { id:'pp_math_2022', subject:'mathematics', name:'UCE Mathematics 2022 Paper 1', year:2022, questions:[
      { q:'Solve the quadratic equation x² - 5x + 6 = 0 by factorisation.', marks:3, type:'short' },
      { q:'Solve the simultaneous equations: 2x + y = 7 and x - y = 2', marks:3, type:'short' },
      { q:'Calculate the volume of a cylinder with radius 4 cm and height 10 cm. (π = 3.142)', marks:3, type:'short' }
    ]},
    { id:'pp_chem_2023', subject:'chemistry', name:'UCE Chemistry 2023 Paper 1', year:2023, questions:[
      { q:'Explain the difference between ionic and covalent bonding. Give ONE example of each.', marks:4, type:'short' },
      { q:'An element X has atomic number 11 and mass number 23. Draw the electronic structure of X.', marks:3, type:'diagram' },
      { q:'Describe what happens when hydrochloric acid is added to sodium hydroxide solution.', marks:3, type:'long' }
    ]},
    { id:'pp_chem_2022', subject:'chemistry', name:'UCE Chemistry 2022 Paper 1', year:2022, questions:[
      { q:'An element X has atomic number 11 and mass number 23. State the number of protons, neutrons and electrons.', marks:3, type:'short' },
      { q:'Chlorine has two isotopes: ³⁵Cl (75%) and ³⁷Cl (25%). Calculate the relative atomic mass.', marks:3, type:'short' }
    ]},
    { id:'pp_phys_2023', subject:'physics', name:'UCE Physics 2023 Paper 1', year:2023, questions:[
      { q:'A 1500 kg car accelerates from rest to 30 m/s in 10 seconds. Calculate the net force acting on the car.', marks:4, type:'long' },
      { q:'Define the term "power" and calculate the power of a machine that does 6000 J of work in 30 seconds.', marks:3, type:'short' }
    ]},
    { id:'pp_hist_2022', subject:'history', name:'UCE History 2022 Paper 1', year:2022, questions:[
      { q:'State FOUR causes of the Scramble for Africa in the 19th century.', marks:4, type:'short' },
      { q:'Explain how African countries achieved independence after World War II. Use specific examples.', marks:8, type:'long' }
    ]},
    { id:'pp_geo_2022', subject:'geography', name:'UCE Geography 2022 Paper 1', year:2022, questions:[
      { q:'Explain TWO factors that influence the distribution of population in East Africa.', marks:4, type:'short' },
      { q:'Describe the causes and effects of climate change on Africa.', marks:6, type:'long' }
    ]}
  ],

  // ===================== FORMULA SHEETS =====================
  formulaSheets:[
    { id:'fs_math', subject:'mathematics', name:'Mathematics Formula Sheet', formulas:[
      'Quadratic formula: x = (-b ± √(b²-4ac)) / 2a',
      'Discriminant: Δ = b² - 4ac (>0: two roots, =0: one root, <0: no real roots)',
      'Circle area: A = πr²  |  Circumference = 2πr',
      'Cylinder volume: V = πr²h  |  Surface area = 2πrh + 2πr²',
      'Pythagoras: a² + b² = c²',
      'Gradient: m = (y₂-y₁)/(x₂-x₁)',
      'Straight line: y = mx + c  |  y - y₁ = m(x - x₁)',
      'Sum of interior angles of polygon: (n-2) × 180°',
      'Mean = Σx/n  |  Range = Max - Min',
      'Area of triangle: A = ½bh  |  Trapezium: A = ½(a+b)h'
    ]},
    { id:'fs_phys', subject:'physics', name:'Physics Formula Sheet', formulas:[
      'F = ma  (Newton\'s 2nd Law)',
      'Weight W = mg  (g = 10 m/s² or 9.8 m/s²)',
      'Momentum p = mv  |  Impulse = Ft = Δ(mv)',
      'Work done W = Fd  |  Power P = W/t = Fv',
      'KE = ½mv²  |  PE = mgh',
      'Ohm\'s Law: V = IR',
      'Power: P = IV = I²R = V²/R',
      'Series: R_T = R₁+R₂+R₃  |  Parallel: 1/R_T = 1/R₁+1/R₂',
      'Efficiency = (useful output / total input) × 100%',
      'Speed = Distance / Time  |  Acceleration = Δv / t'
    ]},
    { id:'fs_chem', subject:'chemistry', name:'Chemistry Reference Sheet', formulas:[
      'Mass number A = Protons(Z) + Neutrons(N)',
      'RAM = Σ(mass × %abundance) / 100',
      'Moles n = mass / Mr  |  Concentration = n / V(dm³)',
      'Acid + Base → Salt + Water (neutralisation)',
      'Acid + Metal → Salt + Hydrogen',
      'Acid + Carbonate → Salt + Water + CO₂',
      'Photosynthesis: 6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂',
      'Aerobic respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38ATP'
    ]},
    { id:'fs_bio', subject:'biology', name:'Biology Reference Sheet', formulas:[
      'Photosynthesis: 6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂',
      'Aerobic respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38ATP',
      'Anaerobic (animals): Glucose → Lactic acid + 2ATP',
      'Anaerobic (yeast): Glucose → Ethanol + CO₂ + 2ATP',
      'Human diploid number: 2n = 46  |  Haploid: n = 23',
      'Rate of diffusion ∝ (Concentration diff × Surface area) / Distance',
      'Heart rate × Stroke volume = Cardiac output'
    ]}
  ],

  // ===================== BADGES =====================
  badges:[
    { id:'first_topic', icon:'🌱', name:'First Step', desc:'Complete your first topic' },
    { id:'quiz_ace', icon:'🎯', name:'Quiz Ace', desc:'Score 100% in a quiz' },
    { id:'streak_7', icon:'🔥', name:'On Fire', desc:'7-day study streak' },
    { id:'streak_30', icon:'💎', name:'Diamond', desc:'30-day study streak' },
    { id:'subject_master', icon:'🏆', name:'Subject Master', desc:'Complete all topics in a subject' },
    { id:'speed_demon', icon:'⚡', name:'Speed Demon', desc:'Finish a quiz in under 2 min' },
    { id:'helper', icon:'🤝', name:'Community Helper', desc:'Answer 5 community questions' },
    { id:'duel_winner', icon:'⚔️', name:'Duel Champion', desc:'Win 5 quiz duels' },
    { id:'night_owl', icon:'🦉', name:'Night Owl', desc:'Study after 10pm' },
    { id:'perfectionist', icon:'✨', name:'Perfectionist', desc:'Score 100% five times in a row' },
    { id:'planner', icon:'📅', name:'Organised', desc:'Create your study plan' },
    { id:'sharer', icon:'📤', name:'Contributor', desc:'Share 3 study materials' },
    { id:'all_rounder', icon:'🌟', name:'All-Rounder', desc:'Study all 8 subjects in one week' },
    { id:'comeback', icon:'💪', name:'Comeback', desc:'Improve a weak topic to 80%+' }
  ]
};

// ===================== MOCK PEERS =====================
const MOCK_PEERS = [
  { id:'p1', name:'Aisha Nakato', school:'Makerere College', xp:4850, streak:32, strong:['biology','chemistry'], level:10 },
  { id:'p2', name:'Brian Kato', school:'Gayaza High School', xp:4200, streak:18, strong:['mathematics'], level:9 },
  { id:'p3', name:'Chloe Osei', school:'Kololo SS', xp:3900, streak:25, strong:['biology','mathematics'], level:8 },
  { id:'p4', name:'David Ssekandi', school:'Mengo SS', xp:3650, streak:14, strong:['chemistry','physics'], level:8 },
  { id:'p5', name:'Esther Mwangi', school:'Alliance High Kenya', xp:3400, streak:21, strong:['physics'], level:7 },
  { id:'p6', name:'Felix Otieno', school:'Makerere College', xp:3100, streak:9, strong:['mathematics','physics'], level:7 },
  { id:'p7', name:'Grace Amara', school:'Gayaza High School', xp:2900, streak:16, strong:['biology'], level:6 },
  { id:'p8', name:'Hassan Jjuuko', school:'Buddo Junior', xp:2750, streak:11, strong:['chemistry'], level:6 },
  { id:'p9', name:'Irene Achola', school:'St. Mary\'s Kitende', xp:2500, streak:8, strong:['mathematics','biology'], level:5 },
  { id:'p10', name:'James Okello', school:'Trinity College Nabbingo', xp:2200, streak:5, strong:['physics'], level:5 },
  { id:'p11', name:'Kalinda Rose', school:'St. Mary\'s College Kisubi', xp:2050, streak:12, strong:['history','english'], level:5 },
  { id:'p12', name:'Lwanga Patrick', school:'Kibuli SS', xp:1900, streak:7, strong:['geography','commerce'], level:4 },
  { id:'p13', name:'Miriam Atim', school:'Gulu SS', xp:1750, streak:3, strong:['agriculture','biology'], level:4 },
  { id:'p14', name:'Nathan Mugisha', school:'Ntare School', xp:1600, streak:19, strong:['mathematics','chemistry'], level:4 },
  { id:'p15', name:'Olivia Namutebi', school:'Nabisunsa GS', xp:1450, streak:6, strong:['english','history'], level:3 }
];
