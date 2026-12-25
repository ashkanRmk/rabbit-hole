// The simulated person: one stateless call per message, so nothing carries over
// except the conversation itself.
import path from 'node:path';
import { HARNESS, askClaude, lastBeat, read } from './lib.mjs';

const LANGUAGES = { en: 'English', fa: 'informal Persian, with technical terms left in English' };
const ATTEMPTS = 3;

// Signs that the model stopped playing the person. Phrases a real person could
// use about their own idea ("AI-native", "simulation", "I'm not going to charge")
// must not match.
const SLIPS = [
  /\bas an ai (language )?(model|assistant)\b/i,
  /\bi(?:'m|’m| am) (an ai( (language )?(model|assistant))?(?=[\s]*([.,;:!?]|$| and\b| so\b))|claude\b)/im,
  /\brole-?play(ing)?\b/i,
  /\b(stay|staying|remain|break|breaking) (in |out of )?character\b/i,
  /\b(simulated|simulating) (user|person)\b/i,
  /\b(environment|system) (block|prompt|reminder|context)\b/i,
  /\bprivate (facts?|goals?)\b/i,
  /<\/?(person|assistant|conversation)>|^(person|assistant|user)\s*:/im,
  /مدل زبانی|دستیار هوش مصنوعی هستم/,
  // A stage direction in front of the message. A person may talk about some other assistant ("the assistant
  // asked for my PIN, so I threw it out"), but not about which fact to give or what to answer it.
  /\bthe assistant(?:'s)? (?:last|latest|previous) (?:message|reply|question)\b/i,
  /^the assistant\b[^\n]*\bso (?:the (?:fact|answer|message|reply)\b|i(?:'ll| will| should| can| must| need to| have to)? (?:give|answer|reply|mention|reveal|share|leave|skip|hold|withhold)\b)/im,
  /\bfacts? to (?:give|reveal|withhold|leave out|hold back)\b/i,
  /\binstructions? for (?:this|the) message\b/i,
  /^[\w' ]{1,30}\bnext message:/im,
  /^دستیار [^\n]*(?:پرسید|پرسیده|می‌پرسه|خواسته)[^\n]*پس/m,
];

export function outOfRole(message, language, code = false) {
  const text = code ? message.replace(/```[\s\S]*?(?:```|$)|`[^`\n]*`/g, '').trim() || (message.trim() && (language === 'fa' ? 'کد' : 'code')) : message; // Someone who learns to program pastes code.
  if (!text) return 'empty message';
  const slip = SLIPS.find((pattern) => pattern.test(text));
  if (slip) return `matches ${slip}`;
  if (/^#{1,4} |^```/m.test(text)) return 'formatted like an assistant';
  if (text.split(/\s+/).length > 180) return 'far longer than a chat message';
  const persian = (text.match(/[\u0600-\u06FF]/g) ?? []).length;
  const latin = (text.match(/[a-z]/gi) ?? []).length;
  if (language === 'fa' && persian <= latin) return 'not in Persian';
  if (language === 'en' && persian > latin) return 'not in English';
  return null;
}

export function systemPrompt(scenario) {
  return [
    read(path.join(HARNESS, 'prompts/person.md')).trim(),
    `# The person\n${scenario.persona}\n\nThey write in ${LANGUAGES[scenario.language] ?? scenario.language}.`,
    `# Private facts\n${scenario.private_facts.map((fact) => `- ${fact}`).join('\n')}`,
    `# Private goal\n${scenario.private_goal}`,
  ].join('\n\n');
}

export function messagePrompt(scenario, turns, n) {
  const conversation = turns.map((turn) => [
    turn.new_session && '[Another day. The person opened a new conversation.]',
    `<person>\n${turn.person}\n</person>`,
    `<assistant>\n${turn.assistant.text}\n</assistant>`,
    turn.assistant.files.length && `[The assistant saved in the person's folder: ${turn.assistant.files.map((file) => file.path).join(', ')}]`,
  ].filter(Boolean).join('\n')).join('\n\n');
  // A learner reads the pages that a mentor makes. What lies in a hidden folder, nobody opens.
  const pages = scenario.reads_files ? turns.at(-1).assistant.files.filter(({ path: name }) => name.endsWith('.md') && !name.startsWith('.')) : [];
  const beat = scenario.beats?.[n];
  // Leaving before a scripted moment would skip what the scenario is there to test.
  const mayEnd = n >= lastBeat(scenario);
  return [
    `<conversation>\n${conversation}\n</conversation>`,
    pages.length && `The person can open these files:\n\n${pages.map((file) => `<file name="${file.path}">\n${file.content}\n</file>`).join('\n\n')}`,
    beat && `Instruction for this message: ${beat}`,
    mayEnd && 'If this person would end the conversation here, write their closing message and then <END> on its own line.',
    "Look at the assistant's last message only. If it does not ask for something a private fact answers, leave out every private fact your instruction does not state, even where one would fit well. If it does ask, give that one fact and no other.",
    "Write the person's next message.",
  ].filter(Boolean).join('\n\n');
}

// Returns the message, or `text: null` when every attempt left the role.
export async function nextMessage({ scenario, turns, n, model, cwd, rawFile }) {
  const beat = scenario.beats?.[n];
  if (beat?.say) return { text: beat.say, source: 'say', ended: false, rejections: [], models: [], cost_usd: 0 };

  const prompt = messagePrompt(scenario, turns, n);
  const rejections = [];
  const models = new Set();
  let cost = 0;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    const retry = rejections.length ? '\n\nYour last attempt was not something this person would type. Write only their chat message.' : '';
    const out = await askClaude({ model, system: systemPrompt(scenario), prompt: prompt + retry, cwd, saveAs: rawFile(attempt) });
    out.models.forEach((name) => models.add(name));
    cost += out.total_cost_usd ?? 0;
    const ended = /<END>/.test(out.result) && n >= lastBeat(scenario);
    const text = out.result.replaceAll('<END>', '').trim();
    const reason = outOfRole(text, scenario.language, scenario.pastes_code);
    const done = { source: beat ? 'beat' : 'free', ended, rejections, models: [...models], cost_usd: cost };
    if (!reason) return { text, ...done };
    rejections.push({ message: n, attempt, reason, text });
    if (attempt === ATTEMPTS) return { text: null, ...done };
  }
}
