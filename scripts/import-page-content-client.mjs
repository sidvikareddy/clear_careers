import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import dotenv from "dotenv";
import { applicationDefault, cert, initializeApp as initializeAdminApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { initializeApp as initializeClientApp } from "firebase/app";
import { doc, getFirestore as getClientFirestore, setDoc } from "firebase/firestore";

dotenv.config({ path: path.resolve(".env") });

const projectArg = process.argv.find((arg) => arg.startsWith("--project="));
const apiKeyArg = process.argv.find((arg) => arg.startsWith("--apiKey="));
const authDomainArg = process.argv.find((arg) => arg.startsWith("--authDomain="));
const dryRun = process.argv.includes("--dry-run");

const targetProjectId = projectArg
  ? projectArg.slice("--project=".length)
  : String(process.env.GOOGLE_CLOUD_PROJECT || "").trim();

const clientApiKey = apiKeyArg ? apiKeyArg.slice("--apiKey=".length) : "";
const clientAuthDomain = authDomainArg
  ? authDomainArg.slice("--authDomain=".length)
  : (targetProjectId ? `${targetProjectId}.firebaseapp.com` : "");

function getAdminCredential() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    try {
      const json = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
      return cert(json);
    } catch {
      throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON is not valid JSON.");
    }
  }

  if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
    const servicePath = path.resolve(process.env.FIREBASE_SERVICE_ACCOUNT_PATH);
    if (!fs.existsSync(servicePath)) {
      throw new Error(`FIREBASE_SERVICE_ACCOUNT_PATH file not found: ${servicePath}`);
    }
    const json = JSON.parse(fs.readFileSync(servicePath, "utf-8"));
    return cert(json);
  }

  return applicationDefault();
}

