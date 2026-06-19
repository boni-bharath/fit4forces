export type UserContext = {
  name?: string;
  goals?: string[];
};

type ForceId = "army" | "navy" | "airforce" | "cisf" | "crpf" | "bsf" | "sscgd";

type ForceProfile = {
  title: string;
  aliases: string[];
  aspects: Record<string, string>;
  overview: string;
};

const FORCE_DATABASE: Record<ForceId, ForceProfile> = {
  army: {
    title: "Indian Army (Soldier GD / Agniveer)",
    aliases: ["army", "indian army", "agniveer army", "soldier gd", "soldier", "joinindianarmy", "army rally", "tradesman"],
    overview:
      "Indian Army recruitment is through rallies/online applications with written (where applicable), PET/PST, medical, and document verification. Standards vary by post (GD, Technical, Clerk, Tradesman) and region.",
    aspects: {
      height:
        "**Height (typical Soldier GD — verify latest rally notification):**\n• General regions: minimum about **157–170 cm** (category/region rules apply).\n• Some areas have **relaxation** for hill tribes/Gorkha/domestic areas as per notification.\n• Height is measured barefoot; posture must be correct.\n• Weight should be proportionate to height & age (BMI within medical limits).",
      age:
        "**Age (typical — check notification):**\n• Soldier GD / Agniveer: commonly **17½ to 21 years** (age counted on a fixed cutoff date).\n• Relaxation for reserved categories as per rules.\n• Education: usually **10th pass** (some posts need 12th).",
      pet:
        "**PET / PST (common events — exact marks vary by rally):**\n• **1.6 km run** — qualifying time set per rally (train to beat it by 15–20 sec).\n• **Pull-ups** on bar (minimum reps as per standard).\n• **9 feet ditch jump** (long jump style).\n• **Zig-zag balance** test.\n• **Body roping / rope climbing** (post-specific).\nTrain: 3 run days + 2 strength days weekly; mock full PET every 10–14 days.",
      written:
        "**Written / rally stages:** Common subjects include GK, Math, and reasoning (CEE where applicable). Use official syllabus from the rally advertisement + previous papers.",
      medical:
        "**Medical:** Vision, hearing, dental, chest expansion (~5 cm), no flat foot/knock knee (as per standard), tattoo rules as per notification, no chronic disease.",
      documents:
        "**Documents:** 10th/12th certificates, Aadhaar, domicile, category certificate if applicable, NCC (if claimed), photos, and rally registration printout.",
      prep:
        "**8-week prep plan:** Weeks 1–3 base running + push-ups; Weeks 4–6 intervals + pull-up progression; Weeks 7–8 full PET mocks + recovery. Daily GK 30 min if written stage applies.",
    },
  },
  navy: {
    title: "Indian Navy (SSR / MR / Agniveer)",
    aliases: ["navy", "indian navy", "agniveer navy", "ssr", "mr", "sailor", "nausena", "artificer"],
    overview:
      "Navy entry includes online application, written test (SSR/MR), PET, medical, and document verification. Agniveer (Vayu) batches follow separate notifications.",
    aspects: {
      height:
        "**Height (typical — verify notification):**\n• SSR/MR male candidates: commonly **157 cm minimum** (post & category wise).\n• Weight proportionate to height; BMI within prescribed limits.\n• Chest expansion requirements apply for some entries.",
      age:
        "**Age:** SSR/MR often **17 to 21–22 years** (cutoff-date rule). Education: **10+2** with Maths & Physics (SSR) or as per MR notification.",
      pet:
        "**Physical fitness test:**\n• **1.6 km run** in qualifying time.\n• **Squats, push-ups, sit-ups** (counts & time limits per notification).\n• **Swimming** may be required at training stage — learn basic swimming if possible.\nFocus on shoulder mobility and core endurance.",
      written:
        "**Written (SSR/MR):** English, Science, Maths, GK — speed + accuracy. Daily one sectional + weekly full mock.",
      medical:
        "**Medical:** Eyesight standards per post (with/without glasses), colour vision tests for technical branches, hearing, dental, and general fitness.",
      documents:
        "**Documents:** 12th marksheet, pass certificate, Aadhaar, domicile, category, NCC if applicable, and application printout.",
      prep:
        "**Prep:** 4 study days + 3 run/strength days. Target run 20–30 sec below qualifying time in practice.",
    },
  },
  airforce: {
    title: "Indian Air Force (Agniveer Vayu / X & Y Group)",
    aliases: ["air force", "airforce", "iaf", "agniveer vayu", "airmen", "x group", "y group", "vayu"],
    overview:
      "IAF Agniveer recruitment includes online test, PFT, adaptability, medical, and document verification. X Group (technical) and Y Group (non-technical) have different written syllabi.",
    aspects: {
      height:
        "**Height (typical — verify careerairforce.gov.in notification):**\n• Male: commonly **152.5 cm minimum** for many airmen posts (may vary).\n• Weight must match height-age chart (BMI limits apply).\n• Sitting height & leg length limits may apply for cockpit/technical roles.",
      age:
        "**Age:** Usually **16 to 21–22 years** as on cutoff date for Agniveer Vayu. Education: **10+2** with required % in PCM/English (group-wise).",
      pet:
        "**PFT (Physical Fitness Test):**\n• **1.6 km run** within qualifying time.\n• **Push-ups, sit-ups, squats** — minimum reps in 1 minute each (per standard).\n• **Deadlift / sprint** events in some cycles — check current notification.\nTrain speed endurance + high-rep bodyweight strength.",
      written:
        "**Online test:** English, Physics, Maths, Reasoning & GK (pattern varies X vs Y). Use official sample papers + timed mocks.",
      medical:
        "**Medical:** Strict eyesight rules (6/12, 6/6 etc. as per post), colour vision, hearing, and posture. Tattoos only in permitted areas/sizes.",
      documents:
        "**Documents:** 12th marks & pass certificate, intermediate board details, Aadhaar, photos, and online form printout.",
      prep:
        "**Prep:** Alternate days — written mock + run intervals. Practice sit-ups and push-ups to notification minimum + 20% buffer.",
    },
  },
  cisf: {
    title: "CISF (Constable / Head Constable / Tradesman)",
    aliases: ["cisf", "central industrial security force"],
    overview:
      "CISF recruitment is through SSC or force notifications with CBT, PET/PST, medical, and document verification.",
    aspects: {
      height:
        "**Height (typical male constable — verify SSC/force notification):**\n• General/OBC: about **170 cm** minimum (common benchmark).\n• SC/ST: relaxation often **165 cm** (category-wise).\n• Female posts: separate lower minimum (check notification).",
      age:
        "**Age:** Often **18 to 25 years** (relaxation for reserved categories). Education: **10th or 12th** pass depending on post.",
      pet:
        "**PET (typical):**\n• **5 km run** (24 min qualifying is a common SSC GD benchmark — confirm for your post).\n• **Long jump** (~11–13 feet).\n• **High jump** (~3.5–4 feet).\n• **Shot put** (weight & distance per standard).\nStart with 3 km runs, progress to 5 km under target time.",
      written:
        "**Written (CBT):** Reasoning, GK, Elementary Math, Hindi/English — SSC pattern. Daily sectional + weekly full mock.",
      medical:
        "**Medical:** Vision 6/6 or 6/9 better eye (varies), no flat foot, chest expansion, tattoo policy as per CAPF rules.",
      documents:
        "**Documents:** Matriculation/12th certificates, category, domicile, passport photos, and SSC application.",
      prep:
        "**Prep:** Morning run, evening strength (squats, lunges, core). Practice long jump technique weekly.",
    },
  },
  crpf: {
    title: "CRPF (Constable / HC / Tradesman)",
    aliases: ["crpf", "central reserve police force"],
    overview:
      "CRPF constable recruitment via SSC CAPFs or direct notifications — CBT, PET/PST, medical, documents.",
    aspects: {
      height:
        "**Height (typical male constable):**\n• General/OBC: about **170 cm** minimum.\n• SC/ST: often **165 cm** relaxation.\n• Always match the exact SSC CAPF or CRPF advertisement you are applying under.",
      age:
        "**Age:** Commonly **18 to 25 years** (post-wise). Education: **10th pass** for constable; higher for HC/trades.",
      pet:
        "**PET:** 5 km run, long jump, high jump, shot put — standards align with SSC GD/CAPF PET pattern. Train endurance first, then explosive jumps.",
      written:
        "**CBT subjects:** Reasoning, GK, Math, Hindi/English. Focus on accuracy under time pressure.",
      medical:
        "**Medical:** CAPF medical standards — vision, hearing, knock knee/flat foot check, tattoo rules.",
      documents:
        "**Documents:** Educational certificates, Aadhaar, category, domicile, photographs.",
      prep:
        "**Prep:** 6 days/week — alternate run and strength; one full PET mock every Sunday.",
    },
  },
  bsf: {
    title: "BSF (Constable / HC / Tradesman)",
    aliases: ["bsf", "border security force"],
    overview:
      "BSF recruitment through SSC CAPFs or BSF notifications with written, PET/PST, medical, and verification.",
    aspects: {
      height:
        "**Height (typical male constable):**\n• General/OBC: about **170 cm**.\n• SC/ST: often **165 cm** (verify notification).\n• Border terrain duty needs good endurance — height rules are strict on measurement day.",
      age:
        "**Age:** Usually **18 to 25 years** for constable posts. Education: **10th** or **12th** as per post.",
      pet:
        "**PET:** 5 km run, long jump, high jump, shot put (SSC CAPF pattern). Build ankle strength for sand/march readiness.",
      written:
        "**Written:** SSC-style CBT — practice previous SSC GD/CAPF papers.",
      medical:
        "**Medical:** Same CAPF medical framework — eyesight, chest, limbs, tattoo policy.",
      documents:
        "**Documents:** Certificates, ID, category, domicile, application printout.",
      prep:
        "**Prep:** Weighted walks/hill sprints help BSF-specific endurance; maintain weekly 5 km time trial.",
    },
  },
  sscgd: {
    title: "SSC GD (General Duty Constable — CAPFs & Delhi Police)",
    aliases: ["ssc gd", "ssc-gd", "sscgd", "ssc constable gd", "delhi police gd", "capf gd"],
    overview:
      "SSC GD Constable exam: Computer Based Test → PET/PST → Medical → Document verification for CAPFs (BSF, CISF, CRPF, ITBP, SSB, AR) and Delhi Police.",
    aspects: {
      height:
        "**Height (male — typical SSC GD benchmark):**\n• General/OBC/EWS: **170 cm** minimum.\n• SC/ST: **165 cm**.\n• Female candidates: separate standard (~157 cm general category — check notification).\n• Chest: **77 cm unexpanded, 82 cm expanded** (male, typical).",
      age:
        "**Age:** **18 to 23 years** (common bracket; verify current SSC GD notification). Education: **10th pass** from recognized board.",
      pet:
        "**PET (male — common qualifying standards):**\n• **5 km run in 24 minutes** (100 marks if faster, partial marks for slower up to cutoff).\n• **Long jump 11 feet** (qualifying).\n• **High jump 3½ feet**.\n• **Shot put 7.26 kg** — **4.5 metres**.\nPractice run 4–5 times/week; aim for **22 min** in training for safety margin.",
      written:
        "**CBT (Computer Based Test):**\n• Reasoning, GK, Elementary Mathematics, Hindi/English.\n• 80 questions, 80 marks, 60 minutes (check latest pattern).\n• Qualifying cutoffs category-wise — aim 35+ raw score safely.",
      medical:
        "**Medical:** Vision 6/6 or 6/9 (better eye), tattoo only on inner forearm (size limits), no varicose veins, piles, knock knee, flat foot beyond limit.",
      documents:
        "**Documents:** 10th certificate & marksheet, Aadhaar, category, domicile, passport photos, signature, and SSC registration.",
      prep:
        "**12-week plan:** Weeks 1–4 CBT basics + 3 km run; Weeks 5–8 full mocks + 5 km progression; Weeks 9–12 PET mocks + revision. Use Exam Prep tab for run timing practice.",
    },
  },
};

