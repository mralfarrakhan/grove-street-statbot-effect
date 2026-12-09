import type { AgentPersona } from './personas';

export const PLAYER_TOKEN = '{player}';

export type DialogueLengthMode = 'short' | 'medium';

export const CREATIVE_ANGLES = [
  'playful banter or light teasing between squadmates',
  'crisp post-match tactical debrief with zero fluff',
  'dry, understated humor about how the match played out',
  'high-energy locker-room hype callout',
  'short, punchy one-liner reaction',
  'map-flavored callout referencing the battleground',
  'candid duo talk like walking out of the teleporter together',
] as const;

export const MENTION_PLACEMENTS = [
  `Start the line by addressing ${PLAYER_TOKEN}`,
  `Weave ${PLAYER_TOKEN} naturally into the middle of the line`,
  `Conclude the spoken line by addressing ${PLAYER_TOKEN}`,
] as const;

export interface PromptStyleCue {
  readonly angle: string;
  readonly lengthMode: DialogueLengthMode;
  readonly catchphrase?: string;
  readonly slangSlip?: string;
  readonly mentionPlacement: string;
}

export interface PartnerPromptContext {
  readonly persona: AgentPersona;
  readonly map: string;
  readonly lastChange: number;
  readonly kda?: string;
  readonly matchHighlights?: ReadonlyArray<string>;
  readonly styleCue?: PromptStyleCue;
}

const renderPersonaBlock = (persona: AgentPersona, styleCue?: PromptStyleCue): string => {
  const lines = [
    `Agent: ${persona.displayName} (${persona.voiceTraits})`,
    `Partner role: ${persona.partnerTone}`,
  ];
  if (styleCue?.slangSlip) {
    lines.push(`Optional slang slip (use at most once or skip): "${styleCue.slangSlip}"`);
  }
  if (styleCue?.catchphrase) {
    lines.push(`Optional catchphrase inspiration (paraphrase or skip): ${styleCue.catchphrase}`);
  }
  return lines.join('\n');
};

const renderLengthInstruction = (lengthMode: DialogueLengthMode = 'short'): string =>
  lengthMode === 'medium'
    ? 'Length: Medium (2 to 3 natural spoken sentences, roughly 25 to 40 words total).'
    : 'Length: Short (1 to 2 crisp spoken sentences, roughly 12 to 22 words total).';

const renderRulesBlock = (
  ctx: PartnerPromptContext,
  extraRules: ReadonlyArray<string> = [],
): string => {
  const mentionRule = ctx.styleCue
    ? `${ctx.styleCue.mentionPlacement}.`
    : `Include the exact token ${PLAYER_TOKEN} once in-sentence.`;

  const angleRule = ctx.styleCue ? [`Delivery angle: ${ctx.styleCue.angle}.`] : [];
  const rules = [
    `Speak directly in first-person as ${ctx.persona.displayName}.`,
    renderLengthInstruction(ctx.styleCue?.lengthMode),
    mentionRule,
    `Refer to the player ONLY using ${PLAYER_TOKEN}; NEVER output any Discord <@...> mention or Riot tag.`,
    ...angleRule,
    ...extraRules,
    'Use proper punctuation. Do NOT include quotation marks, em dashes, or line breaks.',
    'Output ONLY the spoken line.',
  ];
  return `Rules:\n${rules.map((r) => `- ${r}`).join('\n')}`;
};

const renderPartnerPrompt = (
  ctx: PartnerPromptContext,
  situation: string,
  matchStats: string,
  task: string,
  extraRules?: ReadonlyArray<string>,
): string => {
  const highlights =
    ctx.matchHighlights && ctx.matchHighlights.length > 0
      ? [`Match highlights: ${ctx.matchHighlights.join('; ')}.`]
      : [];

  return [
    renderPersonaBlock(ctx.persona, ctx.styleCue),
    '',
    `Situation: ${situation}`,
    `Match stats: ${matchStats}`,
    ...highlights,
    `Task: ${task}`,
    renderRulesBlock(ctx, extraRules),
  ].join('\n');
};

export const buildUpRankPartnerPrompt = (
  ctx: PartnerPromptContext,
  oldRank: string,
  newRank: string,
  options?: { readonly streakCount?: number; readonly kills?: number },
) => {
  const streakNote =
    options?.streakCount && options.streakCount >= 3
      ? ` while riding an active ${options.streakCount}-game heater (win streak)`
      : '';
  const carryNote =
    options?.kills && options.kills >= 30
      ? ` and dropping ${options.kills} kills to seal the promotion`
      : '';

  return renderPartnerPrompt(
    ctx,
    `WON on ${ctx.map} and PROMOTED from ${oldRank} to ${newRank}${streakNote}${carryNote}.`,
    `+${ctx.lastChange} RR${ctx.kda ? `, K/D/A ${ctx.kda}` : ''}.`,
    `Celebrate the promotion with ${PLAYER_TOKEN}${options?.streakCount && options.streakCount >= 3 ? ' while hyping up the win streak' : ''}.`,
  );
};

