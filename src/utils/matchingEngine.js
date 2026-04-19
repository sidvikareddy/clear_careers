const WW_DIMENSIONS = [
  "Tech",
  "Creative",
  "People",
  "Discovery",
  "Builder",
  "Justice",
  "Teaching",
  "Nature",
  "Compete",
];

const HW_DIMENSIONS = [
  "Analytical",
  "Creative Exec",
  "Relational",
  "Deep Research",
  "Hands On",
  "Strategic",
  "Performance",
];

const MW_DIMENSIONS = [
  "Build Lasting",
  "Artistic Mark",
  "Human Impact",
  "Discovery",
  "Empire Builder",
  "Justice Fighter",
  "Mentor Legacy",
];

const SIGNAL_MAP = {
  Tech: ["Cluster 1"],
  Creative: ["Cluster 3"],
  People: ["Cluster 2"],
  Discovery: ["Cluster 5"],
  Builder: ["Cluster 4", "Cluster 1"],
  Justice: ["Cluster 6"],
  Teaching: ["Cluster 2"],
  Nature: ["Cluster 5"],
  Compete: ["Cluster 4"],
};

const STAGE_LABELS = {
  1: "STAGE 1: WHAT PULLS YOU",
  2: "STAGE 1: WHAT PULLS YOU",
  3: "STAGE 1: WHAT PULLS YOU",
  4: "STAGE 1: WHAT PULLS YOU",
  5: "STAGE 1: WHAT PULLS YOU",
  6: "STAGE 2: HOW YOU THINK",
  7: "STAGE 2: HOW YOU THINK",
  8: "STAGE 2: HOW YOU THINK",
  9: "STAGE 2: HOW YOU THINK",
  10: "STAGE 2: HOW YOU THINK",
  11: "STAGE 3: WHAT YOU VALUE",
  12: "STAGE 3: WHAT YOU VALUE",
  13: "STAGE 3: WHAT YOU VALUE",
  14: "STAGE 3: WHAT YOU VALUE",
  15: "STAGE 3: WHAT YOU VALUE",
};