const ASPECT_PATTERNS: { id: string; pattern: RegExp; label: string }[] = [
  { id: "height", pattern: /\b(height|tall|cms?\b|feet|foot|inch|minimum height|required height|how tall)\b/i, label: "Height" },
  { id: "weight", pattern: /\b(weight|bmi|overweight|underweight|kg\b|kilogram)\b/i, label: "Weight / BMI" },
  { id: "age", pattern: /\b(age|years?\s*old|age\s*limit|maximum\s*age|minimum\s*age|eligib)\b/i, label: "Age & eligibility" },
  { id: "pet", pattern: /\b(pet|pst|physical\s*test|physical\s*standard|1600|1\.6|5\s*km|push[\s-]?up|pull[\s-]?up|jump|run\s*time)\b/i, label: "PET / PST" },
  { id: "written", pattern: /\b(written|cbt|exam|syllabus|paper|math|reasoning|gk|english|hindi)\b/i, label: "Written exam" },
  { id: "medical", pattern: /\b(medical|eyesight|vision|tattoo|dental|chest|flat\s*foot|knock\s*knee)\b/i, label: "Medical" },
  { id: "documents", pattern: /\b(document|certificate|aadhaar|marksheet|domicile|form)\b/i, label: "Documents" },
  { id: "prep", pattern: /\b(prepare|prep\s*plan|study\s*plan|how\s*to|roadmap|strategy|timetable|tips)\b/i, label: "Preparation" },
];

