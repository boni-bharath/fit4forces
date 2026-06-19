/** @typedef {{ title: string; keywords: string[]; answer: string }} ChatTopic */

/** @type {ChatTopic[]} */
export const CHAT_TOPICS = [
  {
    title: "Army",
    keywords: [
      "army", "indian army", "agniveer army", "soldier gd", "soldier technical", "cce",
      "joinindianarmy", "rally", "bharti", "tradesman", "clerk", "nursing assistant",
    ],
    answer:
      "Army prep: prioritize 1.6km run speed, pull-ups, balance and explosive drills. Train with 3 run days + 2 strength days + 1 mobility day weekly. Check your latest official rally/notification for exact PET/PST values by category and region.",
  },
  {
    title: "Navy",
    keywords: ["navy", "indian navy", "agniveer navy", "ssr", "mr", "nausena", "sailor", "artificer"],
    answer:
      "Navy prep: focus on 1.6km run, push-ups, squats, core endurance, and shoulder mobility. Include swim practice if available. Keep documents and medical readiness in order; final standards come from current Indian Navy recruitment notices.",
  },
  {
    title: "Air Force",
    keywords: [
      "air force", "airforce", "indian air force", "iaf", "agniveer vayu", "airmen",
      "y group", "x group", "vayu", "medical assistant air force",
    ],
    answer:
      "Air Force prep: train for 1.6km timing + push-ups + sit-ups + squats with strict form. Add breathing and posture drills for medical readiness. Verify current criteria from official IAF / Agniveervayu notifications before final planning.",
  },
  {
    title: "SSC",
    keywords: ["ssc", "ssc gd", "ssc cgl", "ssc chsl", "ssc mts", "ssc cpo", "constable ssc", "delhi police ssc"],
    answer:
      "SSC strategy: split preparation into Quant + Reasoning + GK/GS + English and daily mock tests. For SSC GD/CAPFs, add PET/PST training (run, jump, consistency). Use previous-year papers and weekly sectional analysis to improve score stability.",
  },
  {
    title: "Railway",
    keywords: ["railway", "rrb", "group d", "ntpc", "alp", "technician railway", "rrb je"],
    answer:
      "Railway exams: prioritize speed-based CBT practice (Math, Reasoning, General Awareness). For Group D/PET roles, add run and lifting readiness drills. Keep revision short and repetitive: formulas, current affairs, and full-length mocks.",
  },
  {
    title: "CAPF Forces",
    keywords: ["cisf", "crpf", "bsf", "itbp", "ssb capf", "assam rifles", "capf", "paramilitary", "cisf head constable"],
    answer:
      "CAPF prep: combine endurance running, jump practice, core strength, and bodyweight conditioning. Track timing and recovery each week. PET/PST numbers and medical conditions can vary by post/category, so always cross-check the latest official notification.",
  },
  {
    title: "NDA/CDS/AFCAT",
    keywords: ["nda", "cds", "afcat", "ota", "ima", "ssb interview", "officer entry", "inet", "coast guard"],
    answer:
      "Officer-entry prep (NDA/CDS/AFCAT): focus equally on written exam accuracy and SSB personality readiness. Build communication, officer-like qualities, current affairs awareness, and group-task stamina along with regular running and strength.",
  },
  {
    title: "Police",
    keywords: ["police", "state police", "si police", "constable police", "up police", "bihar police", "mp police"],
    answer:
      "Police recruitment prep: combine written (Reasoning, GK, Hindi/English) with PET—running, long jump, and strength events per state notification. Practice previous-year papers and maintain weekly mock tests plus 3–4 physical sessions.",
  },
  {
    title: "Agniveer",
    keywords: ["agniveer", "agnipath", "agniveer scheme", "4 year", "enrollment"],
    answer:
      "Agniveer scheme: entry is through force-specific rallies/online applications with PET, medical, and document verification. Training is intense—build run endurance, bodyweight strength, and discipline early. Read the official Agnipath/force notification for age, education, and medical standards.",
  },
  {
    title: "Running",
    keywords: [
      "run", "running", "1.6km", "1600m", "5km", "stamina", "endurance", "timing", "sprint",
      "jog", "cardio", "beep test", "shuttle",
    ],
    answer:
      "Run better with structure: 2 interval sessions + 1 tempo run + 1 long easy run per week. Keep one complete rest day. Warm-up 10 min, cool down 8 min, and progress distance/time gradually to avoid shin pain and overtraining.",
  },
  {
    title: "Strength",
    keywords: [
      "push up", "pull up", "squat", "core", "strength", "physical", "pet", "pst", "fitness",
      "chin up", "burpee", "rope", "high jump", "long jump",
    ],
    answer:
      "Physical-test strength plan: rotate push-ups, pull-ups, squats, lunges, planks, and mobility. Use progressive overload (more reps or better form every week). Keep 7–8h sleep and protein intake consistent for performance improvement.",
  },
  {
    title: "Diet",
    keywords: [
      "diet", "nutrition", "meal", "protein", "weight loss", "weight gain", "food", "calorie",
      "supplement", "water", "hydration", "breakfast", "vegetarian",
    ],
    answer:
      "Defence aspirant diet: each meal should include protein + complex carbs + vegetables. Keep hydration 3–4L/day, reduce fried sugar-heavy foods, and eat pre-workout carbs + post-workout protein. Use the Diet tab for goal-based meal ideas.",
  },
  {
    title: "Injury Prevention",
    keywords: ["injury", "pain", "shin pain", "knee pain", "recovery", "stretch", "mobility", "cramps", "muscle"],
    answer:
      "For pain prevention: reduce sudden training spikes, add ankle/hip mobility, and strengthen calves, glutes, and core. If pain is sharp or persistent, pause high-impact drills and consult a qualified doctor or physiotherapist.",
  },
  {
    title: "Medical Standards",
    keywords: [
      "medical", "eyesight", "vision", "height", "weight", "bmi", "chest", "tattoo", "scar",
      "knock knee", "flat foot", "dental", "blood pressure", "hearing",
    ],
    answer:
      "Medical standards vary by force and entry type. Common checks: height/weight/BMI, chest expansion, vision (with/without glasses per post), hearing, dental health, and no disqualifying deformities. Always refer to the latest official medical standards in your notification—do not rely on hearsay.",
  },
  {
    title: "Documents",
    keywords: [
      "document", "certificate", "aadhaar", "marksheet", "domicile", "caste", "ncc certificate",
      "bonafide", "photo", "application form",
    ],
    answer:
      "Keep originals + photocopies ready: ID proof, education certificates, domicile/category/NCC if applicable, passport photos, and signed application. Match spellings across all documents. Carry extra copies and pens to the rally/exam centre.",
  },
  {
    title: "Eligibility",
    keywords: [
      "eligibility", "age limit", "qualification", "12th", "10th", "graduate", "percentage",
      "marital status", "nationality", "citizen",
    ],
    answer:
      "Eligibility (age, education, nationality) is defined per notification and changes by post. Check minimum/maximum age as on cutoff date, required percentage/subjects, and marital status rules. When in doubt, read the official PDF notification for that specific recruitment.",
  },
  {
    title: "Study Plan",
    keywords: [
      "study plan", "timetable", "schedule", "how to prepare", "roadmap", "strategy", "revision",
      "syllabus", "books", "notes", "mock test",
    ],
    answer:
      "Build a weekly plan: 5–6 study days with subject blocks (Quant, Reasoning, GK, English) + 1 full mock + 3–4 physical sessions. Track weak topics after each mock. Revise formulas and current affairs daily in short bursts (30–45 min).",
  },
  {
    title: "Motivation & Mindset",
    keywords: [
      "motivation", "stress", "anxiety", "fail", "confidence", "discipline", "mindset", "depressed",
      "tired", "give up",
    ],
    answer:
      "Consistency beats intensity: small daily wins (one run, one mock section, one revision block) build confidence. Sleep well, limit comparison on social media, and train with a partner if possible. Setbacks are normal—adjust the plan and continue.",
  },
  {
    title: "SSB & Interview",
    keywords: [
      "ssb", "interview", "gd", "group discussion", "pio", "psychology", "gto", "conference",
      "personality", "officer like qualities", "olq",
    ],
    answer:
      "SSB prep: work on communication, teamwork, and problem-solving in group settings. Stay updated on current affairs and know your bio-data deeply. Practice OIR-style reasoning and stay physically active. Be honest, calm, and cooperative in tasks—OLQs matter more than rehearsed answers.",
  },
  {
    title: "Sleep & Recovery",
    keywords: ["sleep", "rest", "recovery day", "overtraining", "fatigue"],
    answer:
      "Aim for 7–8 hours of sleep for recovery and hormone balance. Take at least one full rest day per week. If performance drops or resting heart rate rises, deload for 3–5 days (light walks, stretching, sleep).",
  },
];