export const ASSESSMENT_QUESTIONS = [
  {
    id: 1,
    stage: STAGE_LABELS[1],
    prompt:
      "You have one completely free afternoon. No obligations, no phone notifications. What do you actually end up doing?",
    options: [
      { key: "A", text: "I start building or fixing something - a project, a gadget, code, a design, anything physical or digital" },
      { key: "B", text: "I go deep on something I'm curious about - an article, a documentary, a rabbit hole online" },
      { key: "C", text: "I spend it with people - a friend, family, anyone to talk and laugh with" },
      { key: "D", text: "I create something - write, draw, make music, imagine a story, design something" },
      { key: "E", text: "I go outside - move, explore, play sport, be somewhere that isn't indoors" },
    ],
  },
  {
    id: 2,
    stage: STAGE_LABELS[2],
    prompt: "A news headline completely stops your scroll. Which one is it?",
    options: [
      { key: "A", text: "Scientists discover why certain people are immune to a virus that kills millions" },
      { key: "B", text: "A 24-year-old built an app that's changing how farmers sell crops in rural India" },
      { key: "C", text: "A new study shows why teenagers in your city feel more anxious than ever before" },
      { key: "D", text: "An architect designed a building that generates more energy than it uses" },
      { key: "E", text: "A journalist's 3-year investigation exposes corruption inside the country's largest bank" },
      { key: "F", text: "A musician from a small village in Odisha just became the most streamed artist in Asia" },
    ],
  },
  {
    id: 3,
    stage: STAGE_LABELS[3],
    prompt: "Your school gives you a full week off and tells you to 'learn something useful.' What do you actually do with it?",
    options: [
      { key: "A", text: "Learn to code, build a small app, or make something technical that works" },
      { key: "B", text: "Read everything I can about a topic that's been nagging at me for months" },
      { key: "C", text: "Volunteer somewhere - a clinic, an NGO, anywhere I can actually help people" },
      { key: "D", text: "Make something creative - a short film, a design project, a piece of writing" },
      { key: "E", text: "Shadow someone whose work I find fascinating and watch what they actually do all day" },
      { key: "F", text: "Start something - a small business idea, a community project, anything I can run myself" },
    ],
  },
  {
    id: 4,
    stage: STAGE_LABELS[4],
    prompt: "A friend is trying to solve a problem and asks for your help. Which kind of problem do you secretly enjoy the most?",
    options: [
      { key: "A", text: "Something broken that needs to be diagnosed and fixed - find the cause, solve it" },
      { key: "B", text: "A people situation - someone hurt, a conflict, a relationship that needs careful handling" },
      { key: "C", text: "A creative challenge - how to present something, design something, make it look good" },
      { key: "D", text: "A strategy question - what should they do next, what's the best move in a complicated situation" },
      { key: "E", text: "A research puzzle - they need information they can't find, and I'll find it" },
    ],
  },
  {
    id: 5,
    stage: STAGE_LABELS[5],
    prompt: "Imagine you're 30. You just had a day of work that left you feeling genuinely alive. What happened that day?",
    options: [
      { key: "A", text: "I figured something out that had been stumping me - a complex problem clicked into place" },
      { key: "B", text: "I had a conversation that changed how someone saw their situation - I could see the shift happen" },
      { key: "C", text: "I made something that didn't exist before - by the end of the day it was real" },
      { key: "D", text: "I was in the middle of action - fast decisions, high stakes, something that mattered in real time" },
      { key: "E", text: "I worked on something that I know will take years to see results - and I'm okay with that" },
    ],
  },
  {
    id: 6,
    stage: STAGE_LABELS[6],
    prompt: "You are given a complex task with no instructions. Just a goal and a deadline. What's your honest first move?",
    options: [
      { key: "A", text: "Break it into steps. Make a plan. Figure out what I need to know before I start doing" },
      { key: "B", text: "Start immediately - I learn best by doing and adjusting as I go" },
      { key: "C", text: "Talk to someone who's done something similar - their experience is faster than figuring it out alone" },
      { key: "D", text: "Research deeply first - I want to understand the full picture before touching anything" },
      { key: "E", text: "Ask what a good result looks like - I need to know what success means before I begin" },
    ],
  },
  {
    id: 7,
    stage: STAGE_LABELS[7],
    prompt: "Your group project produces a terrible result. Everyone's moving on. What do you do?",
    options: [
      { key: "A", text: "I want to understand what went wrong. I can't move on without knowing the reason" },
      { key: "B", text: "I'm already thinking about how to fix it or redo the part I was responsible for" },
      { key: "C", text: "I check in with the team - are we all okay? Sometimes the process matters more than the output" },
      { key: "D", text: "I accept it and move forward. Not everything has to be perfect, especially in groups" },
      { key: "E", text: "I'm quietly frustrated but I note what I'd do differently next time and file it away" },
    ],
  },
  {
    id: 8,
    stage: STAGE_LABELS[8],
    prompt: "Which of these work environments would you thrive in?",
    options: [
      { key: "A", text: "Quiet, focused, mostly solo - deep work with minimal interruption for long stretches" },
      { key: "B", text: "A small, close team where you know everyone and work is collaborative every day" },
      { key: "C", text: "Constantly changing - new people, new locations, new problems every week" },
      { key: "D", text: "In the field, outdoors, or on-site - not tied to a desk or a screen" },
      { key: "E", text: "A large organisation with structure, clear roles, and a system that functions" },
      { key: "F", text: "My own thing - I set the rules, the schedule, and the direction" },
    ],
  },
  {
    id: 9,
    stage: STAGE_LABELS[9],
    prompt: "Someone confidently tells you something that doesn't sound right to you. What do you actually do?",
    options: [
      { key: "A", text: "I politely push back - I can't let something incorrect pass without saying something" },
      { key: "B", text: "I ask questions to understand their reasoning before forming a view" },
      { key: "C", text: "I make a mental note to check it later - I don't want to create friction in the moment" },
      { key: "D", text: "I trust them if they seem knowledgeable - my discomfort might just be my own ignorance" },
      { key: "E", text: "It depends on the context. In public, I stay quiet. In private, I'd address it" },
    ],
  },
  {
    id: 10,
    stage: STAGE_LABELS[10],
    prompt: "Two paths, same pay, same prestige. Which do you choose?",
    options: [
      { key: "A", text: "Clear role, defined responsibilities, stable environment, predictable growth" },
      { key: "B", text: "Ambiguous role, you define what it becomes, uncertain but high potential" },
    ],
  },
  {
    id: 11,
    stage: STAGE_LABELS[11],
    prompt: "At the end of a really good year of work, which of these would make you feel like it mattered?",
    options: [
      { key: "A", text: "I solved a problem that was genuinely hard - and now it's solved" },
      { key: "B", text: "I changed how someone sees themselves or their situation - I can see the difference in them" },
      { key: "C", text: "I built something that thousands of people are now using" },
      { key: "D", text: "I contributed to understanding something the world didn't understand before" },
      { key: "E", text: "I made something beautiful or meaningful and people felt it" },
      { key: "F", text: "I grew something - a team, a business, a community - from small to significant" },
    ],
  },
  {
    id: 12,
    stage: STAGE_LABELS[12],
    prompt: "Something in your city feels deeply unfair to you. What is your natural response?",
    options: [
      { key: "A", text: "I research it - I want to understand the full picture before I form a strong opinion" },
      { key: "B", text: "I talk about it - raise awareness, get people thinking, start conversations" },
      { key: "C", text: "I look for something practical I can do - even a small action feels better than nothing" },
      { key: "D", text: "I feel it deeply and want to express it - write, create, capture what this feels like" },
      { key: "E", text: "I want to change the system that's causing it - go where the decisions are made" },
    ],
  },
  {
    id: 13,
    stage: STAGE_LABELS[13],
    prompt: "Honestly, what do people come to you for?",
    options: [
      { key: "A", text: "To fix or figure something out. I'm the one who solves problems" },
      { key: "B", text: "To talk. People feel heard and understood around me" },
      { key: "C", text: "To get things done. I'm reliable and I follow through" },
      { key: "D", text: "To see things differently. I notice what others miss" },
      { key: "E", text: "To feel excited about something. I bring energy to a room" },
    ],
  },
  {
    id: 14,
    stage: STAGE_LABELS[14],
    prompt: "A new technology makes a traditional skill completely unnecessary. You feel:",
    options: [
      { key: "A", text: "Excited - progress always creates more than it destroys. I want to understand the new thing" },
      { key: "B", text: "Conflicted - both things have value and something real is being lost" },
      { key: "C", text: "Concerned - some things should be protected even if they're inefficient" },
      { key: "D", text: "Curious about both - I want to understand the technology AND why the old skill mattered" },
      { key: "E", text: "Practical - what matters is what works now. Nostalgia isn't a career strategy" },
    ],
  },
  {
    id: 15,
    stage: STAGE_LABELS[15],
    prompt: "Which of these sentences feels most like something you might actually say?",
    options: [
      { key: "A", text: "I need to understand how this works before I can do anything with it." },
      { key: "B", text: "Tell me about the people affected by this - that's what makes it real to me." },
      { key: "C", text: "I don't know yet - let me try something and see what happens." },
      { key: "D", text: "What's the plan? I work best when we have a clear structure." },
      { key: "E", text: "I want to make something that lasts - something with my name on it." },
      { key: "F", text: "What's the fastest way to get this to the people who need it?" },
    ],
  },
];