function normalizeQuery(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\brewuired\b/g, "required")
    .replace(/\brequried\b/g, "required")
    .replace(/\bhieght\b/g, "height")
    .replace(/\bheigth\b/g, "height")
    .replace(/\barmy\b/g, "army")
    .replace(/\barny\b/g, "army")
    .replace(/\bnavy\b/g, "navy")
    .replace(/\bairforce\b/g, "air force")
    .replace(/\bair\s*force\b/g, "air force");
}

function detectForces(query: string): ForceId[] {
  const lower = normalizeQuery(query);
  const found: ForceId[] = [];
  const order: ForceId[] = ["sscgd", "cisf", "crpf", "bsf", "army", "navy", "airforce"];
  for (const id of order) {
    if (FORCE_DATABASE[id].aliases.some((a) => lower.includes(a))) {
      found.push(id);
    }
  }
  if (found.length === 0 && /\bssc\b/.test(lower) && /\bgd\b/.test(lower)) {
    found.push("sscgd");
  }
  return found;
}

function detectAspects(query: string): string[] {
  const aspects: string[] = [];
  for (const { id, pattern } of ASPECT_PATTERNS) {
    if (pattern.test(query)) aspects.push(id);
  }
  if (aspects.length === 0) {
    if (/\b(required|need|criteria|standard|eligibility|qualify)\b/i.test(query)) {
      aspects.push("height", "age", "pet");
    }
  }
  return [...new Set(aspects)];
}