/** @type {{ pattern: RegExp; build: (query: string, ctx?: object) => string }[]} */
export const INTENT_HANDLERS = [
  {
    pattern: /\b(how\s+(long|many)|weeks?|months?|days?)\b.*\b(prepare|prep|ready|train)\b/i,
    build: (query) =>
      `For "${query}": a solid foundation usually needs 8–12 weeks if you are starting from average fitness. Weeks 1–4: build base run volume + basic strength. Weeks 5–8: add intervals and test-specific drills. Weeks 9–12: mock PET/PST simulations under fatigue. Adjust based on your current run time and push-up count.`,
  },
  {
    pattern: /\b(pass|clear|cutoff|qualify)\b/i,
    build: () =>
      "To clear cutoffs: (1) Know exact PET/PST or written cutoffs from the latest notification. (2) Train 10–15% above the minimum standard in practice. (3) Mock the full test order (run → strength → medical readiness). (4) Fix weak events first—usually run timing and pull-ups.",
  },
  {
    pattern: /\b(best|which).*(book|resource|app|youtube|channel)\b/i,
    build: () =>
      "Resources: official notification PDF + previous-year papers are primary. For GK/GS use a standard yearbook and daily news (15–20 min). For Quant/Reasoning, one standard book plus daily practice beats collecting many books. For running, use the Run Tracker here and progress weekly.",
  },
  {
    pattern: /\b(hello|hi|hey|namaste|good morning|good evening)\b/i,
    build: (_, ctx) =>
      `Hello${ctx?.name ? `, ${ctx.name}` : ""}! I'm your Defence Guidance Bot. Ask me anything about forces recruitment, physical tests, study plans, diet, medical standards, or motivation—I will help you plan your next step.`,
  },
  {
    pattern: /\b(thank|thanks|dhanyavad)\b/i,
    build: () =>
      "You're welcome, soldier. Stay consistent—train smart, recover well, and check official notifications before every stage. Ask anytime you need clarity.",
  },
];