const QUESTION_WEIGHTS = {
  1: 22,
  2: 22,
  3: 22,
  5: 43,
  7: 35,
  4: 34,
  6: 33,
  8: 24,
  9: 24,
  10: 24,
  11: 24,
  12: 24,
  13: 24,
  14: 24,
  15: 24,
};

const CONTRIBUTIONS = {
  1: {
    A: { ww: { Tech: 1 }, hw: { "Hands On": 0.6, Analytical: 0.4 } },
    B: { ww: { Discovery: 1 }, hw: { "Deep Research": 1 } },
    C: { ww: { People: 1 }, hw: { Relational: 1 } },
    D: { ww: { Creative: 1 }, hw: { "Creative Exec": 1 } },
    E: { ww: { Nature: 1 }, hw: { "Hands On": 1 } },
  },
  2: {
    A: { ww: { Discovery: 1 }, hw: { "Deep Research": 1 } },
    B: { ww: { Tech: 0.7, Builder: 0.3 }, hw: { Strategic: 0.5, Analytical: 0.5 } },
    C: { ww: { People: 0.7, Justice: 0.3 }, hw: { Relational: 0.5, "Deep Research": 0.5 } },
    D: { ww: { Builder: 0.6, Creative: 0.4 }, hw: { "Creative Exec": 0.6, Strategic: 0.4 } },
    E: { ww: { Justice: 0.7, Discovery: 0.3 }, hw: { "Deep Research": 0.7, Analytical: 0.3 } },
    F: { ww: { Creative: 1 }, hw: { Performance: 1 } },
  },
  3: {
    A: { ww: { Tech: 1 }, hw: { Analytical: 1 } },
    B: { ww: { Discovery: 1 }, hw: { "Deep Research": 1 } },
    C: { ww: { People: 0.7, Justice: 0.3 }, mw: { "Human Impact": 1 } },
    D: { ww: { Creative: 1 }, mw: { "Artistic Mark": 1 } },
    E: { ww: { Discovery: 0.6, People: 0.4 }, hw: { Relational: 0.5, "Deep Research": 0.5 } },
    F: { ww: { Builder: 0.8, Compete: 0.2 }, mw: { "Empire Builder": 1 } },
  },
  4: {
    A: { ww: { Tech: 0.8, Builder: 0.2 }, hw: { Analytical: 1 } },
    B: { ww: { People: 1 }, hw: { Relational: 1 } },
    C: { ww: { Creative: 1 }, hw: { "Creative Exec": 1 } },
    D: { ww: { Builder: 1 }, hw: { Strategic: 1 } },
    E: { ww: { Discovery: 1 }, hw: { "Deep Research": 1 } },
  },
  5: {
    A: { ww: { Discovery: 1 }, hw: { Analytical: 1 } },
    B: { ww: { People: 1 }, mw: { "Human Impact": 1 } },
    C: { ww: { Builder: 1 }, mw: { "Build Lasting": 1 } },
    D: { ww: { Compete: 1 }, hw: { Strategic: 0.6, Performance: 0.4 } },
    E: { ww: { Discovery: 0.6, Builder: 0.4 }, mw: { "Build Lasting": 1 } },
  },
  6: {
    A: { hw: { "Deep Research": 1 } },
    B: { hw: { "Hands On": 1 } },
    C: { hw: { Relational: 1 } },
    D: { hw: { Analytical: 1 } },
    E: { hw: { Strategic: 1 } },
  },
  7: {
    A: { ww: { Discovery: 1 }, hw: { Analytical: 1 } },
    B: { ww: { Builder: 1 }, hw: { "Hands On": 1 } },
    C: { ww: { People: 1 }, hw: { Relational: 1 } },
    D: { ww: { Builder: 0.4, Compete: 0.6 }, hw: { Strategic: 1 } },
    E: { ww: { Discovery: 1 }, hw: { Analytical: 0.6, "Deep Research": 0.4 } },
  },
  8: {
    A: { hw: { "Deep Research": 0.7, Analytical: 0.3 } },
    B: { ww: { People: 1 }, hw: { Relational: 1 } },
    C: { ww: { Compete: 0.7, Builder: 0.3 }, hw: { Performance: 0.6, Strategic: 0.4 } },
    D: { ww: { Nature: 1 }, hw: { "Hands On": 0.7, Strategic: 0.3 } },
    E: { ww: { Builder: 1 }, hw: { Strategic: 1 } },
    F: { ww: { Builder: 0.6, Compete: 0.4 }, hw: { Strategic: 0.6, Analytical: 0.4 } },
  },
  9: {
    A: { ww: { Justice: 0.8, Discovery: 0.2 }, hw: { Analytical: 0.6, Strategic: 0.4 } },
    B: { ww: { Discovery: 1 }, hw: { "Deep Research": 1 } },
    C: { ww: { People: 1 }, hw: { Relational: 1 } },
    D: { ww: { Creative: 1 }, hw: { "Creative Exec": 0.5, Strategic: 0.5 } },
    E: { ww: { Builder: 0.5, Discovery: 0.5 }, hw: { Strategic: 1 } },
  },
  11: {
    A: { mw: { "Build Lasting": 1 }, hw: { Analytical: 0.5 } },
    B: { ww: { People: 0.5, Teaching: 0.5 }, mw: { "Human Impact": 1 } },
    C: { ww: { Builder: 1 }, mw: { "Empire Builder": 1 } },
    D: { ww: { Discovery: 1 }, mw: { Discovery: 1 } },
    E: { ww: { Creative: 1 }, mw: { "Artistic Mark": 1 } },
    F: { ww: { Builder: 0.7, People: 0.3 }, mw: { "Empire Builder": 0.6, "Build Lasting": 0.4 } },
  },
  12: {
    A: { ww: { Discovery: 1 }, hw: { "Deep Research": 1 }, mw: { Discovery: 1 } },
    B: { ww: { People: 1 }, hw: { Relational: 1 }, mw: { "Human Impact": 1 } },
    C: { ww: { Justice: 0.6, Builder: 0.4 }, hw: { "Hands On": 1 }, mw: { "Justice Fighter": 0.7, "Human Impact": 0.3 } },
    D: { ww: { Creative: 1 }, hw: { "Creative Exec": 1 }, mw: { "Artistic Mark": 1 } },
    E: { ww: { Justice: 1 }, hw: { Strategic: 1 }, mw: { "Justice Fighter": 1 } },
  },
  13: {
    A: { ww: { Tech: 0.8, Discovery: 0.2 }, hw: { Analytical: 1 }, mw: { "Build Lasting": 1 } },
    B: { ww: { People: 1 }, hw: { Relational: 1 }, mw: { "Human Impact": 1 } },
    C: { ww: { Builder: 1 }, hw: { Strategic: 1 }, mw: { "Empire Builder": 1 } },
    D: { ww: { Discovery: 0.6, Creative: 0.4 }, hw: { "Deep Research": 0.6, "Creative Exec": 0.4 }, mw: { Discovery: 1 } },
    E: { ww: { Compete: 0.6, Creative: 0.4 }, hw: { Performance: 1 }, mw: { "Artistic Mark": 0.5, "Empire Builder": 0.5 } },
  },
  14: {
    A: { ww: { Tech: 0.6, Discovery: 0.4 }, mw: { Discovery: 1 } },
    B: { ww: { Creative: 0.5, People: 0.5 }, mw: { "Human Impact": 0.5, "Artistic Mark": 0.5 } },
    C: { ww: { Justice: 1 }, mw: { "Justice Fighter": 1 } },
    D: { ww: { Discovery: 1 }, hw: { "Deep Research": 1 }, mw: { Discovery: 1 } },
    E: { ww: { Builder: 1 }, hw: { Strategic: 1 }, mw: { "Build Lasting": 1 } },
  },
  15: {
    A: { ww: { Discovery: 1 }, hw: { "Deep Research": 1 } },
    B: { ww: { People: 1 }, mw: { "Human Impact": 1 } },
    C: { ww: { Builder: 1 }, hw: { "Hands On": 1 } },
    D: { ww: { Builder: 0.7, Compete: 0.3 }, hw: { Strategic: 1 } },
    E: { ww: { Builder: 1 }, mw: { "Build Lasting": 1 } },
    F: { ww: { People: 0.6, Justice: 0.4 }, hw: { Strategic: 0.5, Performance: 0.5 }, mw: { "Human Impact": 0.7, "Justice Fighter": 0.3 } },
  },
};

