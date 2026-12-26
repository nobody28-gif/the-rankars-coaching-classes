export type ClassNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
export type BoardId = 'CBSE' | 'ICSE' | 'ISC' | 'WB'

export const CLASS_NUMBERS: ClassNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
export const BOARDS: BoardId[] = ['CBSE', 'ICSE', 'ISC', 'WB']

export interface MockMcq {
  q: string
  options: [string, string, string, string]
  correct: string
  explanation: string
}

export interface MockDetailedQuestion {
  q: string
  marks: number
  answer: string
  explanation: string
}

export interface ClassMockPaper {
  id: string
  classNumber: ClassNumber
  board: BoardId
  subject: string
  pdfFileName: string
  totalMarks: number
  duration: string
  topicsCovered: string
  mcqs: MockMcq[]
  detailedQuestions: MockDetailedQuestion[]
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export function getPdfFileName(
  classNumber: ClassNumber,
  board: BoardId,
  subject: string
): string {
  return `class-${classNumber}-${board.toLowerCase()}-${slugify(subject)}-demo-mock-paper.pdf`
}

const TOPICS_BY_CLASS_SUBJECT: Record<string, string> = {
  '1-Mathematics': 'Counting, Addition & Subtraction, Shapes & Patterns',
  '1-Science': 'Living & Non-Living Things, Sense Organs, Plants Around Us',
  '1-English': 'Nouns, Singular/Plural, Simple Sentences & Vowels',
  '1-Social Studies': 'My Family, Neighborhood, Good Habits & Festivals',
  '2-Mathematics': '3-Digit Numbers, Multiplication Tables, Time & Money',
  '2-Science': 'Parts of a Plant, Domestic Animals, Air & Water',
  '2-English': 'Pronouns, Verbs, Opposites & Comprehension',
  '2-Social Studies': 'Our Helpers, Transport, Seasons & Safety Rules',
  '3-Mathematics': '4-Digit Operations, Division, Fractions & Measurement',
  '3-Science': 'Food & Nutrition, States of Matter, Soil & Birds',
  '3-English': 'Adjectives, Simple Tenses, Articles & Paragraph Writing',
  '3-Social Studies': 'Continents & Oceans, Early Humans, Local Government',
  '4-Mathematics': 'Factors & Multiples, Decimals, Perimeter & Symmetry',
  '4-Science': 'Photosynthesis, Teeth & Digestion, Force & Simple Machines',
  '4-English': 'Adverbs, Prepositions, Conjunctions & Letter Writing',
  '4-Social Studies': 'Northern Mountains & Plains, Indian Heritage & Civics',
  '5-Mathematics': 'LCM & HCF, Fractions & Percentages, Area & Volume',
  '5-Science': 'Skeletal System, Seed Dispersal, Rocks & Energy',
  '5-English': 'Active-Passive Voice, Idioms, Formal Letter & Reading',
  '5-Social Studies': 'Indian Constitution, Latitude/Longitude & Freedom Struggle',
  '6-Mathematics': 'Integers, Ratio & Proportion, Basic Algebra & Geometry',
  '6-Science': 'Components of Food, Electricity & Circuits, Magnets & Light',
  '6-English': 'Direct-Indirect Speech, Clauses, Notice Writing & Grammar',
  '6-Social Studies': 'Indus Valley, Solar System, Panchayati Raj & Domains',
  '7-Mathematics': 'Rational Numbers, Linear Equations, Triangles & Profit-Loss',
  '7-Science': 'Acids-Bases-Salts, Heat Transfer, Respiration & Motion',
  '7-English': 'Modals, Synthesis, Essay & Unseen Comprehension',
  '7-Social Studies': 'Delhi Sultanate, Atmosphere, State Government & Markets',
  '8-Mathematics': 'Linear Equations, Quadrilaterals, Mensuration & Exponents',
  '8-Physics': 'Force & Pressure, Friction, Sound & Light Reflection',
  '8-Chemistry': 'Metals & Non-Metals, Combustion, Synthetic Fibres & Coal',
  '8-Biology': 'Cell Structure, Microorganisms, Crop Production & Conservation',
  '9-Mathematics': 'Polynomials, Coordinate Geometry, Heron’s Formula & Circles',
  '9-Physics': 'Laws of Motion, Gravitation, Work-Energy & Sound Waves',
  '9-Chemistry': 'Atoms & Molecules, Structure of Atom & Is Matter Pure',
  '9-Biology': 'Fundamental Unit of Life, Tissues & Improvement in Food',
  '10-Mathematics': 'Quadratic Equations, Trigonometry, AP & Surface Areas',
  '10-Physics': 'Ohm’s Law, Spherical Mirrors/Lenses & Electromagnetism',
  '10-Chemistry': 'Chemical Equations, Acids-Bases-Salts, Carbon & Periodic Table',
  '10-Biology': 'Life Processes, Control & Coordination, Heredity & Ecology',
}

function buildMcqs(
  classNumber: ClassNumber,
  board: BoardId,
  subject: string
): MockMcq[] {
  const n = classNumber
  if (subject === 'Mathematics') {
    return [
      {
        q: `What is the value of ${n * 4} + ${n * 6} - ${n * 2}?`,
        options: [`${n * 6}`, `${n * 8}`, `${n * 10}`, `${n * 12}`],
        correct: `B) ${n * 8}`,
        explanation: `First add ${n * 4} + ${n * 6} = ${n * 10}, then subtract ${n * 2} to get ${n * 8}.`,
      },
      {
        q: `If a square has a side of ${n + 3} cm, what is its perimeter?`,
        options: [
          `${(n + 3) * 2} cm`,
          `${(n + 3) * 3} cm`,
          `${(n + 3) * 4} cm`,
          `${(n + 3) * (n + 3)} cm`,
        ],
        correct: `C) ${(n + 3) * 4} cm`,
        explanation: `Perimeter of a square = 4 x side = 4 x ${n + 3} = ${(n + 3) * 4} cm.`,
      },
      {
        q: `Which fraction is equivalent to 3/4?`,
        options: ['6/10', '9/12', '12/20', '15/16'],
        correct: 'B) 9/12',
        explanation: `Multiplying numerator and denominator of 3/4 by 3 gives (3x3)/(4x3) = 9/12.`,
      },
      {
        q: `What is the LCM of ${n + 2} and ${(n + 2) * 2}?`,
        options: [
          `${n + 2}`,
          `${(n + 2) * 2}`,
          `${(n + 2) * 3}`,
          `${(n + 2) * 4}`,
        ],
        correct: `B) ${(n + 2) * 2}`,
        explanation: `Since ${(n + 2) * 2} is a direct multiple of ${n + 2}, their LCM is ${(n + 2) * 2}.`,
      },
      {
        q: `Solve for x: 2x + ${n} = ${n + 10}.`,
        options: ['x = 3', 'x = 4', 'x = 5', 'x = 6'],
        correct: 'C) x = 5',
        explanation: `2x = ${n + 10} - ${n} = 10, so x = 10 / 2 = 5.`,
      },
      {
        q: `What is 25% of ${n * 40}?`,
        options: [`${n * 5}`, `${n * 10}`, `${n * 15}`, `${n * 20}`],
        correct: `B) ${n * 10}`,
        explanation: `25% = 1/4. Therefore (1/4) x ${n * 40} = ${n * 10}.`,
      },
      {
        q: `The sum of all interior angles of a triangle is always:`,
        options: ['90 deg', '180 deg', '270 deg', '360 deg'],
        correct: 'B) 180 deg',
        explanation: `By the Angle Sum Property of triangles (${board} standard), the three interior angles sum to 180 deg.`,
      },
      {
        q: `What is the area of a rectangle with length ${n + 5} cm and breadth 4 cm?`,
        options: [
          `${(n + 5) * 2} sq. cm`,
          `${(n + 5) * 4} sq. cm`,
          `${n + 9} sq. cm`,
          `${(n + 5) * 8} sq. cm`,
        ],
        correct: `B) ${(n + 5) * 4} sq. cm`,
        explanation: `Area = length x breadth = (${n + 5}) x 4 = ${(n + 5) * 4} sq. cm.`,
      },
      {
        q: `Which of the following is a prime number?`,
        options: ['21', '27', '29', '33'],
        correct: 'C) 29',
        explanation: `29 has only two factors: 1 and 29. (21=3x7, 27=3x9, 33=3x11).`,
      },
      {
        q: `If a train covers ${n * 60} km in ${n} hours, what is its speed?`,
        options: ['40 km/h', '50 km/h', '60 km/h', '70 km/h'],
        correct: 'C) 60 km/h',
        explanation: `Speed = Distance / Time = ${n * 60} / ${n} = 60 km/h.`,
      },
    ]
  }

  if (subject === 'English') {
    return [
      {
        q: `Identify the noun in: "The diligent student completed the project."`,
        options: ['diligent', 'completed', 'student', 'the'],
        correct: 'C) student',
        explanation: `"student" names a person, making it a common noun ("diligent" is an adjective, "completed" is a verb).`,
      },
      {
        q: `Choose the correct past tense form: "Yesterday, she ___ a letter to her friend."`,
        options: ['writes', 'wrote', 'written', 'writing'],
        correct: 'B) wrote',
        explanation: `"Yesterday" indicates simple past tense; the simple past of "write" is "wrote".`,
      },
      {
        q: `Select the correct article: "___ honest person is respected everywhere."`,
        options: ['A', 'An', 'The', 'No article'],
        correct: 'B) An',
        explanation: `"Honest" begins with a silent 'h' and a vowel sound (/o/), so "An" is used.`,
      },
      {
        q: `Choose the synonym of "Courageous":`,
        options: ['Timid', 'Brave', 'Careless', 'Weak'],
        correct: 'B) Brave',
        explanation: `"Brave" means showing courage, which matches "courageous".`,
      },
      {
        q: `Choose the antonym of "Abundant":`,
        options: ['Plentiful', 'Scarce', 'Generous', 'Ample'],
        correct: 'B) Scarce',
        explanation: `"Abundant" means existing in large quantities; its opposite is "Scarce".`,
      },
      {
        q: `Identify the passive voice of: "Rohan kicks the ball."`,
        options: [
          'The ball kicked Rohan.',
          'The ball is kicked by Rohan.',
          'The ball was kicked by Rohan.',
          'Rohan is kicking the ball.',
        ],
        correct: 'B) The ball is kicked by Rohan.',
        explanation: `Simple present active ("kicks") converts to "is/are + past participle" ("is kicked").`,
      },
      {
        q: `Fill in the blank with the right preposition: "She is fond ___ classical music."`,
        options: ['in', 'on', 'of', 'at'],
        correct: 'C) of',
        explanation: `The adjective "fond" always pairs with the preposition "of".`,
      },
      {
        q: `Which sentence is punctuated correctly?`,
        options: [
          'where are you going.',
          'Where are you going?',
          'Where are you going!',
          'where are you going?',
        ],
        correct: 'B) Where are you going?',
        explanation: `An interrogative sentence begins with a capital letter and ends with a question mark.`,
      },
      {
        q: `What is the plural form of "Child"?`,
        options: ['Childs', 'Childes', 'Children', 'Childrens'],
        correct: 'C) Children',
        explanation: `"Child" is an irregular noun whose plural is "Children".`,
      },
      {
        q: `Identify the adverb in: "The athlete ran swiftly across the track."`,
        options: ['athlete', 'ran', 'swiftly', 'track'],
        correct: 'C) swiftly',
        explanation: `"swiftly" modifies the verb "ran", telling us how the action happened.`,
      },
    ]
  }

  if (subject === 'Social Studies') {
    return [
      {
        q: `Which is the longest river in India?`,
        options: ['Yamuna', 'Ganga', 'Godavari', 'Kaveri'],
        correct: 'B) Ganga',
        explanation: `The Ganga flows ~2,525 km across northern India and is India's longest river.`,
      },
      {
        q: `Who is known as the "Father of the Indian Constitution"?`,
        options: [
          'Mahatma Gandhi',
          'Dr. B.R. Ambedkar',
          'Jawaharlal Nehru',
          'Sardar Patel',
        ],
        correct: 'B) Dr. B.R. Ambedkar',
        explanation: `Dr. B.R. Ambedkar chaired the Drafting Committee of the Indian Constitution.`,
      },
      {
        q: `How many continents are there on Earth?`,
        options: ['5', '6', '7', '8'],
        correct: 'C) 7',
        explanation: `The 7 continents are Asia, Africa, North America, South America, Antarctica, Europe, and Australia.`,
      },
      {
        q: `Which imaginary line divides the Earth into Northern and Southern Hemispheres?`,
        options: [
          'Prime Meridian',
          'Tropic of Cancer',
          'Equator',
          'Arctic Circle',
        ],
        correct: 'C) Equator',
        explanation: `The 0-degree latitude line, the Equator, divides Earth into Northern and Southern Hemispheres.`,
      },
      {
        q: `Which organ of government makes laws in India?`,
        options: ['Executive', 'Judiciary', 'Legislature', 'Media'],
        correct: 'C) Legislature',
        explanation: `The Legislature (Parliament & State Assemblies) frames laws; the Executive implements them.`,
      },
      {
        q: `The Sundarbans delta is famous for which type of forest?`,
        options: ['Alpine', 'Mangrove', 'Thorn', 'Coniferous'],
        correct: 'B) Mangrove',
        explanation: `Sundarbans in West Bengal is the world's largest tidal mangrove forest.`,
      },
      {
        q: `Which planet is known as the "Red Planet"?`,
        options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
        correct: 'B) Mars',
        explanation: `Iron oxide (rust) on Mars's surface gives it a reddish appearance.`,
      },
      {
        q: `When does India celebrate Republic Day?`,
        options: ['15 August', '26 January', '2 October', '14 November'],
        correct: 'B) 26 January',
        explanation: `The Constitution of India came into effect on 26 January 1950.`,
      },
      {
        q: `Which crop is a major Kharif (monsoon) crop in India?`,
        options: ['Wheat', 'Mustard', 'Rice (Paddy)', 'Barley'],
        correct: 'C) Rice (Paddy)',
        explanation: `Rice requires high rainfall and warmth, so it is grown during the Kharif monsoon season.`,
      },
      {
        q: `What is the minimum voting age in India?`,
        options: ['16 years', '18 years', '21 years', '25 years'],
        correct: 'B) 18 years',
        explanation: `Under Universal Adult Franchise (61st Amendment), every citizen aged 18+ can vote.`,
      },
    ]
  }

  // Science / Physics / Chemistry / Biology
  const isBio = subject === 'Biology'
  const isChem = subject === 'Chemistry'
  const isPhys = subject === 'Physics'

  if (isPhys) {
    return [
      {
        q: `What is the SI unit of Force?`,
        options: ['Joule', 'Newton', 'Watt', 'Pascal'],
        correct: 'B) Newton',
        explanation: `Force = mass x acceleration; 1 Newton = 1 kg m/s^2.`,
      },
      {
        q: `According to Ohm's Law, at constant temperature V is proportional to:`,
        options: ['R', 'I', '1/I', 'I^2'],
        correct: 'B) I',
        explanation: `Ohm's law states V = I x R, so voltage V is directly proportional to current I.`,
      },
      {
        q: `Which mirror is used as a rear-view mirror in vehicles?`,
        options: ['Plane', 'Concave', 'Convex', 'Parabolic'],
        correct: 'C) Convex',
        explanation: `A convex mirror always forms an erect, diminished image with a wider field of view.`,
      },
      {
        q: `Sound cannot travel through:`,
        options: ['Solids', 'Liquids', 'Gases', 'Vacuum'],
        correct: 'D) Vacuum',
        explanation: `Sound is a mechanical wave and requires a material medium to propagate.`,
      },
      {
        q: `What is the SI unit of Electric Current?`,
        options: ['Volt', 'Ohm', 'Ampere', 'Coulomb'],
        correct: 'C) Ampere',
        explanation: `Electric current (rate of flow of charge) is measured in Amperes (A).`,
      },
      {
        q: `Kinetic energy of a body of mass m moving with velocity v is:`,
        options: ['mv', 'mv^2', '(1/2)mv^2', 'mgh'],
        correct: 'C) (1/2)mv^2',
        explanation: `Kinetic energy equals half the product of mass and square of speed.`,
      },
      {
        q: `Splitting of white light into seven colours is called:`,
        options: ['Reflection', 'Refraction', 'Dispersion', 'Diffraction'],
        correct: 'C) Dispersion',
        explanation: `A prism splits white light into VIBGYOR because each wavelength bends differently.`,
      },
      {
        q: `Which device converts electrical energy into mechanical energy?`,
        options: ['Generator', 'Electric Motor', 'Transformer', 'Battery'],
        correct: 'B) Electric Motor',
        explanation: `An electric motor uses magnetic force on a current-carrying coil to produce rotation.`,
      },
      {
        q: `Pressure is defined as:`,
        options: [
          'Force x Area',
          'Force / Area',
          'Mass x Velocity',
          'Work / Time',
        ],
        correct: 'B) Force / Area',
        explanation: `Pressure = Thrust (Force) acting per unit area (N/m^2 or Pascal).`,
      },
      {
        q: `If power of a lens is +2 D, its focal length is:`,
        options: ['+0.5 m', '+2.0 m', '-0.5 m', '+1.0 m'],
        correct: 'A) +0.5 m',
        explanation: `f = 1 / P = 1 / 2 = +0.5 m (convex lens).`,
      },
    ]
  }

  if (isChem) {
    return [
      {
        q: `What is the pH of pure distilled water at 25 deg C?`,
        options: ['0', '5', '7', '14'],
        correct: 'C) 7',
        explanation: `Pure water is neutral with equal H+ and OH- ions, giving pH = 7.`,
      },
      {
        q: `Which gas is evolved when an acid reacts with a reactive metal like Zinc?`,
        options: ['Oxygen', 'Nitrogen', 'Hydrogen', 'Carbon dioxide'],
        correct: 'C) Hydrogen',
        explanation: `Zn + H2SO4 -> ZnSO4 + H2 (burns with a pop sound).`,
      },
      {
        q: `The chemical formula of Baking Soda is:`,
        options: ['Na2CO3', 'NaHCO3', 'NaOH', 'CaCO3'],
        correct: 'B) NaHCO3',
        explanation: `Baking soda is Sodium Hydrogen Carbonate (NaHCO3).`,
      },
      {
        q: `Which non-metal is a good conductor of electricity?`,
        options: ['Sulphur', 'Phosphorus', 'Graphite', 'Iodine'],
        correct: 'C) Graphite',
        explanation: `Graphite (an allotrope of carbon) has free delocalized electrons that conduct electricity.`,
      },
      {
        q: `Which metal is stored under kerosene oil to prevent accidental fire?`,
        options: ['Iron', 'Copper', 'Sodium', 'Aluminium'],
        correct: 'C) Sodium',
        explanation: `Sodium reacts vigorously with air and water, so it is kept immersed in kerosene.`,
      },
      {
        q: `What is the valency of Carbon in Methane (CH4)?`,
        options: ['1', '2', '3', '4'],
        correct: 'D) 4',
        explanation: `Carbon has 4 valence electrons and shares 4 covalent bonds with hydrogen.`,
      },
      {
        q: `Rusting of iron is an example of:`,
        options: [
          'Physical change',
          'Oxidation reaction',
          'Sublimation',
          'Neutralization',
        ],
        correct: 'B) Oxidation reaction',
        explanation: `Iron reacts with oxygen and moisture to form hydrated iron(III) oxide (rust).`,
      },
      {
        q: `Which acid is present in vinegar?`,
        options: ['Citric acid', 'Acetic acid', 'Lactic acid', 'Tartaric acid'],
        correct: 'B) Acetic acid',
        explanation: `Vinegar is a 5-8% aqueous solution of Acetic (Ethanoic) acid.`,
      },
      {
        q: `In the Modern Periodic Table, elements are arranged in increasing order of:`,
        options: [
          'Atomic mass',
          'Atomic number',
          'Neutron number',
          'Valency',
        ],
        correct: 'B) Atomic number',
        explanation: `Moseley's Modern Periodic Law bases periodicity on atomic number (Z).`,
      },
      {
        q: `Which gas turns lime water milky?`,
        options: ['Oxygen', 'Hydrogen', 'Carbon dioxide', 'Nitrogen'],
        correct: 'C) Carbon dioxide',
        explanation: `CO2 reacts with Ca(OH)2 to form insoluble white CaCO3 precipitate.`,
      },
    ]
  }

  if (isBio) {
    return [
      {
        q: `Which cell organelle is called the "Powerhouse of the Cell"?`,
        options: ['Ribosome', 'Mitochondria', 'Golgi body', 'Lysosome'],
        correct: 'B) Mitochondria',
        explanation: `Mitochondria generate ATP via cellular respiration, powering cell activities.`,
      },
      {
        q: `Which pigment traps sunlight during photosynthesis?`,
        options: ['Haemoglobin', 'Chlorophyll', 'Melanin', 'Carotene'],
        correct: 'B) Chlorophyll',
        explanation: `Chlorophyll in chloroplasts absorbs red and blue light to drive photosynthesis.`,
      },
      {
        q: `The structural and functional unit of the human kidney is:`,
        options: ['Neuron', 'Nephron', 'Alveolus', 'Villus'],
        correct: 'B) Nephron',
        explanation: `Each kidney contains about 1 million nephrons that filter blood and form urine.`,
      },
      {
        q: `Which blood cells help in clotting of blood at an injury?`,
        options: ['RBCs', 'WBCs', 'Platelets', 'Plasma'],
        correct: 'C) Platelets',
        explanation: `Platelets (thrombocytes) release clotting factors that seal wounds.`,
      },
      {
        q: `Deficiency of Vitamin C causes:`,
        options: ['Rickets', 'Scurvy', 'Goitre', 'Night blindness'],
        correct: 'B) Scurvy',
        explanation: `Lack of Vitamin C leads to bleeding gums and slow wound healing (Scurvy).`,
      },
      {
        q: `Which part of the human brain maintains body posture and balance?`,
        options: ['Cerebrum', 'Cerebellum', 'Medulla', 'Pons'],
        correct: 'B) Cerebellum',
        explanation: `The cerebellum coordinates voluntary muscle movements, posture, and balance.`,
      },
      {
        q: `In plants, water is transported from roots to leaves through:`,
        options: ['Phloem', 'Xylem', 'Stomata', 'Cortex'],
        correct: 'B) Xylem',
        explanation: `Xylem vessels conduct water and minerals upward; phloem transports food.`,
      },
      {
        q: `Which hormone regulates blood sugar level in humans?`,
        options: ['Thyroxine', 'Adrenaline', 'Insulin', 'Growth hormone'],
        correct: 'C) Insulin',
        explanation: `Secreted by the pancreas, insulin helps cells absorb glucose from blood.`,
      },
      {
        q: `What is the phenotypic ratio of Mendel's monohybrid cross in F2 generation?`,
        options: ['1 : 1', '2 : 1', '3 : 1', '9 : 3 : 3 : 1'],
        correct: 'C) 3 : 1',
        explanation: `Crossing two heterozygous tall plants (Tt x Tt) yields 3 Tall : 1 Dwarf.`,
      },
      {
        q: `Small pores on leaves for gas exchange are called:`,
        options: ['Lenticels', 'Stomata', 'Cuticle', 'Guard cells'],
        correct: 'B) Stomata',
        explanation: `Stomata allow CO2 intake, O2 release, and transpiration.`,
      },
    ]
  }

  // General Science (Classes 1–7)
  return [
    {
      q: `Which gas do green plants absorb during photosynthesis?`,
      options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
      correct: 'C) Carbon dioxide',
      explanation: `Green plants take in CO2 through stomata and release Oxygen during photosynthesis.`,
    },
    {
      q: `Which sense organ helps us detect taste?`,
      options: ['Skin', 'Tongue', 'Nose', 'Ear'],
      correct: 'B) Tongue',
      explanation: `Taste buds on the tongue detect sweet, sour, salty, and bitter tastes.`,
    },
    {
      q: `Water changes into water vapour on heating. This process is called:`,
      options: ['Condensation', 'Freezing', 'Evaporation', 'Melting'],
      correct: 'C) Evaporation',
      explanation: `Heating liquid water gives molecules energy to escape into gas (evaporation).`,
    },
    {
      q: `Which part of the plant anchors it firmly in the soil?`,
      options: ['Stem', 'Leaf', 'Root', 'Flower'],
      correct: 'C) Root',
      explanation: `Roots fix the plant in soil and absorb water and dissolved minerals.`,
    },
    {
      q: `Which vitamin is made in our skin in the presence of morning sunlight?`,
      options: ['Vitamin A', 'Vitamin B', 'Vitamin C', 'Vitamin D'],
      correct: 'D) Vitamin D',
      explanation: `Sunlight helps the body synthesize Vitamin D, essential for strong bones.`,
    },
    {
      q: `A magnet always has how many poles?`,
      options: ['One', 'Two', 'Three', 'Four'],
      correct: 'B) Two',
      explanation: `Every magnet has a North pole and a South pole.`,
    },
    {
      q: `Which state of matter has a fixed volume but no fixed shape?`,
      options: ['Solid', 'Liquid', 'Gas', 'Plasma'],
      correct: 'B) Liquid',
      explanation: `Liquids take the shape of their container while keeping a definite volume.`,
    },
    {
      q: `Which instrument is used to measure human body temperature?`,
      options: ['Barometer', 'Thermometer', 'Ammeter', 'Speedometer'],
      correct: 'B) Thermometer',
      explanation: `A clinical thermometer measures body temperature (normal ~37 deg C / 98.6 deg F).`,
    },
    {
      q: `Which of the following is a renewable source of energy?`,
      options: ['Coal', 'Petroleum', 'Solar Energy', 'Natural Gas'],
      correct: 'C) Solar Energy',
      explanation: `Solar energy is continuously replenished by the Sun and does not run out.`,
    },
    {
      q: `Rusting of iron requires both oxygen and:`,
      options: ['Light', 'Moisture (Water)', 'Nitrogen', 'Salt only'],
      correct: 'B) Moisture (Water)',
      explanation: `Iron forms rust only when exposed to both oxygen and water/moisture.`,
    },
  ]
}

function buildDetailedQuestions(
  classNumber: ClassNumber,
  board: BoardId,
  subject: string
): MockDetailedQuestion[] {
  const topics =
    TOPICS_BY_CLASS_SUBJECT[`${classNumber}-${subject}`] ||
    'Core Board Syllabus'
  const topicList = topics.split(',').map((t) => t.trim())
  const t1 = topicList[0] || subject
  const t2 = topicList[1] || `${subject} Applications`
  const t3 = topicList[2] || `${subject} Fundamentals`

  return [
    {
      q: `Define the primary concept of "${t1}" as per the ${board} Class ${classNumber} syllabus and give one example.`,
      marks: 3,
      answer: `${t1} refers to the foundational rule/principle studied in Class ${classNumber} ${subject}. Example: Applying this principle directly to a textbook problem yields an exact, verifiable result.`,
      explanation: `Examiners in ${board} award 1.5 marks for accurate definition, 0.5 marks for key terms, and 1 mark for a relevant example.`,
    },
    {
      q: `Solve / Explain a step-by-step application problem based on ${t2}.`,
      marks: 3,
      answer: `Step 1: Write the given data clearly. Step 2: State the Class ${classNumber} ${subject} rule/formula. Step 3: Substitute values and conclude with proper units.`,
      explanation: `Showing all intermediate steps guarantees step-marking credit even if a minor arithmetic slip occurs.`,
    },
    {
      q: `Write three clear differences between two closely related concepts in ${t1}.`,
      marks: 3,
      answer: `1) Basis/Definition differs fundamentally. 2) Practical behaviour or formula differs. 3) Textbook examples distinguish each case clearly.`,
      explanation: `Presenting differences in a 2-column comparison table makes answers scannable and scores full marks in ${board} exams.`,
    },
    {
      q: `Why is ${t2} important in everyday life? Give two real-world examples.`,
      marks: 3,
      answer: `${t2} explains everyday observations we see at home, school, and nature. Example 1 and Example 2 demonstrate how the ${subject} principle operates practically.`,
      explanation: `Connecting theory to daily life is a high-frequency competency question in ${board} Class ${classNumber} papers.`,
    },
    {
      q: `Short analytical reasoning: Explain why a standard rule in ${t3} holds true.`,
      marks: 2,
      answer: `Because the underlying condition in ${t3} remains balanced/conserved, the outcome follows predictably every time.`,
      explanation: `Keep 2-mark reasoning answers crisp (2–3 sentences) and underline the main scientific or grammatical keyword.`,
    },
    {
      q: `Draw/Describe a neat labelled diagram or flow chart illustrating ${t1}.`,
      marks: 4,
      answer: `Include a clean outline, 4–5 accurate labels, directional arrows, and a 2-line caption summarizing the process/figure.`,
      explanation: `In ${board} evaluations, neat labelling accounts for half the marks in diagram-based questions.`,
    },
    {
      q: `Case-Study Question: A student observes a phenomenon related to ${t2}. Identify the cause and suggest one improvement.`,
      marks: 4,
      answer: `Cause: Direct result of the ${t2} principle. Improvement: Adjust the controlling factor carefully and verify with a repeat check.`,
      explanation: `Competency and case-based questions test whether the student can apply textbook concepts to unfamiliar scenarios.`,
    },
    {
      q: `State two precautions or rules to follow while solving/testing problems in ${t3}.`,
      marks: 2,
      answer: `Precaution 1: Always verify units/format before finalising. Precaution 2: Double-check boundary conditions and labels.`,
      explanation: `Careless unit or sign errors are the #1 reason students lose marks in Class ${classNumber} exams.`,
    },
    {
      q: `Long-Answer Question: Summarize the complete method/process of ${t1} in 4 structured points.`,
      marks: 5,
      answer: `Point 1: Introduction & objective. Point 2: Core principle/formula. Point 3: Step-by-step working/mechanism. Point 4: Final conclusion & application.`,
      explanation: `Structured bullet/numbered headings help ${board} examiners award full 5/5 marks quickly.`,
    },
    {
      q: `Revision Check: Write one common mistake students make in ${t2} and how to avoid it.`,
      marks: 2,
      answer: `Common mistake: Mixing up terms or skipping intermediate steps. Fix: Write the base formula/rule first and verify with a quick reverse check.`,
      explanation: `Practicing error-spotting builds exam confidence and reduces silly mistakes in final tests.`,
    },
  ]
}

export function getSubjectsForClass(classNumber: ClassNumber): string[] {
  return classNumber <= 7
    ? ['Mathematics', 'Science', 'English', 'Social Studies']
    : ['Mathematics', 'Physics', 'Chemistry', 'Biology']
}

export function getMockPapersFor(
  classNumber: ClassNumber,
  board: BoardId
): ClassMockPaper[] {
  const subjects = getSubjectsForClass(classNumber)
  const totalMarks = classNumber <= 4 ? 50 : classNumber <= 7 ? 60 : 80
  const duration =
    classNumber <= 4 ? '60 Mins' : classNumber <= 7 ? '90 Mins' : '2 Hours'

  return subjects.map((subject) => ({
    id: `c${classNumber}-${board.toLowerCase()}-${slugify(subject)}`,
    classNumber,
    board,
    subject,
    pdfFileName: getPdfFileName(classNumber, board, subject),
    totalMarks,
    duration,
    topicsCovered:
      TOPICS_BY_CLASS_SUBJECT[`${classNumber}-${subject}`] ||
      'Core Board Syllabus',
    mcqs: buildMcqs(classNumber, board, subject),
    detailedQuestions: buildDetailedQuestions(classNumber, board, subject),
  }))
}
