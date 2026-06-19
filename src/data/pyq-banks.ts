import type { PaperQuestion } from "@/data/exam-papers";

/** Core memory-based PYQs (SSC GD 2023, Army CEE, etc.) — prepended to relevant sections. */
export const PYQ_HIGHLIGHTS: Record<string, PaperQuestion[]> = {
  reasoning: [
    { text: "Guilt : Innocence :: Jovial : ?", options: ["Melancholy", "Cheerful", "Angry", "Excited"] },
    { text: "Series: 3, 5, 9, ?, 33, 65", options: ["17", "15", "19", "21"] },
    { text: "Series: 52, 86, 121, ?, 194, 232", options: ["157", "149", "165", "171"] },
    { text: "PEAR : EPRA :: LION : ILNO :: BEAT : ?", options: ["EBTA", "ABET", "ETBA", "BATE"] },
    { text: "FOWC, KWLI, ?, UMPU, ZUEA — missing cluster", options: ["PSRO", "QTSQ", "RUTR", "MRUN"] },
    { text: "Eight people in a line — D third from left, one between D and Z, P third right of Z. Logic seating (PYQ pattern).", options: ["Third from right", "Second from right", "Fourth from right", "Fifth from right"] },
    { text: "Interchange two signs to correct: 20 + 34 − 81 × 9 ÷ 2 = 36", options: ["+ and −", "+ and ×", "− and ×", "× and ÷"] },
    { text: "FUTURE → KWYWWG, SAILOR → ?", options: ["XDJORT", "VDLORT", "XDLORT", "VDJORT"] },
  ],
  gk: [
    { text: "Article abolishing untouchability:", options: ["Article 17", "Article 14", "Article 21", "Article 32"] },
    { text: "Battle of Plassey year:", options: ["1757", "1857", "1764", "1947"] },
    { text: "First President of India:", options: ["Dr. Rajendra Prasad", "Dr. S. Radhakrishnan", "Jawaharlal Nehru", "Dr. Zakir Hussain"] },
    { text: "Supreme Commander of Indian Armed Forces:", options: ["President of India", "Prime Minister", "Defence Minister", "CDS"] },
    { text: "Indian Army Day:", options: ["15 January", "26 January", "5 September", "1 October"] },
    { text: "Indian Navy Day:", options: ["4 December", "15 August", "26 January", "1 October"] },
    { text: "Capital of Rajasthan:", options: ["Jaipur", "Jodhpur", "Udaipur", "Bikaner"] },
    { text: "Father of Indian Constitution:", options: ["Dr. B.R. Ambedkar", "Mahatma Gandhi", "Jawaharlal Nehru", "Dr. Rajendra Prasad"] },
  ],
  arithmetic: [
    { text: "20% profit on CP ₹500 — SP is:", options: ["₹600", "₹550", "₹620", "₹580"] },
    { text: "SI on ₹4,000 at 5% for 3 years:", options: ["₹600", "₹500", "₹720", "₹800"] },
    { text: "12 men finish work in 18 days — 8 men in:", options: ["27 days", "24 days", "30 days", "36 days"] },
    { text: "Ratio 3:5, sum 64 — larger number:", options: ["40", "24", "36", "48"] },
    { text: "Train 150 m crosses pole in 15 s — speed km/h:", options: ["36", "54", "45", "72"] },
    { text: "40% of number is 120 — number is:", options: ["300", "280", "320", "240"] },
  ],
  english: [
    { text: "Synonym of 'Brief':", options: ["Short", "Long", "Heavy", "Bright"] },
    { text: "Antonym of 'Ancient':", options: ["Modern", "Old", "Historic", "Classic"] },
    { text: "Past tense of 'go':", options: ["went", "goed", "gone", "going"] },
    { text: "Correct spelling:", options: ["Accommodation", "Acommodation", "Accomodation", "Acomodation"] },
    { text: "Opposite of 'Victory':", options: ["Defeat", "Win", "Success", "Triumph"] },
    { text: "He ___ to school daily.", options: ["goes", "go", "going", "gone"] },
  ],
  science: [
    { text: "Gas essential for photosynthesis:", options: ["Carbon dioxide", "Nitrogen", "Hydrogen", "Helium"] },
    { text: "SI unit of force:", options: ["Newton", "Joule", "Watt", "Pascal"] },
    { text: "Human heart chambers:", options: ["4", "2", "3", "6"] },
    { text: "Speed of light (approx.):", options: ["3×10⁸ m/s", "3×10⁶ m/s", "3×10⁴ m/s", "3×10² m/s"] },
    { text: "Powerhouse of cell:", options: ["Mitochondria", "Nucleus", "Ribosome", "Golgi body"] },
    { text: "Chemical formula of common salt:", options: ["NaCl", "KCl", "CaCO₃", "NaOH"] },
    { text: "Vitamin from sunlight on skin:", options: ["Vitamin D", "Vitamin C", "Vitamin A", "Vitamin K"] },
    { text: "Metal liquid at room temperature:", options: ["Mercury", "Iron", "Copper", "Aluminium"] },
  ],
  physics: [
    { text: "Ohm's law:", options: ["V = IR", "V = I/R", "V = R/I", "I = VR"] },
    { text: "g on earth (approx.):", options: ["9.8 m/s²", "98 m/s²", "6.67 m/s²", "1.6 m/s²"] },
    { text: "sin 30°:", options: ["1/2", "√3/2", "1", "0"] },
    { text: "Unit of electric current:", options: ["Ampere", "Volt", "Ohm", "Coulomb"] },
    { text: "Newton's second law:", options: ["F = ma", "F = mv", "F = m/a", "F = ma²"] },
    { text: "Lens for myopia:", options: ["Concave", "Convex", "Bifocal only", "Cylindrical only"] },
    { text: "Refractive index is ratio — hence:", options: ["Dimensionless", "Unit: metre", "Unit: second", "Vector quantity"] },
    { text: "Sum of angles in triangle:", options: ["180°", "360°", "90°", "270°"] },
  ],
};