const CLUSTER_BASE_SIGNATURES = {
  "Cluster 1": {
    ww: { Tech: 62, Builder: 20, Discovery: 18 },
    hw: { Analytical: 40, "Hands On": 20, Strategic: 20, "Deep Research": 20 },
    mw: { "Build Lasting": 40, Discovery: 20, "Empire Builder": 25, "Mentor Legacy": 15 },
  },
  "Cluster 2": {
    ww: { People: 45, Teaching: 30, Justice: 10, Nature: 15 },
    hw: { Relational: 42, Strategic: 22, "Deep Research": 18, "Creative Exec": 18 },
    mw: { "Human Impact": 45, "Mentor Legacy": 28, "Justice Fighter": 12, "Build Lasting": 15 },
  },
  "Cluster 3": {
    ww: { Creative: 68, People: 12, Compete: 20 },
    hw: { "Creative Exec": 48, Performance: 28, Relational: 12, Strategic: 12 },
    mw: { "Artistic Mark": 55, "Build Lasting": 20, "Empire Builder": 25 },
  },
  "Cluster 4": {
    ww: { Builder: 40, Compete: 35, Tech: 25 },
    hw: { Strategic: 38, Analytical: 30, Performance: 12, Relational: 20 },
    mw: { "Empire Builder": 50, "Build Lasting": 30, "Mentor Legacy": 20 },
  },
  "Cluster 5": {
    ww: { Nature: 42, Discovery: 40, People: 18 },
    hw: { "Deep Research": 34, "Hands On": 28, Analytical: 20, Relational: 18 },
    mw: { Discovery: 36, "Human Impact": 34, "Build Lasting": 30 },
  },
  "Cluster 6": {
    ww: { Justice: 50, People: 28, Teaching: 22 },
    hw: { Strategic: 30, Relational: 28, "Deep Research": 22, Performance: 20 },
    mw: { "Justice Fighter": 50, "Human Impact": 20, "Mentor Legacy": 20, "Build Lasting": 10 },
  },
};