/**
 * @param {string} query
 * @param {ChatTopic} topic
 */
function scoreTopic(query, topic) {
  const lower = query.toLowerCase();
  const tokens = lower
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);

  let score = 0;
  for (const kw of topic.keywords) {
    if (lower.includes(kw)) {
      score += kw.includes(" ") ? 3 : 2;
      continue;
    }
    for (const token of tokens) {
      if (kw.includes(token) || token.includes(kw)) score += 1;
      if (token.length >= 4 && kw.length >= 4) {
        const prefix = token.slice(0, 4);
        if (kw.startsWith(prefix) || token.startsWith(kw.slice(0, 4))) score += 0.5;
      }
    }
  }
  return score;
}

/**
 * @param {string} query
 * @param {{ name?: string; goals?: string[] } | null} [userContext]
 */
export function getKnowledgeReply(query, userContext) {
  const trimmed = String(query || "").trim();
  if (!trimmed) {
    return "Please type your question—I am here to help with defence preparation, exams, fitness, and strategy.";
  }

  for (const handler of INTENT_HANDLERS) {
    if (handler.pattern.test(trimmed)) {
      return handler.build(trimmed, userContext);
    }
  }

  const scored = CHAT_TOPICS.map((topic) => ({ topic, score: scoreTopic(trimmed, topic) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0 && scored[0].score >= 2) {
    const top = scored[0];
    const related = scored.slice(1, 3).filter((s) => s.score >= top.score * 0.5);
    let reply = top.topic.answer;
    if (related.length > 0) {
      const extras = related.map((r) => `**${r.topic.title}:** ${r.topic.answer}`).join("\n\n");
      reply += `\n\n**Also relevant:**\n${extras}`;
    }
    return personalize(reply, userContext, trimmed);
  }

  return synthesizeGeneralAnswer(trimmed, userContext);
}

/**
 * @param {string} answer
 * @param {{ name?: string; goals?: string[] } | null} [userContext]
 * @param {string} query
 */
function personalize(answer, userContext, query) {
  const goals = userContext?.goals?.length ? userContext.goals.join(", ") : null;
  if (!goals) return answer;
  return `${answer}\n\n*Tailored note:* Your profile goals (${goals}) align with this—prioritize events and written subjects that appear in those entries.`;
}

/**
 * @param {string} query
 * @param {{ name?: string; goals?: string[] } | null} [userContext]
 */
function synthesizeGeneralAnswer(query, userContext) {
  const name = userContext?.name || "Recruit";
  const goals = userContext?.goals?.length ? userContext.goals.join(", ") : "your chosen defence path";

  const wordHints = query
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 4)
    .slice(0, 6)
    .join(", ");

  return `Thanks for your question, ${name}.

You asked: "${query}"

Here is practical guidance aligned with **Fit4Forces** and **${goals}**:

1. **Define the exact target** — Which force/exam/post? (Army, Navy, Air Force, SSC, Railway, CAPF, Police, NDA, etc.) Download the latest official notification PDF.
2. **Split preparation** — Written (if applicable): daily subject blocks + weekly mock. Physical: run timing, strength events, and recovery.
3. **Measure weekly** — Log run time, push-ups/pull-ups, and mock scores. Improve the weakest metric first.
4. **Medical & documents** — Verify height, vision, and document checklist early to avoid last-minute disqualification.
5. **Official sources only** — Use joinindianarmy.nic.in, joinindiannavy.gov.in, careerairforce.gov.in, ssc.nic.in, rrbcdg.gov.in, etc.

${wordHints ? `Based on keywords in your question (${wordHints}), also explore the related sections in this app: Run Tracker, Exercises, Diet Plan, and Exam Prep.\n\n` : ""}If you share your specific exam/force and timeline (e.g. "12 weeks to Army rally"), I can suggest a more detailed week-by-week plan.`;
}
