// Builds cdac_mock_test/data/questions.json and cdac_mock_test/www/data/questions.json
// Ensures: zero duplicate stems, 4 unique options per question, balanced A/B/C/D answer distribution.
const fs = require('fs');
const path = require('path');

const domain1 = require('./domain_cs_1');
const domain2 = require('./domain_cs_2');
const domain3 = require('./domain_cs_3');
const { gk, english } = require('./gk_english');
const { logical, numerical } = require('./reasoning_quant');
const { domainExtra, gkExtra, englishExtra } = require('./extra_questions');
const { enrichQuestion } = require('./enrich_explanations');

// Deterministic PRNG (Mulberry32) for reproducible option shuffling
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20261128);

function normalizeTuple(section, tuple) {
  const [topic, difficulty, question, options, answer, explanation, explanation_ml, question_ml] = tuple;
  if (!question || !Array.isArray(options) || options.length !== 4) {
    throw new Error(`Invalid question in ${section}: ${question}`);
  }
  if (typeof answer !== 'number' || answer < 0 || answer > 3) {
    throw new Error(`Invalid answer index in ${section}: ${question}`);
  }
  const uniqOpts = new Set(options.map(String));
  if (uniqOpts.size !== 4) {
    throw new Error(`Duplicate options in ${section}: ${question} -> ${JSON.stringify(options)}`);
  }

  // Shuffle options deterministically so correct answers distribute evenly across A/B/C/D
  const indexed = options.map((opt, idx) => ({ opt: String(opt), isAns: idx === answer }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  const newAnswer = indexed.findIndex((x) => x.isAns);

  return {
    section,
    topic,
    difficulty,
    question: question.trim(),
    question_ml: question_ml ? question_ml.trim() : '',
    options: indexed.map((x) => x.opt),
    answer: newAnswer,
    explanation: explanation.trim(),
    explanation_ml: (explanation_ml || '').trim(),
  };
}

const allRaw = [
  ...domain1.map((t) => normalizeTuple('Domain Knowledge', t)),
  ...domain2.map((t) => normalizeTuple('Domain Knowledge', t)),
  ...domain3.map((t) => normalizeTuple('Domain Knowledge', t)),
  ...domainExtra.map((t) => normalizeTuple('Domain Knowledge', t)),
  ...gk.map((t) => normalizeTuple('General Knowledge', t)),
  ...gkExtra.map((t) => normalizeTuple('General Knowledge', t)),
  ...english.map((t) => normalizeTuple('English', t)),
  ...englishExtra.map((t) => normalizeTuple('English', t)),
  ...logical.map((t) => normalizeTuple('Logical Reasoning', t)),
  ...numerical.map((t) => normalizeTuple('Numerical Ability', t)),
];

// Deduplicate by exact question text (should be 0 duplicates; fail or warn if any)
const seen = new Set();
const finalBank = [];
let dupes = 0;
for (const item of allRaw) {
  const key = item.section + '||' + item.question.toLowerCase();
  if (seen.has(key)) {
    dupes++;
    continue;
  }
  seen.add(key);
  finalBank.push(enrichQuestion({ id: finalBank.length + 1, ...item }));
}

const secCounts = {};
const ansCounts = [0, 0, 0, 0];
const topicCounts = {};
for (const q of finalBank) {
  secCounts[q.section] = (secCounts[q.section] || 0) + 1;
  ansCounts[q.answer]++;
  const tk = `${q.section} | ${q.topic}`;
  topicCounts[tk] = (topicCounts[tk] || 0) + 1;
}

const rootDir = path.resolve(__dirname, '..');
const dataPath = path.join(rootDir, 'data', 'questions.json');
const wwwDataPath = path.join(rootDir, 'www', 'data', 'questions.json');

fs.writeFileSync(dataPath, JSON.stringify(finalBank, null, 2), 'utf8');
fs.writeFileSync(wwwDataPath, JSON.stringify(finalBank), 'utf8');

console.log(`Built ${finalBank.length} unique questions (skipped ${dupes} duplicates).`);
console.log('Sections:', secCounts);
console.log('Answer index distribution [A,B,C,D]:', ansCounts);
console.log('Distinct topics:', Object.keys(topicCounts).length);