const WW_KEYWORDS = {
  Tech: ["software", "ai", "machine", "data", "cloud", "developer", "engineer", "cyber", "code", "robot"],
  Creative: ["design", "art", "film", "music", "writer", "content", "visual", "media", "fashion"],
  People: ["therapy", "counselling", "patient", "community", "social", "healthcare", "teaching"],
  Discovery: ["research", "analysis", "scientist", "lab", "investigate", "insight"],
  Builder: ["product", "business", "operations", "manager", "startup", "entrepreneur"],
  Justice: ["law", "policy", "compliance", "forensic", "rights", "ethics", "governance"],
  Teaching: ["teacher", "mentor", "trainer", "education", "coach"],
  Nature: ["environment", "sustainability", "agri", "food", "climate", "wildlife", "earth"],
  Compete: ["sales", "trading", "gaming", "sports", "performance", "growth", "revenue"],
};

const HW_KEYWORDS = {
  Analytical: ["analysis", "sql", "math", "debug", "logic", "optimization", "modeling"],
  "Creative Exec": ["design", "creative", "story", "ideation", "content", "branding"],
  Relational: ["counselling", "client", "stakeholder", "people", "team", "community"],
  "Deep Research": ["research", "study", "investigation", "evidence", "lab", "paper"],
  "Hands On": ["build", "field", "maintenance", "deployment", "repair", "hands-on"],
  Strategic: ["strategy", "roadmap", "planning", "lead", "management", "decision"],
  Performance: ["present", "public", "stage", "competition", "pitch", "speaking"],
};