function genArithmetic(i: number): PaperQuestion {
  const a = 12 + (i % 40);
  const b = 3 + (i % 25);
  const templates = [
    () => ({
      text: `${a} + ${b} × 2 = ?`,
      options: [`${a + b * 2}`, `${(a + b) * 2}`, `${a * 2 + b}`, `${a + b + 2}`],
    }),
    () => ({
      text: `Average of ${a}, ${a + 6}, ${a + 12}:`,
      options: [`${a + 6}`, `${a + 4}`, `${a + 8}`, `${a + 10}`],
    }),
    () => ({
      text: `HCF of ${a} and ${a + b} (when ${b}|${a}):`,
      options: [`${b}`, `${a}`, "1", `${a + b}`],
    }),
    () => ({
      text: `${15 + (i % 10)}% of ${200 + i * 10} = ?`,
      options: [
        `${Math.round(((15 + (i % 10)) / 100) * (200 + i * 10))}`,
        `${Math.round(((15 + (i % 10)) / 100) * (200 + i * 10)) + 5}`,
        `${Math.round(((15 + (i % 10)) / 100) * (200 + i * 10)) - 5}`,
        `${Math.round(((15 + (i % 10)) / 100) * (200 + i * 10)) + 10}`,
      ],
    }),
    () => ({
      text: `A shopkeeper gives ${10 + (i % 5)}% discount on ₹${1000 + i * 20}. SP ≈`,
      options: [
        `₹${Math.round((1000 + i * 20) * (1 - (10 + (i % 5)) / 100))}`,
        `₹${1000 + i * 20}`,
        `₹${Math.round((1000 + i * 20) * 0.9)}`,
        `₹${Math.round((1000 + i * 20) * 0.8)}`,
      ],
    }),
  ];
  return templates[i % templates.length]();
}

function genReasoning(i: number): PaperQuestion {
  const n = 10 + (i % 30);
  const templates = [
    () => ({
      text: `Complete series: ${n}, ${n + 3}, ${n + 7}, ${n + 12}, ?`,
      options: [`${n + 18}`, `${n + 16}`, `${n + 20}`, `${n + 14}`],
    }),
    () => ({
      text: `Find odd one: ${n}, ${n + 2}, ${n + 5}, ${n + 9}, ${n + 50}`,
      options: [`${n + 50}`, `${n + 9}`, `${n + 5}`, `${n + 2}`],
    }),
    () => ({
      text: `If CAT = ${n}, DOG = ${n + 1} (coded +1 alphabet), RAT = ?`,
      options: [`${n + 1}`, `${n}`, `${n + 2}`, `${n - 1}`],
    }),
    () => ({
      text: `Book : Author :: Song : ?`,
      options: ["Composer / Singer", "Music", "Radio", "Dance"],
    }),
    () => ({
      text: `Pointing to a man, A says "he is my father's son". The man is A's:`,
      options: ["Brother or self", "Uncle", "Grandfather", "Cousin only"],
    }),
  ];
  return templates[i % templates.length]();
}