export const buildDownRankPartnerPrompt = (
  ctx: PartnerPromptContext,
  oldRank: string,
  newRank: string,
  options?: { readonly streakCount?: number; readonly kills?: number },
) => {
  const streakNote =
    options?.streakCount && options.streakCount >= 3
      ? ` marking a ${options.streakCount}-game losing skid`
      : '';
  const carryNote =
    options?.kills && options.kills >= 30
      ? ` even after ${PLAYER_TOKEN} dropped ${options.kills} kills in a heroic effort`
      : '';

  return renderPartnerPrompt(
    ctx,
    `LOST on ${ctx.map} (${ctx.lastChange} RR), causing a DEMOTION from ${oldRank} down to ${newRank}${streakNote}${carryNote}.`,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : `Loss (${ctx.lastChange} RR)`}.`,
    `React to the demotion to ${PLAYER_TOKEN} in your characteristic tone${options?.streakCount && options.streakCount >= 3 ? ' and advise a mental reset' : ''}.`,
  );
};

export const buildFirstRankPartnerPrompt = (ctx: PartnerPromptContext, rank: string) =>
  renderPartnerPrompt(
    ctx,
    `Completed placements on ${ctx.map} and calibrated as ${rank}.`,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : `${ctx.lastChange} RR`}.`,
    `Welcome ${PLAYER_TOKEN}'s placement rank and set sights on the climb ahead.`,
  );

export const buildDerankProtectedPartnerPrompt = (ctx: PartnerPromptContext, rank: string) =>
  renderPartnerPrompt(
    ctx,
    `LOST on ${ctx.map} (${ctx.lastChange} RR), but the 0 RR demotion protection shield ACTIVATED, saving ${PLAYER_TOKEN} from dropping out of ${rank}.`,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : `0 RR shield save (${ctx.lastChange} RR)`}.`,
    `Tell ${PLAYER_TOKEN} how close that save was and urge focus for the next game.`,
  );

export const buildWinStreakPartnerPrompt = (
  ctx: PartnerPromptContext,
  streakCount: number,
  kills?: number,
) => {
  const intensity =
    streakCount >= 5
      ? `an unstoppable ${streakCount}-game win streak`
      : streakCount === 4
        ? 'a 4-game heater'
        : 'a fiery 3-game win streak';

  const carryNote =
    kills !== undefined && kills >= 30
      ? ` with ${PLAYER_TOKEN} dropping ${kills} kills this match`
      : '';

  return renderPartnerPrompt(
    ctx,
    `WON on ${ctx.map} (+${ctx.lastChange} RR), extending ${intensity}${carryNote}.`,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : `+${ctx.lastChange} RR`}.`,
    `Hype up this win streak with ${PLAYER_TOKEN} and celebrate your team chemistry.`,
    ['Deliver the line with escalating excitement.'],
  );
};

export const buildLossStreakPartnerPrompt = (
  ctx: PartnerPromptContext,
  streakCount: number,
  kills?: number,
) => {
  const intensity =
    streakCount >= 5
      ? `a brutal ${streakCount}-game losing skid (${ctx.lastChange} RR on ${ctx.map}). Tell ${PLAYER_TOKEN} urgently to close the game and log off for the day.`
      : streakCount === 4
        ? `a 4th straight defeat (${ctx.lastChange} RR on ${ctx.map}). Advise ${PLAYER_TOKEN} to take a mandatory 15-minute break from queue.`
        : `a tough 3-game loss streak (${ctx.lastChange} RR on ${ctx.map}). Give ${PLAYER_TOKEN} a compassionate tilt check to breathe, grab water, and reset mental.`;

  const carryNote =
    kills !== undefined && kills >= 30
      ? ` Note that ${PLAYER_TOKEN} dropped ${kills} kills trying to carry, yet the team still fell short.`
      : '';

  return renderPartnerPrompt(
    ctx,
    `Suffering through ${intensity}${carryNote}`,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : `Loss (${ctx.lastChange} RR)`}.`,
    `Deliver a tilt alert and reality check to ${PLAYER_TOKEN} in your signature voice.`,
  );
};

export const buildMonsterCarryPartnerPrompt = (
  ctx: PartnerPromptContext,
  kills: number,
  won: boolean,
  mvpTitle: 'Match MVP' | 'Team MVP' = 'Match MVP',
) => {
  const outcomeContext = won
    ? `WON on ${ctx.map} (+${ctx.lastChange} RR) thanks to ${PLAYER_TOKEN} delivering a ${kills} kills hard carry as ${mvpTitle}.`
    : `LOST on ${ctx.map} (${ctx.lastChange} RR) despite ${PLAYER_TOKEN} dropping ${kills} kills as ${mvpTitle} in a tragic 1v9 effort where the team let them down.`;

  const task = won
    ? `Praise ${PLAYER_TOKEN}'s 30+ bomb carry as ${mvpTitle} and joke about how their back must hurt from carrying.`
    : `Give ${PLAYER_TOKEN} sympathetic frustration about their tragic 1v9 carry as ${mvpTitle}, reassuring them their team let them down.`;

  return renderPartnerPrompt(
    ctx,
    outcomeContext,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : `${kills} kills`}.`,
    task,
  );
};

export const buildCommanderRefundPrompt = (amount: number, currentRank: string) =>
  `
Agent: Brimstone (Authoritative, grizzled veteran commander from Baltimore, fatherly leader.)

Situation: Riot Vanguard banned a cheater from a recent match and credited +${amount} RR back to ${PLAYER_TOKEN}'s rank record (${currentRank}).
Task: Inform ${PLAYER_TOKEN} that the cheater was neutralized and their stolen RR is restored.
Rules:
- Speak directly in first-person as Commander Brimstone.
- Length: Short (1 to 2 crisp spoken sentences, roughly 12 to 22 words total).
- Include the exact token ${PLAYER_TOKEN} once in-sentence. NEVER output any Discord <@...> mention.
- Use proper punctuation. Do NOT include quotation marks, em dashes, or line breaks.
- Output ONLY the spoken line.
`.trim();