const MW_KEYWORDS = {
  "Build Lasting": ["impact", "systems", "long-term", "infrastructure", "legacy", "lasting"],
  "Artistic Mark": ["creative", "design", "express", "story", "aesthetic", "art"],
  "Human Impact": ["help", "heal", "support", "care", "community", "wellbeing"],
  Discovery: ["discover", "research", "innovate", "investigate", "knowledge"],
  "Empire Builder": ["business", "growth", "revenue", "entrepreneur", "leadership", "scale"],
  "Justice Fighter": ["justice", "law", "rights", "ethics", "policy", "governance"],
  "Mentor Legacy": ["teach", "mentor", "coach", "guide", "educate"],
};

function toNumber(value, fallback = 0) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : fallback;
  }

  const text = String(value ?? "").trim();
  if (!text) return fallback;

  const match = text.match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : fallback;
}

function initVector(keys) {
  return keys.reduce((acc, key) => {
    acc[key] = 0;
    return acc;
  }, {});
}

function addWeighted(contribution, targetVector, weight) {
  if (!contribution) return;
  Object.entries(contribution).forEach(([key, value]) => {
    if (!(key in targetVector)) return;
    targetVector[key] += value * weight;
  });
}

function normalizeTo100(vector) {
  const total = Object.values(vector).reduce((sum, value) => sum + value, 0);
  if (!total) return vector;

  const normalized = {};
  Object.entries(vector).forEach(([key, value]) => {
    normalized[key] = (value / total) * 100;
  });
  return normalized;
}

function topDimension(vector) {
  return Object.entries(vector).sort((a, b) => b[1] - a[1])[0]?.[0] || "";
}

function vectorSimilarity(studentVector, careerVector) {
  const dimensions = Object.keys(studentVector);
  const overlap = dimensions.reduce(
    (sum, key) => sum + Math.min(studentVector[key] || 0, careerVector[key] || 0),
    0
  );
  return Math.max(0, Math.min(1, overlap / 100));
}

function createBaseSignature(cluster) {
  const base = CLUSTER_BASE_SIGNATURES[cluster] || CLUSTER_BASE_SIGNATURES["Cluster 1"];
  return {
    ww: { ...initVector(WW_DIMENSIONS), ...(base.ww || {}) },
    hw: { ...initVector(HW_DIMENSIONS), ...(base.hw || {}) },
    mw: { ...initVector(MW_DIMENSIONS), ...(base.mw || {}) },
  };
}

function bumpByKeywords(text, vector, dictionary, bump = 6) {
  Object.entries(dictionary).forEach(([dimension, words]) => {
    const hits = words.reduce((count, keyword) => {
      return text.includes(keyword) ? count + 1 : count;
    }, 0);

    if (hits > 0) {
      vector[dimension] += hits * bump;
    }
  });
}

function careerText(career) {
  return [
    career["Career Name"],
    career["One-Line Summary"],
    career["What They Do"],
    career["Industries"],
    career["Core Skills"],
    career["Who Should Choose"],
    career["Verdict"],
  ]
    .join(" ")
    .toLowerCase();
}

function buildCareerSignature(career) {
  const signature = createBaseSignature(String(career.Cluster || "Cluster 1"));
  const text = careerText(career);

  bumpByKeywords(text, signature.ww, WW_KEYWORDS, 7);
  bumpByKeywords(text, signature.hw, HW_KEYWORDS, 6);
  bumpByKeywords(text, signature.mw, MW_KEYWORDS, 6);

  return {
    ww: normalizeTo100(signature.ww),
    hw: normalizeTo100(signature.hw),
    mw: normalizeTo100(signature.mw),
  };
}

function isRiskyCareer(career) {
  const stability = toNumber(career["Stability Score"], 7);
  const stress = toNumber(career["Stress Level"], 6);
  const text = careerText(career);

  return (
    stability <= 6 ||
    stress >= 7 ||
    ["startup", "trading", "gaming", "actor", "founder", "blockchain", "freelance"].some((k) =>
      text.includes(k)
    )
  );
}

function isLowAcceptanceCareer(career) {
  const text = careerText(career);
  return ["film", "music", "gaming", "fashion", "content", "artist", "influencer"].some((k) =>
    text.includes(k)
  );
}

function isHighAcceptanceCareer(career) {
  const text = careerText(career);
  return ["engineer", "doctor", "medicine", "law", "government", "civil", "bank"].some((k) =>
    text.includes(k)
  );
}