function genGk(i: number): PaperQuestion {
  const items = [
    { text: "Which state has longest coastline?", options: ["Gujarat", "Tamil Nadu", "Andhra Pradesh", "Kerala"] },
    { text: "Quit India Movement year:", options: ["1942", "1857", "1920", "1947"] },
    { text: "Instrument to measure earthquake:", options: ["Seismograph", "Barometer", "Hygrometer", "Ammeter"] },
    { text: "Largest desert in India:", options: ["Thar", "Sahara", "Gobi", "Kalahari"] },
    { text: "WHO headquarters:", options: ["Geneva", "New York", "Paris", "London"] },
    { text: "Planet known as Red Planet:", options: ["Mars", "Venus", "Jupiter", "Saturn"] },
    { text: "Minimum age to vote in India:", options: ["18 years", "21 years", "16 years", "25 years"] },
    { text: "Currency of UK:", options: ["Pound Sterling", "Euro", "Dollar", "Yen"] },
    { text: "Jallianwala Bagh massacre city:", options: ["Amritsar", "Lahore", "Delhi", "Kolkata"] },
    { text: "Gas used in fire extinguisher (common):", options: ["CO₂", "Oxygen", "Hydrogen", "Nitrogen only"] },
    { text: "Buddhism founder:", options: ["Gautama Buddha", "Mahavira", "Guru Nanak", "Kabir"] },
    { text: "First Indian satellite:", options: ["Aryabhata", "INSAT-1A", "Chandrayaan", "Mangalyaan"] },
    { text: "Kaziranga National Park famous for:", options: ["One-horned rhino", "Tiger only", "Lion", "Elephant only"] },
    { text: "Line of Control related to:", options: ["India–Pakistan", "India–China", "India–Nepal", "India–Bangladesh"] },
    { text: "Full form of NCC:", options: ["National Cadet Corps", "National Civil Corps", "Naval Cadet Corps", "None"] },
  ];
  return items[i % items.length];
}

function genEnglish(i: number): PaperQuestion {
  const items = [
    { text: "Plural of 'analysis':", options: ["analyses", "analysis", "analysises", "analysen"] },
    { text: "Meaning of 'Abundant':", options: ["Plentiful", "Scarce", "Weak", "Silent"] },
    { text: "Fill in: She has been ___ since morning.", options: ["working", "work", "works", "worked"] },
    { text: "Antonym of 'Expand':", options: ["Contract", "Grow", "Increase", "Spread"] },
    { text: "Correct sentence:", options: ["He does not know", "He do not know", "He did not knew", "He not know"] },
    { text: "One who loves books:", options: ["Bibliophile", "Philanthropist", "Misanthrope", "Optimist"] },
    { text: "Passive of: The army won the battle.", options: ["The battle was won by the army", "The battle is won", "The army was won", "The battle won"] },
    { text: "Synonym of 'Meticulous':", options: ["Careful", "Careless", "Quick", "Loud"] },
  ];
  return items[i % items.length];
}

function genScience(i: number): PaperQuestion {
  const items = [
    { text: "Hardest natural substance:", options: ["Diamond", "Iron", "Graphite", "Gold"] },
    { text: "Blood group known as universal donor:", options: ["O", "AB", "A", "B"] },
    { text: "pH of pure water:", options: ["7", "0", "14", "1"] },
    { text: "Organ that filters blood:", options: ["Kidney", "Stomach", "Liver only", "Pancreas only"] },
    { text: "Green pigment in plants:", options: ["Chlorophyll", "Haemoglobin", "Melanin", "Keratin"] },
    { text: "Sound cannot travel through:", options: ["Vacuum", "Water", "Steel", "Air"] },
    { text: "Boiling point of water (°C):", options: ["100", "0", "50", "273"] },
    { text: "Deficiency of iron causes:", options: ["Anaemia", "Scurvy", "Rickets", "Beriberi"] },
    { text: "Largest organ of human body:", options: ["Skin", "Liver", "Heart", "Brain"] },
    { text: "Atomic number of Carbon:", options: ["6", "8", "12", "14"] },
  ];
  return items[i % items.length];
}

function genPhysics(i: number): PaperQuestion {
  const items = [
    { text: "Work done unit:", options: ["Joule", "Watt", "Newton", "Pascal"] },
    { text: "Power formula:", options: ["P = W/t", "P = F/t", "P = m/t", "P = V/t"] },
    { text: "cos 0°:", options: ["1", "0", "1/2", "√3/2"] },
    { text: "Density formula:", options: ["m/V", "V/m", "m×V", "m+V"] },
    { text: "Reflection: angle of incidence = angle of:", options: ["Reflection", "Refraction", "Deviation", "Rotation"] },
    { text: "Escape velocity depends on:", options: ["Mass and radius of planet", "Colour of planet", "Rotation only", "Atmosphere only"] },
    { text: "Transformer works on:", options: ["Electromagnetic induction", "Friction", "Gravity", "Nuclear force"] },
    { text: "Unit of frequency:", options: ["Hertz", "Decibel", "Lumen", "Tesla"] },
  ];
  return items[i % items.length];
}

const GENERATORS: Record<string, (i: number) => PaperQuestion> = {
  arithmetic: genArithmetic,
  reasoning: genReasoning,
  gk: genGk,
  english: genEnglish,
  science: genScience,
  physics: genPhysics,
  hindi: genEnglish, // bilingual MCQs often mirror English pattern in PYQ sets
};

export function getQuestionBank(bankId: string, minSize: number, seed: number): PaperQuestion[] {
  const highlights = PYQ_HIGHLIGHTS[bankId] ?? [];
  const gen = GENERATORS[bankId];
  const out: PaperQuestion[] = [...highlights];
  let i = seed;
  while (out.length < minSize && gen) {
    out.push(gen(i));
    i += 1;
  }
  return out.slice(0, minSize);
}
