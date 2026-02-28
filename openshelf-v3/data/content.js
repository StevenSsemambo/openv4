// Open Shelf v3 — Content Database (UCE Curriculum)
const CONTENT = {
  subjects: [
    { id:'biology', name:'Biology', icon:'🧬', color:'#2d9b5a', colorPale:'#e4f5ec', free:true, topicCount:28,
      units:[
        { name:'Cell Biology', topics:[
          { id:'cell_structure', name:'Cell Structure & Organisation', readTime:'8 min', difficulty:'Foundation',
            content:{
              simple:'A cell is the smallest unit of life — like a tiny factory. Every living thing is made of cells. Bacteria = 1 cell. Humans = trillions of cells. All cells have a membrane (skin), cytoplasm (jelly inside), and DNA (instructions).',
              standard:'Cells are the fundamental structural and functional units of all living organisms. Two main types: prokaryotic (no membrane-bound nucleus, e.g. bacteria) and eukaryotic (with membrane-bound nucleus, e.g. plants/animals). Organisation: Cell → Tissue → Organ → Organ System → Organism.',
              deep:'Eukaryotic cells feature compartmentalised metabolism through membrane-bound organelles. The endomembrane system (ER, Golgi, vesicles) coordinates protein synthesis and secretion. Mitochondria and chloroplasts show endosymbiotic origins — evidenced by circular DNA, double membranes, and 70S ribosomes matching prokaryotes.'
            },
            sections:[
              { title:'🔬 Key Organelles & Functions', text:'• Nucleus — Control centre; contains DNA with genetic instructions\n• Cell membrane — Selectively permeable; controls what enters/exits\n• Mitochondria — Powerhouse; produces ATP via aerobic respiration\n• Chloroplasts — In plant cells only; site of photosynthesis\n• Ribosome — Site of protein synthesis (translation)\n• Vacuole — Storage; large in plants, small/absent in animals\n• Cell wall — In plant cells; rigid, made of cellulose; gives shape' },
              { title:'🌿 Plant vs Animal Cells', text:'Plant cells ONLY: Cell wall (cellulose), Large central vacuole, Chloroplasts, Regular shape\nAnimal cells ONLY: Irregular shape, Centrioles (for cell division)\nBOTH have: Nucleus, Cell membrane, Mitochondria, Ribosomes, Cytoplasm, Endoplasmic reticulum' }
            ],
            keyFact:'The cell membrane is selectively permeable — allows some substances through but blocks others. This is critical for maintaining homeostasis (stable internal conditions).',
            formula:null,
            example:'A red blood cell has NO nucleus in its mature form — giving more space to carry haemoglobin for oxygen transport. A white blood cell has a large nucleus — needed for producing antibodies. Same type of cell, different specialisation!',
            examTip:'Most common exam error: confusing cell WALL and cell MEMBRANE. Cell WALL = plants only (rigid, cellulose). Cell MEMBRANE = in BOTH plant AND animal cells.',
            questions:[
              { q:'Which organelle produces energy (ATP) in a cell?', options:['Nucleus','Ribosome','Mitochondria','Vacuole'], answer:2, explanation:'Mitochondria carry out aerobic respiration to produce ATP. Called the powerhouse of the cell.' },
              { q:'Which structure is found in plant cells but NOT in animal cells?', options:['Nucleus','Mitochondria','Cell membrane','Cell wall'], answer:3, explanation:'The cell wall, made of cellulose, is only in plant cells. It provides rigid structural support.' },
              { q:'What is the function of the ribosome?', options:['Controls cell division','Produces proteins','Stores genetic material','Controls entry of substances'], answer:1, explanation:'Ribosomes are the site of protein synthesis — they translate mRNA instructions into amino acid chains.' },
              { q:'Which of these is selectively permeable?', options:['Cell wall','Cell membrane','Nuclear membrane only','Vacuole membrane only'], answer:1, explanation:'The cell membrane controls what enters and exits the cell — it is selectively permeable.' }
            ]
          },
          { id:'osmosis_diffusion', name:'Osmosis, Diffusion & Active Transport', readTime:'10 min', difficulty:'Core',
            content:{
              simple:'Diffusion = particles spread from crowded → less crowded areas on their own (no energy). Osmosis = same idea but ONLY for water through a membrane. Active transport = cells USE energy to push things AGAINST their natural direction.',
              standard:'Diffusion: net movement from high → low concentration (down gradient), passive, no energy. Osmosis: water movement from high water potential (dilute) → low water potential (concentrated) through partially permeable membrane, passive. Active transport: moves substances against the concentration gradient, requires ATP energy, uses protein pumps.',
              deep:'Water potential Ψ = Ψs (solute potential) + Ψp (pressure potential). Water moves from high Ψ → low Ψ. Plasmolysis: plant cell in hypertonic solution → water exits → vacuole shrinks → membrane pulls from wall. Turgor: plant cell in hypotonic solution → water enters → cell swells → turgid. Active transport uses specific carrier proteins (pumps) that undergo conformational changes powered by ATP hydrolysis.'
            },
            sections:[{ title:'💧 Three Transport Mechanisms Compared', text:'1. DIFFUSION\n• HIGH → LOW concentration (down gradient)\n• No energy required (passive)\n• Examples: O₂ into cells, CO₂ out, glucose absorption\n\n2. OSMOSIS\n• WATER ONLY through partially permeable membrane\n• HIGH water potential → LOW water potential\n• No energy required (passive)\n• Examples: water into root cells, plant wilting/recovery\n\n3. ACTIVE TRANSPORT\n• LOW → HIGH concentration (against gradient)\n• Requires energy (ATP) + carrier proteins\n• Examples: mineral ions into root hair cells, glucose reabsorption in kidney' }],
            keyFact:'A plant cell in dilute solution becomes TURGID (firm — water enters). In concentrated solution it becomes PLASMOLYSED (shrinks — water exits). This is why wilted plants recover when watered!',
            formula:'Rate of Diffusion ∝ (Concentration Difference × Surface Area) / Diffusion Distance',
            example:'Put potato strips in SALT WATER → they SHRINK (water exits by osmosis, outside is more concentrated). Put them in PURE WATER → they SWELL (water enters, inside is more concentrated). The direction always goes from dilute → concentrated.',
            examTip:'Always state the DIRECTION in osmosis: "Water moves FROM the solution with higher water potential (more dilute) TO the solution with lower water potential (more concentrated)." Many students get the direction wrong and lose marks.',
            questions:[
              { q:'A red blood cell is placed in distilled water. What will happen?', options:['It shrinks (crenation)','Nothing happens','It swells and may burst','It becomes turgid'], answer:2, explanation:'Distilled water is more dilute than cell contents (higher water potential). Water enters by osmosis. Cell swells and may burst (haemolysis).' },
              { q:'Which process requires energy (ATP)?', options:['Diffusion','Osmosis','Active transport','Facilitated diffusion'], answer:2, explanation:'Active transport moves substances against the concentration gradient — this requires metabolic energy (ATP) and specific carrier proteins.' },
              { q:'Root hair cells absorb mineral ions from soil. Soil concentration is LOWER than in the root. What process?', options:['Diffusion','Osmosis','Active transport','Passive transport'], answer:2, explanation:'Minerals must move from low concentration (soil) to high concentration (root) — against the gradient. This requires active transport using ATP energy.' }
            ]
          }
        ]},
        { name:'Nutrition & Digestion', topics:[
          { id:'photosynthesis', name:'Photosynthesis', readTime:'12 min', difficulty:'Core',
            content:{
              simple:'Plants make their own food using sunlight. They take CO₂ from air + water from soil, use sunlight energy, and produce glucose (food) + oxygen. That oxygen is what we breathe!',
              standard:'Photosynthesis converts light energy into chemical energy stored as glucose. Overall equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (requires light and chlorophyll). Occurs in chloroplasts in two stages: light-dependent reactions (thylakoid membranes) and light-independent reactions/Calvin cycle (stroma).',
              deep:'Light-dependent reactions: Photolysis of water produces H⁺ ions, electrons, and O₂. Photosystems I & II drive electron transport chain, generating ATP and NADPH. Calvin cycle (light-independent): CO₂ fixed by RuBisCO onto RuBP (5C compound). Unstable 6C compound splits to 2×GP (3C). ATP and NADPH reduce GP to GALP (G3P). Some GALP used to regenerate RuBP; some used to synthesise glucose, starch, amino acids, lipids.'
            },
            sections:[{ title:'☀️ Inputs, Outputs & Limiting Factors', text:'INPUTS (what the plant needs):\n• Carbon dioxide (CO₂) — absorbed through stomata in leaves\n• Water (H₂O) — absorbed by roots, transported up stem via xylem\n• Light energy — absorbed by chlorophyll (green pigment) in chloroplasts\n\nOUTPUTS (what is produced):\n• Glucose (C₆H₁₂O₆) — stored as starch or used for energy/building materials\n• Oxygen (O₂) — released through stomata as a by-product\n\nLIMITING FACTORS (what can slow it down):\n• Low light intensity — less energy available\n• Low CO₂ concentration — less raw material\n• Low temperature — enzymes work more slowly' }],
            keyFact:'Chlorophyll absorbs mainly RED and BLUE light — it REFLECTS green light, which is why plants appear green. The balanced chemical equation: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂',
            formula:'6CO₂ + 6H₂O + Light energy → C₆H₁₂O₆ + 6O₂',
            example:'Variegated leaf experiment: Destarch the plant (keep in dark for 48h). Expose to light. Test with iodine. RESULT: Only the GREEN parts turn blue-black (starch present). White/yellow parts have no chlorophyll → cannot photosynthesize → no starch.',
            examTip:'UCE loves asking for THREE limiting factors: Light intensity, CO₂ concentration, and Temperature. Even with bright light, if CO₂ is low, the rate cannot increase further — this is called a limiting factor.',
            questions:[
              { q:'What is the role of chlorophyll in photosynthesis?', options:['Stores glucose','Absorbs light energy','Releases oxygen','Absorbs carbon dioxide'], answer:1, explanation:'Chlorophyll is the green pigment in chloroplasts that absorbs light energy (red and blue wavelengths) to power photosynthesis.' },
              { q:'A plant is kept in darkness for 48 hours then tested with iodine. The result will be:', options:['Blue-black colour','Yellow-brown colour','Red colour','Purple colour'], answer:1, explanation:'Without light, no photosynthesis occurs. The plant uses up existing starch. Iodine stays yellow-brown — no starch present.' },
              { q:'Which gas is a BY-PRODUCT of photosynthesis?', options:['Carbon dioxide','Nitrogen','Oxygen','Water vapour'], answer:2, explanation:'O₂ is released as a by-product when water is split during the light-dependent stage (photolysis).' }
            ]
          }
        ]}
      ]
    },
    { id:'mathematics', name:'Mathematics', icon:'📐', color:'#1a4a6b', colorPale:'#e4eef5', free:true, topicCount:32,
      units:[
        { name:'Algebra', topics:[
          { id:'quadratic_equations', name:'Quadratic Equations', readTime:'15 min', difficulty:'Core',
            content:{
              simple:'A quadratic has x² in it. Standard form: ax² + bx + c = 0. Three methods to solve: (1) Factorise, (2) Complete the square, (3) Quadratic formula. The formula ALWAYS works, even when factorisation fails.',
              standard:'Quadratic equation: ax² + bx + c = 0 where a ≠ 0. Methods: (1) Factorisation — find factors (px+q)(rx+s)=0; (2) Completing the square — rewrite as (x+h)²=k; (3) Quadratic formula: x = (-b ± √(b²-4ac)) / 2a. The discriminant b²-4ac determines the nature of roots.',
              deep:'Discriminant Δ = b²-4ac: Δ>0 → two distinct real roots; Δ=0 → one repeated real root (touching x-axis); Δ<0 → no real roots (complex conjugate pair). Sum of roots α+β = -b/a, product αβ = c/a (Vieta\'s formulas). Completing the square reveals vertex form f(x) = a(x-h)² + k where (h,k) is the turning point of the parabola.'
            },
            sections:[
              { title:'📝 Three Solution Methods', text:'METHOD 1 — FACTORISATION (when it works cleanly)\nx² + 5x + 6 = 0\nFind two numbers that multiply to 6 and add to 5 → (2 and 3)\n(x + 2)(x + 3) = 0\nx = -2 or x = -3\n\nMETHOD 2 — QUADRATIC FORMULA (always works)\nx = (-b ± √(b² - 4ac)) / 2a\nIdentify a, b, c first, then substitute carefully\n\nMETHOD 3 — COMPLETING THE SQUARE\nRewrite ax² + bx + c in form a(x+p)² + q\nUseful for finding turning point of a parabola' },
              { title:'🎯 Step-by-Step Formula Example', text:'Solve: 2x² - 5x - 3 = 0\nStep 1: Identify a=2, b=-5, c=-3\nStep 2: Discriminant = b² - 4ac = (-5)² - 4(2)(-3) = 25 + 24 = 49\nStep 3: √49 = 7\nStep 4: x = (5 ± 7) / 4\nx = (5+7)/4 = 12/4 = 3   OR   x = (5-7)/4 = -2/4 = -½\nAnswer: x = 3 or x = -½  ✓\nCheck: 2(9) - 5(3) - 3 = 18-15-3 = 0 ✓' }
            ],
            keyFact:'DISCRIMINANT SHORTCUT: b²-4ac > 0 → 2 real roots. = 0 → 1 repeated root. < 0 → no real roots. This appears frequently as a standalone exam question — memorise it!',
            formula:'x = (-b ± √(b² - 4ac)) / 2a   |   Discriminant = b² - 4ac',
            example:'Ball thrown up: h = -5t² + 20t + 1 metres at time t seconds. When does it hit ground (h=0)? -5t² + 20t + 1 = 0. Using formula (a=-5, b=20, c=1): t ≈ 4.05 seconds. Negative t rejected (time can\'t be negative).',
            examTip:'In UCE, ALWAYS show full working. Write a=..., b=..., c=... first. Show every substitution step. Many marks are awarded for correct method even if the final answer has an arithmetic error.',
            questions:[
              { q:'What are the solutions to x² - 7x + 12 = 0?', options:['x=3 and x=4','x=-3 and x=-4','x=6 and x=2','x=-6 and x=-2'], answer:0, explanation:'Factorising: (x-3)(x-4)=0. x=3 or x=4. Check: 3×4=12 ✓ and 3+4=7 ✓' },
              { q:'For 3x² + 6x + 3 = 0, the discriminant equals:', options:['36','0','72','-36'], answer:1, explanation:'b²-4ac = 6² - 4(3)(3) = 36-36 = 0. One repeated root.' },
              { q:'Which quadratic has roots x=2 and x=-5?', options:['x²+3x-10=0','x²-3x-10=0','x²+3x+10=0','x²-7x+10=0'], answer:0, explanation:'Sum of roots = 2+(-5) = -3 = -b/a. Product = 2×(-5) = -10 = c/a. So x²+3x-10=0.' }
            ]
          },
          { id:'simultaneous_equations', name:'Simultaneous Equations', readTime:'12 min', difficulty:'Foundation',
            content:{
              simple:'Two equations with two unknowns (x and y). Solve BOTH together to find values satisfying them at the same time. Methods: elimination (cancel one variable), substitution (replace one with the other), or graphical (find where lines cross).',
              standard:'Linear simultaneous equations: elimination (multiply to create equal coefficients, add/subtract to eliminate one variable) or substitution (express one variable in terms of the other, substitute into second equation). For one linear + one quadratic: always substitute the linear equation into the quadratic.',
              deep:'Geometrically: intersecting lines = unique solution (point of intersection). Parallel lines = no solution (inconsistent system, equations are contradictory). Identical lines = infinite solutions (dependent equations). Determinant of coefficient matrix = 0 means no unique solution.'
            },
            sections:[{ title:'⚡ Elimination & Substitution', text:'ELIMINATION EXAMPLE:\nSolve: 3x + 2y = 16 ... (1)\n       x - y = 2  ... (2)\nFrom (2): x = y + 2\nSub into (1): 3(y+2) + 2y = 16 → 3y+6+2y = 16 → 5y = 10 → y = 2\nThen x = 2+2 = 4\nCHECK in both: 3(4)+2(2)=16 ✓ and 4-2=2 ✓\n\nALWAYS CHECK your answers in BOTH equations!' }],
            keyFact:'ALWAYS substitute your final x and y values back into BOTH original equations to verify. This takes 30 seconds and prevents losing marks to arithmetic errors.',
            formula:'Elimination: multiply equations to match coefficients of one variable, then add or subtract to eliminate it',
            example:'School shop: Pens = 500/=, Notebooks = 1500/=. Maria: 3 pens + 2 notebooks = 4500/=. John: 1 pen + 3 notebooks = 5000/=. Setting up: 3p+2n=4500, p+3n=5000. Solution: p=500, n=1500.',
            examTip:'When one equation is linear and one is quadratic, ALWAYS substitute the linear into the quadratic — not the other way round. First rearrange the linear to get y=... or x=...',
            questions:[
              { q:'Solve: x+y=10 and x-y=4. The value of x is:', options:['3','5','7','8'], answer:2, explanation:'Adding both equations: 2x=14, so x=7. Then 7+y=10, y=3. Check: 7-3=4 ✓' },
              { q:'If 2x+y=8 and y=3x-2, find x.', options:['x=1','x=2','x=3','x=4'], answer:1, explanation:'Substitute y: 2x+(3x-2)=8 → 5x=10 → x=2. Then y=3(2)-2=4.' }
            ]
          }
        ]},
        { name:'Geometry & Mensuration', topics:[
          { id:'circle_theorems', name:'Circle Theorems', readTime:'14 min', difficulty:'Advanced',
            content:{
              simple:'Circle theorems are rules about angles inside circles. There are 7 main rules. Once you know them, you can find ANY missing angle in a circle diagram without measuring — just apply the right rule.',
              standard:'The 7 circle theorems: (1) Angle at centre = 2 × angle at circumference (same arc); (2) Angles in same segment are equal; (3) Angle in semicircle = 90°; (4) Opposite angles of cyclic quadrilateral = 180°; (5) Tangent-radius angle = 90°; (6) Two tangents from external point are equal; (7) Alternate segment theorem.',
              deep:'Proofs use isosceles triangles formed by equal radii. Inscribed angle theorem derives from exterior angle property of triangles. Ptolemy\'s theorem for cyclic quadrilaterals: AC·BD = AB·CD + AD·BC. Power of a point: PA·PB = PC·PD for any two chords/secants through point P.'
            },
            sections:[{ title:'⭕ All 7 Circle Theorems', text:'1. ANGLE AT CENTRE\nAngle at centre = TWICE angle at circumference (same arc)\n\n2. SAME SEGMENT\nAngles in the same segment are EQUAL\n\n3. SEMICIRCLE\nAngle in a semicircle = 90° (ALWAYS a right angle)\n\n4. CYCLIC QUADRILATERAL\nOpposite angles ADD UP to 180°\n\n5. TANGENT-RADIUS\nA tangent meets a radius at EXACTLY 90°\n\n6. TWO TANGENTS\nFrom same external point: EQUAL in length\n\n7. ALTERNATE SEGMENT\nAngle between tangent and chord = angle in the ALTERNATE segment' }],
            keyFact:'The angle in a semicircle theorem (Theorem 3) is the most frequently tested. If you see a diameter with a point on the circumference — that angle is ALWAYS 90°. No exceptions. Ever.',
            formula:'Circumference = 2πr = πd   |   Area = πr²',
            example:'O is centre of circle. Angle AOB = 116° (angle at centre). C is on the circumference. Find angle ACB. Using Theorem 1: Angle ACB = 116° ÷ 2 = 58°.',
            examTip:'Always STATE which theorem you are using. Write "By the angle at centre theorem" or "Cyclic quadrilateral theorem". Without naming the theorem, you lose method marks even if the answer is correct.',
            questions:[
              { q:'Angle at centre = 80°. Angle at circumference (same arc)?', options:['160°','80°','40°','20°'], answer:2, explanation:'Angle at circumference = ½ × angle at centre = ½ × 80° = 40°. Inscribed Angle Theorem.' },
              { q:'ABCD is a cyclic quadrilateral. Angle A = 75°. Find angle C.', options:['75°','105°','285°','150°'], answer:1, explanation:'Opposite angles in cyclic quadrilateral add to 180°. Angle C = 180°-75° = 105°.' }
            ]
          }
        ]}
      ]
    },
    { id:'chemistry', name:'Chemistry', icon:'⚗️', color:'#6b3d1a', colorPale:'#f5ede4', free:false, topicCount:25,
      units:[{ name:'Atomic Structure', topics:[
        { id:'atomic_structure', name:'Atomic Structure & Periodic Table', readTime:'10 min', difficulty:'Foundation',
          content:{
            simple:'An atom has a nucleus (centre) with protons and neutrons, surrounded by electrons in shells. The number of protons = atomic number = which element it is. Electrons determine chemical behaviour.',
            standard:'Atom: Protons (+1, mass 1) + Neutrons (0, mass 1) in nucleus; Electrons (-1, negligible mass) in shells. Atomic number Z = protons. Mass number A = protons + neutrons. Isotopes: same element, different neutrons. Electronic configuration determines periodic table position and chemical properties.',
            deep:'Quantum model: electrons in orbitals (s,p,d,f) defined by quantum numbers n,l,mₗ,ms. Aufbau principle fills lowest energy first. Hund\'s rule: half-fill before doubling. Pauli exclusion: max 2 electrons per orbital with opposite spins. Effective nuclear charge explains periodic trends in ionisation energy, atomic radius, electronegativity.'
          },
          sections:[{ title:'⚛️ Inside the Atom', text:'SUBATOMIC PARTICLES:\n• Proton: charge +1, relative mass 1 — found in NUCLEUS\n• Neutron: charge 0, relative mass 1 — found in NUCLEUS\n• Electron: charge -1, negligible mass — in SHELLS around nucleus\n\nKEY RULES:\n• Atomic number = number of protons\n• In a neutral atom: protons = electrons\n• Mass number = protons + neutrons\n• Number of neutrons = mass number - atomic number\n\nELECTRON SHELLS:\n• Shell 1 (closest): max 2 electrons\n• Shell 2: max 8 electrons\n• Shell 3: max 8 electrons (at this level)\n\nEXAMPLE: Sodium (Na), atomic number 11\n→ 11 protons, 11 electrons\n→ Configuration: 2, 8, 1 (2 in shell 1, 8 in shell 2, 1 in shell 3)' }],
          keyFact:'Isotopes have the same number of protons (same element) but different numbers of neutrons (different mass numbers). They have identical chemical properties but different physical properties (mass, density, radioactivity).',
          formula:'Mass Number (A) = Protons (Z) + Neutrons (N)  |  RAM = Σ(mass × % abundance) / 100',
          example:'Chlorine has two isotopes: ³⁵Cl (75%) and ³⁷Cl (25%). Relative atomic mass = (35×75 + 37×25)/100 = (2625+925)/100 = 35.5. This explains why chlorine\'s RAM on the periodic table is 35.5, not a whole number.',
          examTip:'ISOTOPE RAM TRICK: RAM = (mass₁×%₁ + mass₂×%₂) / 100. Always divide by 100, not by the total abundance. If given fractions (not %) remove the /100.',
          questions:[
            { q:'Atomic number 17, mass number 35. How many neutrons?', options:['17','18','35','52'], answer:1, explanation:'Neutrons = Mass number - Atomic number = 35-17 = 18. Element is Chlorine (Cl).' },
            { q:'Atoms of the same element with different numbers of neutrons are:', options:['Allotropes','Isomers','Isotopes','Ions'], answer:2, explanation:'Isotopes: same proton number (same element), different neutron numbers, different mass numbers.' },
            { q:'Electronic configuration 2,8,6 is in which group?', options:['Group II','Group IV','Group VI','Group VIII'], answer:2, explanation:'Group number = number of outer shell electrons. 2,8,6 has 6 outer electrons → Group VI (e.g. Sulphur).' }
          ]
        }
      ]}]
    },
    { id:'physics', name:'Physics', icon:'⚡', color:'#4b1a6b', colorPale:'#f0e4f5', free:false, topicCount:24,
      units:[{ name:'Mechanics', topics:[
        { id:'newtons_laws', name:"Newton's Laws of Motion", readTime:'11 min', difficulty:'Core',
          content:{
            simple:"Newton's 3 laws: (1) Things stay still or keep moving unless a force acts — inertia. (2) Force = mass × acceleration (F=ma). (3) Every action has an equal and opposite reaction on a DIFFERENT object.",
            standard:"1st Law (Inertia): body remains at rest or uniform motion in straight line unless resultant force acts. 2nd Law: F = ma — the resultant force equals mass times acceleration. 3rd Law: every action force has an equal, opposite reaction force acting on a DIFFERENT body.",
            deep:"Newtonian mechanics valid at v << c. Full 2nd law: F = dp/dt (rate of change of momentum). Impulse-momentum theorem: Ft = Δ(mv). For variable mass systems (rockets): F = m(dv/dt) + v(dm/dt). Action-reaction pairs are simultaneous and cannot cancel — they act on different objects."
          },
          sections:[{ title:"🚀 Three Laws Explained with Examples", text:"LAW 1 — THE LAW OF INERTIA\n\"An object at rest stays at rest; in motion stays in motion — unless an unbalanced force acts\"\nExample 1: Passengers jerk forward when car brakes suddenly (body wants to keep moving forward)\nExample 2: A ball rolls forever on a frictionless surface (no force to stop it)\n\nLAW 2 — F = ma\n\"The resultant force equals mass times acceleration\"\nDouble the force → double the acceleration\nDouble the mass → half the acceleration\nExample: A heavy lorry needs much more force than a car to achieve the same acceleration\n\nLAW 3 — ACTION-REACTION\n\"For every action there is an equal and opposite reaction — on a DIFFERENT object\"\nExample: Rocket expels gas backwards (action) → gas pushes rocket forwards (reaction)\nExample: You jump up by pushing DOWN on the ground → ground pushes UP on you" }],
          keyFact:"Newton's 3rd Law pairs ALWAYS act on DIFFERENT objects. Book on table: book pushes DOWN on table (action) → table pushes UP on book (reaction). Equal magnitude, opposite direction. They can NEVER cancel because they're on different objects!",
          formula:'F = ma  |  Weight W = mg  |  Momentum p = mv  |  Impulse = Ft = Δ(mv)',
          example:'A 1200 kg car accelerates from 0 to 20 m/s in 8 seconds. a = Δv/t = 20/8 = 2.5 m/s². F = ma = 1200 × 2.5 = 3000 N. This is the net forward force required from the engine (minus friction).',
          examTip:'NEVER confuse mass and weight. MASS (kg) = amount of matter — CONSTANT everywhere. WEIGHT (N) = gravitational force = mass × g — CHANGES on different planets. On the Moon: same mass, but weight = 1/6 of Earth weight!',
          questions:[
            { q:'Net force of 24 N acts on a 6 kg object. Acceleration?', options:['4 m/s²','18 m/s²','144 m/s²','0.25 m/s²'], answer:0, explanation:'F=ma → a=F/m = 24/6 = 4 m/s².' },
            { q:"Which law explains why a rocket moves forward when it expels gas backwards?", options:['First Law','Second Law','Third Law','Law of Gravity'], answer:2, explanation:"Newton's Third Law: rocket pushes gas backwards (action) → gas pushes rocket forwards (equal, opposite reaction)." }
          ]
        }
      ]}]
    },
    { id:'history', name:'History', icon:'🏛️', color:'#4a3a1a', colorPale:'#f5f0e4', free:false, topicCount:20, units:[] },
    { id:'geography', name:'Geography', icon:'🌍', color:'#1a4a4a', colorPale:'#e4f5f5', free:false, topicCount:22, units:[] },
    { id:'english', name:'English Language', icon:'✍️', color:'#2a1a6b', colorPale:'#e8e4f5', free:false, topicCount:18, units:[] },
    { id:'commerce', name:'Commerce', icon:'💼', color:'#1a3a1a', colorPale:'#e4f0e4', free:false, topicCount:16, units:[] },
    { id:'agriculture', name:'Agriculture', icon:'🌾', color:'#2d5a1a', colorPale:'#edf5e4', free:false, topicCount:20, units:[] }
  ],
  examRadar:[
    { topic:'Osmosis & Diffusion', subject:'Biology', probability:'Very High', level:'high' },
    { topic:'Quadratic Equations', subject:'Mathematics', probability:'Very High', level:'high' },
    { topic:'Photosynthesis', subject:'Biology', probability:'High', level:'medium' },
    { topic:'Atomic Structure', subject:'Chemistry', probability:'High', level:'medium' },
    { topic:"Newton's Laws of Motion", subject:'Physics', probability:'Medium', level:'low' },
    { topic:'Simultaneous Equations', subject:'Mathematics', probability:'High', level:'medium' }
  ],
  dailyChallenges:[
    { question:'A plant cell is placed in a solution MORE concentrated than its cell sap. What happens?', options:['Cell becomes turgid','Cell undergoes plasmolysis','Cell bursts','Nothing changes'], answer:1, explanation:'Water exits by osmosis (concentration is higher outside). Vacuole shrinks, membrane pulls away from cell wall = plasmolysis.', subject:'Biology' },
    { question:'Solve: 2x + 3 = 11. What is x?', options:['x=2','x=3','x=4','x=7'], answer:2, explanation:'2x+3=11 → 2x=8 → x=4. Always subtract constants first, then divide by coefficient.', subject:'Mathematics' },
    { question:'An element has atomic number 8. Which period is it in?', options:['Period 1','Period 2','Period 3','Period 4'], answer:1, explanation:'Oxygen (8) has electronic configuration 2,6. Shell 1 is filled at 2, shell 2 has 6 electrons → Period 2.', subject:'Chemistry' },
    { question:'A 10 kg object on Earth (g = 10 m/s²). Its weight is:', options:['1 N','10 N','100 N','1000 N'], answer:2, explanation:'Weight = mass × g = 10 × 10 = 100 N. Remember: mass(kg) is constant, weight(N) varies with gravity.', subject:'Physics' },
    { question:'In photosynthesis, which gas do plants ABSORB?', options:['Oxygen','Nitrogen','Carbon dioxide','Hydrogen'], answer:2, explanation:'Plants absorb CO₂ through stomata and release O₂. Equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.', subject:'Biology' }
  ],
  pastPapers:[
    { id:'pp_bio_2022', subject:'biology', name:'UCE Biology 2022 Paper 1', year:2022, questions:[
      { q:'State THREE differences between plant cells and animal cells.', marks:3, type:'short' },
      { q:'Describe the process of osmosis and explain what happens to a red blood cell placed in distilled water.', marks:5, type:'long' },
      { q:'Draw and label a diagram of a chloroplast. State its function.', marks:4, type:'diagram' }
    ]},
    { id:'pp_bio_2021', subject:'biology', name:'UCE Biology 2021 Paper 1', year:2021, questions:[
      { q:'Explain the difference between diffusion and active transport. Give ONE example of each.', marks:4, type:'short' },
      { q:'Name the THREE limiting factors of photosynthesis and explain how each affects the rate.', marks:6, type:'long' }
    ]},
    { id:'pp_math_2022', subject:'mathematics', name:'UCE Mathematics 2022 Paper 1', year:2022, questions:[
      { q:'Solve the quadratic equation x² - 5x + 6 = 0 by factorisation.', marks:3, type:'short' },
      { q:'Solve the simultaneous equations: 2x + y = 7 and x - y = 2', marks:3, type:'short' },
      { q:'Use the quadratic formula to solve 3x² - 7x + 2 = 0, leaving your answers in surd form.', marks:4, type:'long' }
    ]},
    { id:'pp_math_2021', subject:'mathematics', name:'UCE Mathematics 2021 Paper 1', year:2021, questions:[
      { q:'The angle at the centre of a circle is 110°. Calculate the angle at the circumference subtended by the same arc.', marks:2, type:'short' },
      { q:'ABCD is a cyclic quadrilateral where angle A = 82°. Find angle C.', marks:2, type:'short' }
    ]},
    { id:'pp_chem_2022', subject:'chemistry', name:'UCE Chemistry 2022 Paper 1', year:2022, questions:[
      { q:'An element X has atomic number 11 and mass number 23. State the number of protons, neutrons and electrons.', marks:3, type:'short' },
      { q:'Chlorine has two isotopes: ³⁵Cl (75%) and ³⁷Cl (25%). Calculate the relative atomic mass.', marks:3, type:'short' }
    ]},
    { id:'pp_phys_2022', subject:'physics', name:'UCE Physics 2022 Paper 1', year:2022, questions:[
      { q:'State Newton\'s Second Law of Motion. A force of 300 N acts on a 60 kg object. Calculate the acceleration.', marks:3, type:'short' },
      { q:'Explain Newton\'s Third Law using the example of a rocket launching. Include the action and reaction forces.', marks:4, type:'long' }
    ]}
  ],
  formulaSheets:[
    { id:'fs_math', subject:'mathematics', name:'Mathematics Formula Sheet', formulas:[
      'Quadratic formula: x = (-b ± √(b²-4ac)) / 2a',
      'Discriminant: Δ = b² - 4ac',
      'Circle area: A = πr²  |  Circumference = 2πr',
      'Pythagoras: a² + b² = c²',
      'Gradient: m = (y₂-y₁)/(x₂-x₁)',
      'Straight line: y = mx + c',
      'Sum of interior angles of polygon: (n-2) × 180°'
    ]},
    { id:'fs_phys', subject:'physics', name:'Physics Formula Sheet', formulas:[
      'F = ma  (Newton\'s 2nd Law)',
      'Weight = mg  (where g = 9.8 m/s²)',
      'Momentum p = mv',
      'Impulse = Ft = Δ(mv)',
      'Work done W = Fd',
      'Power P = W/t = Fv',
      'KE = ½mv²  |  PE = mgh',
      'Ohm\'s Law: V = IR',
      'Power: P = IV = I²R = V²/R'
    ]},
    { id:'fs_chem', subject:'chemistry', name:'Chemistry Reference Sheet', formulas:[
      'Mass number A = Protons(Z) + Neutrons(N)',
      'RAM = Σ(mass × %abundance) / 100',
      'Moles = mass / Mr',
      'Concentration = moles / volume(dm³)',
      'PV = nRT  (ideal gas law)'
    ]}
  ],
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
    { id:'planner', icon:'📅', name:'Organised', desc:'Use the study planner for 7 days' },
    { id:'sharer', icon:'📤', name:'Contributor', desc:'Share 3 study materials' }
  ]
};

// Mock peers for social features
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
  { id:'p10', name:'James Okello', school:'Trinity College Nabbingo', xp:2200, streak:5, strong:['physics'], level:5 }
];