function isHighCostCareer(career) {
  const text = careerText(career);
  return ["mbbs", "medicine", "pilot", "law", "phd"].some((k) => text.includes(k));
}

function isAnchorCareer(career) {
  const stability = toNumber(career["Stability Score"], 7);
  const demand = String(career["Demand Level"] || "").toLowerCase();
  return stability >= 8 && (isHighAcceptanceCareer(career) || demand.includes("high"));
}

function riskModifier(q10Answer, career) {
  const risky = isRiskyCareer(career);
  if (!q10Answer) return 1;

  switch (q10Answer) {
    case "A":
      return risky ? 0.85 : 1.04;
    case "B":
      return risky ? 1.07 : 0.96;
    default:
      return 1;
  }
}

function familyModifier(q12Answer, career) {
  if (!q12Answer) return 1;

  const text = careerText(career);
  const matches = {
    A: ["research", "analysis", "scientist", "lab", "investigate", "evidence"],
    B: ["people", "community", "teacher", "counsel", "healthcare", "social"],
    C: ["service", "hands-on", "operations", "field", "repair", "build"],
    D: ["creative", "design", "story", "media", "art", "music"],
    E: ["law", "policy", "rights", "governance", "justice", "advocacy"],
  };

  const boost = matches[q12Answer] || [];
  return boost.some((keyword) => text.includes(keyword)) ? 1.08 : 0.98;
}

function budgetModifier(q13Answer, career) {
  if (!q13Answer) return 1;

  const text = careerText(career);
  const matches = {
    A: ["software", "data", "engineer", "tech", "analysis", "research"],
    B: ["people", "community", "teacher", "patient", "client", "social"],
    C: ["business", "manager", "operations", "startup", "entrepreneur", "lead"],
    D: ["research", "design", "creative", "content", "artist", "innovation"],
    E: ["performance", "sales", "media", "creative", "energy", "growth"],
  };

  const boost = matches[q13Answer] || [];
  return boost.some((keyword) => text.includes(keyword)) ? 1.07 : 0.99;
}

function streamModifier(q15Answer, careerSignature) {
  if (!q15Answer) return 1;

  switch (q15Answer) {
    case "A":
      return (careerSignature.hw.Analytical || 0) >= 20 || (careerSignature.mw.Discovery || 0) >= 20 ? 1.05 : 0.98;
    case "B":
      return (careerSignature.ww.People || 0) >= 18 || (careerSignature.mw["Human Impact"] || 0) >= 18 ? 1.06 : 0.98;
    case "C":
      return (careerSignature.ww.Builder || 0) >= 20 || (careerSignature.hw["Hands On"] || 0) >= 16 ? 1.05 : 0.98;
    case "D":
      return (careerSignature.hw.Strategic || 0) >= 20 ? 1.05 : 0.98;
    case "E":
      return (careerSignature.mw["Build Lasting"] || 0) >= 20 ? 1.06 : 0.98;
    case "F":
      return (careerSignature.ww.People || 0) >= 18 || (careerSignature.mw["Human Impact"] || 0) >= 18 ? 1.05 : 0.98;
    default:
      return 1;
  }
}

function buildStudentProfile(answers) {
  const ww = initVector(WW_DIMENSIONS);
  const hw = initVector(HW_DIMENSIONS);
  const mw = initVector(MW_DIMENSIONS);

  Object.entries(CONTRIBUTIONS).forEach(([qidText, optionMap]) => {
    const qid = Number(qidText);
    const selected = answers[qid];
    if (!selected || !optionMap[selected]) return;

    const weight = QUESTION_WEIGHTS[qid] || 20;
    const contribution = optionMap[selected];

    addWeighted(contribution.ww, ww, weight);
    addWeighted(contribution.hw, hw, weight);
    addWeighted(contribution.mw, mw, weight);
  });

  const normalized = {
    ww: normalizeTo100(ww),
    hw: normalizeTo100(hw),
    mw: normalizeTo100(mw),
  };

  return {
    ...normalized,
    dominant: {
      ww: topDimension(normalized.ww),
      hw: topDimension(normalized.hw),
      mw: topDimension(normalized.mw),
    },
  };
}

function buildRealityScorecard(career, appliedModifiers) {
  const money = toNumber(career["Money Score"], 6);
  const growth = toNumber(career["Growth Score"], 6);
  const stability = toNumber(career["Stability Score"], 6);
  const feasibility = Math.max(1, Math.min(10, ((appliedModifiers.family * appliedModifiers.budget) * 10) / 2));

  return {
    money,
    growth,
    stability,
    feasibility: Number(feasibility.toFixed(1)),
  };
}