function buildForceAnswer(forceId: ForceId, aspects: string[]): string {
  const force = FORCE_DATABASE[forceId];
  const lines: string[] = [`**${force.title}**\n`, force.overview, ""];

  const keys = aspects.length > 0 ? aspects : ["height", "age", "pet", "prep"];
  for (const key of keys) {
    const text = force.aspects[key];
    if (text) lines.push(text, "");
  }

  lines.push("⚠️ **Important:** Vacancy-wise rules change. Always confirm on the official notification (joinindianarmy.nic.in, joinindiannavy.gov.in, careerairforce.gov.in, ssc.nic.in).");
  return lines.join("\n").trim();
}

const INTENT_HANDLERS: { pattern: RegExp; build: (q: string, ctx?: UserContext | null) => string }[] = [
  {
    pattern: /^\s*(hello|hi|hey|namaste|good\s*(morning|evening|afternoon))\s*[!.?]*\s*$/i,
    build: (_, ctx) =>
      `Hello${ctx?.name ? `, ${ctx.name}` : ""}! I am your Defence Guidance Bot.\n\nAsk me about **Army, Navy, Air Force, CISF, CRPF, BSF, or SSC GD** — height, age, PET, written exam, medical, documents, or preparation plans.\n\nExample: "Army required height" or "SSC GD 5km run standard".`,
  },
  {
    pattern: /\b(thank|thanks|dhanyavad|shukriya)\b/i,
    build: () =>
      "You're welcome! Stay consistent with training and verify every detail from the official notification before your rally/exam. Ask anytime.",
  },
  {
    pattern: /\b(list|tell|show|what).*(force|exam|option)\b/i,
    build: () =>
      "I cover these entries in detail:\n\n• **Indian Army** (Soldier GD / Agniveer)\n• **Indian Navy** (SSR / MR / Agniveer)\n• **Indian Air Force** (Agniveer Vayu)\n• **CISF** Constable / HC\n• **CRPF** Constable / HC\n• **BSF** Constable / HC\n• **SSC GD** (CAPFs & Delhi Police)\n\nAsk about height, age, PET, written syllabus, medical, or prep for any force.",
  },
];