const assessmentDocument = {
  id: "assessment",
  title: "Assessment",
  contentType: "structured-assessment",
  stages: [
    {
      stageId: "stage-1",
      title: "STAGE 1: WHAT PULLS YOU",
      focus: "Domain & Interests",
      questions: [
        {
          id: "Q1",
          prompt: "You have one completely free afternoon. No obligations, no phone notifications. What do you actually end up doing?",
          options: {
            A: "I start building or fixing something - a project, a gadget, code, a design, anything physical or digital",
            B: "I go deep on something I'm curious about - an article, a documentary, a rabbit hole online",
            C: "I spend it with people - a friend, family, anyone to talk and laugh with",
            D: "I create something - write, draw, make music, imagine a story, design something",
            E: "I go outside - move, explore, play sport, be somewhere that isn't indoors",
          },
        },
        {
          id: "Q2",
          prompt: "A news headline completely stops your scroll. Which one is it?",
          options: {
            A: "Scientists discover why certain people are immune to a virus that kills millions",
            B: "A 24-year-old built an app that's changing how farmers sell crops in rural India",
            C: "A new study shows why teenagers in your city feel more anxious than ever before",
            D: "An architect designed a building that generates more energy than it uses",
            E: "A journalist's 3-year investigation exposes corruption inside the country's largest bank",
            F: "A musician from a small village in Odisha just became the most streamed artist in Asia",
          },
        },
        {
          id: "Q3",
          prompt: "Your school gives you a full week off and tells you to 'learn something useful.' What do you actually do with it?",
          options: {
            A: "Learn to code, build a small app, or make something technical that works",
            B: "Read everything I can about a topic that's been nagging at me for months",
            C: "Volunteer somewhere - a clinic, an NGO, anywhere I can actually help people",
            D: "Make something creative - a short film, a design project, a piece of writing",
            E: "Shadow someone whose work I find fascinating and watch what they actually do all day",
            F: "Start something - a small business idea, a community project, anything I can run myself",
          },
        },
        {
          id: "Q4",
          prompt: "A friend is trying to solve a problem and asks for your help. Which kind of problem do you secretly enjoy the most?",
          options: {
            A: "Something broken that needs to be diagnosed and fixed - find the cause, solve it",
            B: "A people situation - someone hurt, a conflict, a relationship that needs careful handling",
            C: "A creative challenge - how to present something, design something, make it look good",
            D: "A strategy question - what should they do next, what's the best move in a complicated situation",
            E: "A research puzzle - they need information they can't find, and I'll find it",
          },
        },
        {
          id: "Q5",
          prompt: "Imagine you're 30. You just had a day of work that left you feeling genuinely alive. What happened that day?",
          options: {
            A: "I figured something out that had been stumping me - a complex problem clicked into place",
            B: "I had a conversation that changed how someone saw their situation - I could see the shift happen",
            C: "I made something that didn't exist before - by the end of the day it was real",
            D: "I was in the middle of action - fast decisions, high stakes, something that mattered in real time",
            E: "I worked on something that I know will take years to see results - and I'm okay with that",
          },
        },
      ],
    },
    {
      stageId: "stage-2",
      title: "STAGE 2: HOW YOU THINK",
      focus: "Work Mode & Thinking Style",
      questions: [
        {
          id: "Q6",
          prompt: "You are given a complex task with no instructions. Just a goal and a deadline. What's your honest first move?",
          options: {
            A: "Break it into steps. Make a plan. Figure out what I need to know before I start doing",
            B: "Start immediately - I learn best by doing and adjusting as I go",
            C: "Talk to someone who's done something similar - their experience is faster than figuring it out alone",
            D: "Research deeply first - I want to understand the full picture before touching anything",
            E: "Ask what a good result looks like - I need to know what success means before I begin",
          },
        },
        {
          id: "Q7",
          prompt: "Your group project produces a terrible result. Everyone's moving on. What do you do?",
          options: {
            A: "I want to understand what went wrong. I can't move on without knowing the reason",
            B: "I'm already thinking about how to fix it or redo the part I was responsible for",
            C: "I check in with the team - are we all okay? Sometimes the process matters more than the output",
            D: "I accept it and move forward. Not everything has to be perfect, especially in groups",
            E: "I'm quietly frustrated but I note what I'd do differently next time and file it away",
          },
        },
        {
          id: "Q8",
          prompt: "Which of these work environments would you thrive in?",
          options: {
            A: "Quiet, focused, mostly solo - deep work with minimal interruption for long stretches",
            B: "A small, close team where you know everyone and work is collaborative every day",
            C: "Constantly changing - new people, new locations, new problems every week",
            D: "In the field, outdoors, or on-site - not tied to a desk or a screen",
            E: "A large organisation with structure, clear roles, and a system that functions",
            F: "My own thing - I set the rules, the schedule, and the direction",
          },
        },
        {
          id: "Q9",
          prompt: "Someone confidently tells you something that doesn't sound right to you. What do you actually do?",
          options: {
            A: "I politely push back - I can't let something incorrect pass without saying something",
            B: "I ask questions to understand their reasoning before forming a view",
            C: "I make a mental note to check it later - I don't want to create friction in the moment",
            D: "I trust them if they seem knowledgeable - my discomfort might just be my own ignorance",
            E: "It depends on the context. In public, I stay quiet. In private, I'd address it",
          },
        },
        {
          id: "Q10",
          prompt: "Two paths, same pay, same prestige. Which do you choose?",
          options: {
            A: "Clear role, defined responsibilities, stable environment, predictable growth",
            B: "Ambiguous role, you define what it becomes, uncertain but high potential",
          },
        },
      ],
    },
    {
      stageId: "stage-3",
      title: "STAGE 3: WHAT YOU VALUE",
      focus: "Impact & Energy",
      questions: [
        {
          id: "Q11",
          prompt: "At the end of a really good year of work, which of these would make you feel like it mattered?",
          options: {
            A: "I solved a problem that was genuinely hard - and now it's solved",
            B: "I changed how someone sees themselves or their situation - I can see the difference in them",
            C: "I built something that thousands of people are now using",
            D: "I contributed to understanding something the world didn't understand before",
            E: "I made something beautiful or meaningful and people felt it",
            F: "I grew something - a team, a business, a community - from small to significant",
          },
        },
        {
          id: "Q12",
          prompt: "Something in your city feels deeply unfair to you. What is your natural response?",
          options: {
            A: "I research it - I want to understand the full picture before I form a strong opinion",
            B: "I talk about it - raise awareness, get people thinking, start conversations",
            C: "I look for something practical I can do - even a small action feels better than nothing",
            D: "I feel it deeply and want to express it - write, create, capture what this feels like",
            E: "I want to change the system that's causing it - go where the decisions are made",
          },
        },
        {
          id: "Q13",
          prompt: "Honestly, what do people come to you for?",
          options: {
            A: "To fix or figure something out. I'm the one who solves problems",
            B: "To talk. People feel heard and understood around me",
            C: "To get things done. I'm reliable and I follow through",
            D: "To see things differently. I notice what others miss",
            E: "To feel excited about something. I bring energy to a room",
          },
        },
        {
          id: "Q14",
          prompt: "A new technology makes a traditional skill completely unnecessary. You feel:",
          options: {
            A: "Excited - progress always creates more than it destroys. I want to understand the new thing",
            B: "Conflicted - both things have value and something real is being lost",
            C: "Concerned - some things should be protected even if they're inefficient",
            D: "Curious about both - I want to understand the technology AND why the old skill mattered",
            E: "Practical - what matters is what works now. Nostalgia isn't a career strategy",
          },
        },
        {
          id: "Q15",
          prompt: "Which of these sentences feels most like something you might actually say?",
          options: {
            A: "I need to understand how this works before I can do anything with it.",
            B: "Tell me about the people affected by this - that's what makes it real to me.",
            C: "I don't know yet - let me try something and see what happens.",
            D: "What's the plan? I work best when we have a clear structure.",
            E: "I want to make something that lasts - something with my name on it.",
            F: "What's the fastest way to get this to the people who need it?",
          },
        },
      ],
    },
  ],
};