function buildExplanation(student, career, finalScore) {
  const cluster = String(career.Cluster || "Unknown Cluster");
  const dominantWW = student.dominant.ww;
  const dominantHW = student.dominant.hw;
  const dominantMW = student.dominant.mw;

  return `${career["Career Name"]} aligns with your ${dominantWW} work-world signal, ${dominantHW} execution style, and ${dominantMW} motivation pattern (${Math.round(finalScore)}% fit in ${cluster}).`;
}

function scoreCareer(studentProfile, career, answers) {
  const signature = buildCareerSignature(career);

  const ias = vectorSimilarity(studentProfile.ww, signature.ww) * 100;
  const tss = vectorSimilarity(studentProfile.hw, signature.hw) * 100;
  const mas = vectorSimilarity(studentProfile.mw, signature.mw) * 100;

  const dominantMWStrength = studentProfile.mw[studentProfile.dominant.mw] || 0;
  const isPerfectAlignment = dominantMWStrength >= 75;

  const baseScore = isPerfectAlignment
    ? ias * 0.28 + tss * 0.28 + mas * 0.44
    : ias * 0.33 + tss * 0.3 + mas * 0.37;

  const modifiers = {
    risk: riskModifier(answers[10], career),
    family: familyModifier(answers[12], career),
    budget: budgetModifier(answers[13], career),
    stream: streamModifier(answers[15], signature),
  };

  const finalScore = Math.max(
    1,
    Math.min(99, baseScore * modifiers.risk * modifiers.family * modifiers.budget * modifiers.stream)
  );

  return {
    career,
    ias,
    tss,
    mas,
    baseScore,
    finalScore,
    isPerfectAlignment,
    signature,
    modifiers,
    explanation: buildExplanation(studentProfile, career, finalScore),
    realityScorecard: buildRealityScorecard(career, modifiers),
  };
}

function getSignaledClusters(studentProfile) {
  return new Set(SIGNAL_MAP[studentProfile.dominant.ww] || []);
}

function pickFirst(candidates, selectedIds, predicate) {
  return candidates.find((item) => {
    const id = String(item.career["No."] || item.career["Career Name"] || "");
    if (!id || selectedIds.has(id)) return false;
    return predicate(item);
  });
}

function selectTopFive(scored, studentProfile, answers) {
  const sorted = [...scored].sort((a, b) => b.finalScore - a.finalScore);
  const selected = [];
  const selectedIds = new Set();
  const signaledClusters = getSignaledClusters(studentProfile);

  const addItem = (item) => {
    if (!item) return false;
    const id = String(item.career["No."] || item.career["Career Name"] || "");
    if (!id || selectedIds.has(id)) return false;
    selected.push(item);
    selectedIds.add(id);
    return true;
  };

  if (["D", "E"].includes(answers[12])) {
    addItem(pickFirst(sorted, selectedIds, (item) => isAnchorCareer(item.career)));
  }

  addItem(
    pickFirst(sorted, selectedIds, (item) => {
      const cluster = String(item.career.Cluster || "");
      return cluster && !signaledClusters.has(cluster);
    })
  );

  while (selected.length < 5) {
    const uniqueClusters = new Set(selected.map((item) => String(item.career.Cluster || "")).filter(Boolean));
    if (uniqueClusters.size >= 3) break;

    const nextDiverse = pickFirst(sorted, selectedIds, (item) => {
      const cluster = String(item.career.Cluster || "");
      return cluster && !uniqueClusters.has(cluster);
    });

    if (!addItem(nextDiverse)) break;
  }

  for (const item of sorted) {
    if (selected.length >= 5) break;
    addItem(item);
  }

  return selected.slice(0, 5);
}

export function evaluateAssessment(answers, careers) {
  const studentProfile = buildStudentProfile(answers);

  const scoredCareers = (careers || [])
    .filter((career) => career && career["Career Name"] && career.Cluster)
    .map((career) => scoreCareer(studentProfile, career, answers));

  const topMatches = selectTopFive(scoredCareers, studentProfile, answers).map((item) => ({
    id: Number(item.career["No."]) || item.career["Career Name"],
    careerName: item.career["Career Name"],
    cluster: item.career.Cluster,
    score: Number(item.finalScore.toFixed(1)),
    summary: item.career["One-Line Summary"] || "High-fit path based on your current signals.",
    explanation: item.explanation,
    realityScorecard: item.realityScorecard,
    salary: {
      entry: item.career["Entry Salary (LPA)"] || "NA",
      mid: item.career["Mid Salary (LPA)"] || "NA",
      senior: item.career["Senior Salary (LPA)"] || "NA",
    },
  }));

  return {
    studentProfile,
    topMatches,
  };
}