const GENERAL_TOPICS: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["diet", "nutrition", "food", "protein", "meal", "eat"],
    answer:
      "**Diet for defence aspirants:** Protein + complex carbs + vegetables every meal; 3–4L water daily. Pre-workout: banana/oats; post-workout: dal/eggs/milk + rice/roti. See the **Diet Plan** tab in this app.",
  },
  {
    keywords: ["injury", "pain", "shin", "knee", "recovery", "stretch"],
    answer:
      "**Injury prevention:** Increase training load slowly (max 10% weekly). Warm up 10 min, cool down 8 min. Strengthen calves, glutes, core. Sharp pain → rest and see a doctor/physio.",
  },
  {
    keywords: ["motivation", "stress", "anxiety", "fail", "confidence"],
    answer:
      "**Mindset:** Focus on daily small wins — one run, one mock test section, one revision block. Sleep 7–8 hours. Compare only with your yesterday, not others on social media.",
  },
  {
    keywords: ["run", "running", "stamina", "endurance", "1600", "1.6", "5km"],
    answer:
      "**Running plan:** 2 interval sessions + 1 tempo + 1 long easy run per week. Rest 1 day. Use the **Run Tracker** in this app. Target 15–20 seconds better than qualifying time in practice.",
  },
];

function scoreKeywords(query: string, keywords: string[]): number {
  const lower = normalizeQuery(query);
  let score = 0;
  for (const kw of keywords) {
    if (lower.includes(kw)) score += kw.includes(" ") ? 3 : 2;
  }
  return score;
}

function matchGeneralTopics(query: string): string | null {
  let best: { answer: string; score: number } | null = null;
  for (const topic of GENERAL_TOPICS) {
    const score = scoreKeywords(query, topic.keywords);
    if (score > 0 && (!best || score > best.score)) {
      best = { answer: topic.answer, score };
    }
  }
  return best && best.score >= 2 ? best.answer : null;
}

export function getGuidanceReply(query: string, userContext?: UserContext | null): string {
  const trimmed = String(query || "").trim();
  if (!trimmed) {
    return "Type your question — e.g. Army height requirement, SSC GD PET standards, or Navy preparation plan.";
  }

  const normalized = normalizeQuery(trimmed);

  for (const handler of INTENT_HANDLERS) {
    if (handler.pattern.test(trimmed) || handler.pattern.test(normalized)) {
      return handler.build(trimmed, userContext);
    }
  }

  const forces = detectForces(normalized);
  const aspects = detectAspects(normalized);

  if (forces.length > 0) {
    if (forces.length === 1) {
      return buildForceAnswer(forces[0], aspects);
    }
    return forces.map((f) => buildForceAnswer(f, aspects.slice(0, 2))).join("\n\n---\n\n");
  }

  if (aspects.length > 0 && /\b(all|every|compare|difference)\b/i.test(normalized)) {
    const allForces: ForceId[] = ["army", "navy", "airforce", "cisf", "crpf", "bsf", "sscgd"];
    return allForces.map((f) => buildForceAnswer(f, aspects.slice(0, 1))).join("\n\n---\n\n");
  }

  const general = matchGeneralTopics(normalized);
  if (general) return general;

  const name = userContext?.name || "Recruit";
  return `**${name}**, I can answer detailed questions on:\n\n• **Army** — height, age, PET, rally prep\n• **Navy** — SSR/MR, swimming, PFT\n• **Air Force** — Agniveer Vayu, PFT, eyesight\n• **CISF / CRPF / BSF** — CAPF height, PET, CBT\n• **SSC GD** — 170 cm height, 5 km run, CBT syllabus\n\nYou asked: *"${trimmed}"*\n\nPlease mention the force name (e.g. "Army required height" or "CRPF PET standards") so I can give exact details.`;
}