const matchingLogicDocument = {
  id: "matchingLogic",
  title: "Matching Logic",
  contentType: "structured-matching-logic",
  dimensions: [
    {
      id: 1,
      name: "DOMAIN",
      prompt: "Where you belong",
      options: [
        "Tech & Systems (Build/Fix)",
        "Arts & Expression (Create/Inspire)",
        "Business & Leadership (Lead/Grow)",
        "Human Services (Heal/Help)",
        "Research & Inquiry (Study/Discover)",
      ],
    },
    {
      id: 2,
      name: "WORK MODE",
      prompt: "How you spend time",
      options: [
        "Solitary/Focused",
        "Collaborative/Team-based",
        "Dynamic/Fast-paced",
        "Structured/Routine",
      ],
    },
    {
      id: 3,
      name: "THINKING STYLE",
      prompt: "How you process",
      options: [
        "Analytical (Data-driven)",
        "Divergent (Creative/Big picture)",
        "Relational (Empathetic/Social)",
        "Procedural (Methodical)",
      ],
    },
    {
      id: 4,
      name: "RISK TOLERANCE",
      prompt: "How much risk fits you",
      options: [
        "Safety-First (Stability)",
        "Calculated Risk (Growth)",
        "High-Stakes (Innovation/Entrepreneurship)",
      ],
    },
    {
      id: 5,
      name: "IMPACT TYPE",
      prompt: "The kind of effect you want to create",
      options: [
        "Functional (Tools/Infrastructure)",
        "Emotional (Art/Communication)",
        "Organizational (Teams/Systems)",
        "Altruistic (Direct Human Care)",
      ],
    },
    {
      id: 6,
      name: "ACTION TRIGGER",
      prompt: "What you naturally do first",
      options: [
        "Troubleshooting (Fixing)",
        "Conceptualizing (Inventing)",
        "Managing (Directing)",
        "Investigating (Searching)",
      ],
    },
    {
      id: 7,
      name: "ENERGY SOURCE",
      prompt: "What recharges you",
      options: [
        "Technical Mastery",
        "Creative Freedom",
        "Social Influence",
        "Helping Others",
        "Intellectual Growth",
      ],
    },
  ],
  matchingRule: {
    mode: "Signal Clusters",
    description:
      "Instead of adding points, the engine looks for signal clusters. If a user scores high in Tech Domain + Analytical Thinking + Functional Impact, the engine prioritizes Engineering/IT. If they score Arts Domain + Divergent Thinking + Emotional Impact, it prioritizes Design/Media.",
    examples: [
      {
        signalCluster: "Tech Domain + Analytical Thinking + Functional Impact",
        outcome: "Engineering / IT",
      },
      {
        signalCluster: "Arts Domain + Divergent Thinking + Emotional Impact",
        outcome: "Design / Media",
      },
    ],
  },
};

async function run() {
  if (dryRun) {
    console.log("Assessment document:");
    console.log(JSON.stringify(assessmentDocument, null, 2));
    console.log("Matching logic document:");
    console.log(JSON.stringify(matchingLogicDocument, null, 2));
    return;
  }

  const payloadAssessment = {
    ...assessmentDocument,
    sourceFile: "backend/Assessment.txt",
    updatedAt: new Date().toISOString(),
  };
  const payloadMatching = {
    ...matchingLogicDocument,
    sourceFile: "backend/MatchingLogic.txt",
    updatedAt: new Date().toISOString(),
  };

  if (clientApiKey && targetProjectId && clientAuthDomain) {
    const app = initializeClientApp({
      apiKey: clientApiKey,
      projectId: targetProjectId,
      authDomain: clientAuthDomain,
    });
    const db = getClientFirestore(app);

    await setDoc(doc(db, "assessment_page_content", assessmentDocument.id), payloadAssessment, { merge: true });
    await setDoc(doc(db, "assessment_page_content", matchingLogicDocument.id), payloadMatching, { merge: true });

    console.log("Stored structured Assessment in assessment_page_content/assessment (client mode)");
    console.log("Stored structured Matching Logic in assessment_page_content/matchingLogic (client mode)");
    return;
  }

  initializeAdminApp({
    credential: getAdminCredential(),
    ...(targetProjectId ? { projectId: targetProjectId } : {}),
  });

  const db = getFirestore();

  const batch = db.batch();

  batch.set(db.collection("assessment_page_content").doc(assessmentDocument.id), payloadAssessment);

  batch.set(db.collection("assessment_page_content").doc(matchingLogicDocument.id), payloadMatching);

  await batch.commit();

  console.log("Stored structured Assessment in assessment_page_content/assessment");
  console.log("Stored structured Matching Logic in assessment_page_content/matchingLogic");
}

run().catch((error) => {
  console.error("Page content import failed:", error.message);
  process.exit(1);
});
