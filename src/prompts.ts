import type { AgentPersona } from './personas';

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
  'Start the line by addressing the player mention',
  'Weave the player mention naturally into the middle of the line',
  'Conclude naturally by addressing the player mention',
] as const;

export interface PromptStyleCue {
  readonly angle: string;
  readonly catchphrase?: string;
  readonly mentionPlacement: string;
}

export interface PartnerPromptContext {
  readonly player: string;
  readonly discordMention: string;
  readonly persona: AgentPersona;
  readonly map: string;
  readonly lastChange: number;
  readonly kda?: string;
  readonly matchHighlights?: ReadonlyArray<string>;
  readonly styleCue?: PromptStyleCue;
}

const renderPersonaBlock = (persona: AgentPersona, catchphrase?: string): string => {
  const lines = [
    `You are ${persona.displayName} from VALORANT.`,
    `Voice Traits: ${persona.voiceTraits}`,
    `Role: ${persona.partnerTone}`,
    `Mannerisms / Native slips: ${persona.nativeLanguageSlips}`,
  ];
  if (catchphrase) {
    lines.push(`Optional catchphrase inspiration (use sparingly or paraphrase): ${catchphrase}`);
  }
  return lines.join('\n');
};

const renderRulesBlock = (
  ctx: PartnerPromptContext,
  extraRules: ReadonlyArray<string> = [],
): string => {
  const mentionRule = ctx.styleCue
    ? `${ctx.styleCue.mentionPlacement} (${ctx.discordMention}).`
    : `Naturally conclude by addressing ${ctx.discordMention}.`;
  const angleRule = ctx.styleCue ? [`Delivery angle: ${ctx.styleCue.angle}.`] : [];
  const rules = [
    `Speak directly in first-person as ${ctx.persona.displayName}.`,
    mentionRule,
    ...angleRule,
    ...extraRules,
    'Output 1 or 2 spoken lines of authentic, concise dialogue.',
    'Do NOT open with the same catchphrase every time; vary your phrasing and cadence.',
    'Do NOT include quotation marks around the response.',
    'Do NOT use em dashes.',
    'Output ONLY the spoken dialogue.',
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
    renderPersonaBlock(ctx.persona, ctx.styleCue?.catchphrase),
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
      ? ` and dropping an unbelievable ${options.kills} kills to seal the promotion`
      : '';

  return renderPartnerPrompt(
    ctx,
    `You and player ${ctx.player} just fought together on map ${ctx.map} and successfully PROMOTED from ${oldRank} to ${newRank}${streakNote}${carryNote}!`,
    `Gained +${ctx.lastChange} RR${ctx.kda ? ` with K/D/A ${ctx.kda}` : ''}.`,
    `Speak directly to ${ctx.player} as their in-game combat partner celebrating the victory and promotion you achieved together${options?.streakCount && options.streakCount >= 3 ? ' while hyping up the winning streak' : ''}. Include ${ctx.discordMention}.`,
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
      ? ` marking a painful ${options.streakCount}-game losing skid`
      : '';
  const carryNote =
    options?.kills && options.kills >= 30
      ? ` even after ${ctx.player} dropped ${options.kills} kills in a heroic effort`
      : '';

  return renderPartnerPrompt(
    ctx,
    `You and player ${ctx.player} took a tough loss on map ${ctx.map} (${ctx.lastChange} RR), causing a DEMOTION from ${oldRank} down to ${newRank}${streakNote}${carryNote}.`,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : `Loss (${ctx.lastChange} RR)`}.`,
    `Speak directly to ${ctx.player} as their in-game partner reacting to the demotion in your characteristic tone (venting, sharpening focus, or reassuring for the next game)${options?.streakCount && options.streakCount >= 3 ? ' and advising a mental reset' : ''}. Include ${ctx.discordMention}.`,
  );
};

export const buildFirstRankPartnerPrompt = (ctx: PartnerPromptContext, rank: string) =>
  renderPartnerPrompt(
    ctx,
    `You and player ${ctx.player} just completed seasonal placements on map ${ctx.map} and calibrated as ${rank}!`,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : ''}.`,
    `Speak directly to ${ctx.player} as their combat partner welcoming this rank calibration and setting sights on the season climb ahead. Include ${ctx.discordMention}.`,
  );

export const buildDerankProtectedPartnerPrompt = (ctx: PartnerPromptContext, rank: string) =>
  renderPartnerPrompt(
    ctx,
    `You and player ${ctx.player} suffered a loss on map ${ctx.map} (${ctx.lastChange} RR), but your demotion protection shield ACTIVATED at 0 RR, narrowly saving you from dropping out of ${rank}!`,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : `0 RR shield save (${ctx.lastChange} RR)`}.`,
    `Speak directly to ${ctx.player} as their partner about how close that call was, surviving by the skin of your teeth, and needing to lock in for the next one. Include ${ctx.discordMention}.`,
  );

export const buildWinStreakPartnerPrompt = (
  ctx: PartnerPromptContext,
  streakCount: number,
  kills?: number,
) => {
  const intensity =
    streakCount >= 5
      ? `an UNSTOPPABLE, god-tier ${streakCount}-game win streak! We are untouchable right now!`
      : streakCount === 4
        ? 'a 4-game heater with unstoppable momentum!'
        : 'a fiery 3-game win streak!';

  const carryNote =
    kills !== undefined && kills >= 30
      ? ` What makes it even crazier is you dropped a monstrous ${kills} kills on their heads this match!`
      : '';

  return renderPartnerPrompt(
    ctx,
    `You and player ${ctx.player} just secured another victory on map ${ctx.map} (+${ctx.lastChange} RR), keeping the momentum alive for ${intensity}${carryNote}`,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : `+${ctx.lastChange} RR`}.`,
    `Speak directly to ${ctx.player} as their in-game combat partner hyping up this win streak and celebrating your team chemistry. Include ${ctx.discordMention}.`,
    ['Deliver the lines with escalating excitement.'],
  );
};

export const buildLossStreakPartnerPrompt = (
  ctx: PartnerPromptContext,
  streakCount: number,
  kills?: number,
) => {
  const intensity =
    streakCount >= 5
      ? `a brutal ${streakCount}-game losing skid (${ctx.lastChange} RR on ${ctx.map}). We are in full tilt territory. Emphatically and urgently tell them to step away from the keyboard, close the game, and log off for the day.`
      : streakCount === 4
        ? `a 4th straight defeat (${ctx.lastChange} RR on ${ctx.map}). The frustration is piling up. Strongly advise taking a mandatory 15-minute break away from the queue to clear the head.`
        : `a tough 3-game loss streak (${ctx.lastChange} RR on ${ctx.map}). Give a compassionate tilt check, reminding them to take a deep breath, drink water, and reset their mental.`;

  const carryNote =
    kills !== undefined && kills >= 30
      ? ` Note that ${ctx.player} actually dropped ${kills} kills trying to carry, but the team still couldn't pull it together.`
      : '';

  return renderPartnerPrompt(
    ctx,
    `You and player ${ctx.player} are suffering through ${intensity}${carryNote}`,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : `Loss (${ctx.lastChange} RR)`}.`,
    `Speak directly to ${ctx.player} as their combat partner delivering a tilt alert and reality check in your signature personality. Include ${ctx.discordMention}.`,
  );
};

export const buildMonsterCarryPartnerPrompt = (
  ctx: PartnerPromptContext,
  kills: number,
  won: boolean,
  mvpTitle: 'Match MVP' | 'Team MVP' = 'Match MVP',
) => {
  const outcomeContext = won
    ? `You and player ${ctx.player} won on map ${ctx.map} (+${ctx.lastChange} RR), thanks to ${ctx.player} delivering a monstrous ${kills} kills hard carry performance as the ${mvpTitle}!`
    : `Player ${ctx.player} dropped a monstrous ${kills} kills as the ${mvpTitle} on map ${ctx.map} (${ctx.lastChange} RR), fighting 1v9, but the rest of the squad couldn't keep up and you took a heartbreaking defeat.`;

  const task = won
    ? `Speak directly to ${ctx.player} praising their absolute godly 30+ bomb carry as ${mvpTitle}. Joke about how their back must hurt from carrying the entire team to victory. Include ${ctx.discordMention}.`
    : `Speak directly to ${ctx.player} offering sympathetic frustration about their tragic 1v9 carry dropping 30+ kills as ${mvpTitle}. Reassure them that they did everything humanly possible and their team let them down. Include ${ctx.discordMention}.`;

  return renderPartnerPrompt(
    ctx,
    outcomeContext,
    `${ctx.kda ? `K/D/A ${ctx.kda}` : `${kills} kills`}.`,
    task,
  );
};

export const buildCommanderRefundPrompt = (
  player: string,
  discordMention: string,
  amount: number,
  currentRank: string,
) =>
  `
You are Brimstone, Commander of the VALORANT Protocol.
Voice Traits: Authoritative, grizzled veteran commander from Baltimore, fatherly leader.
Mannerisms: Calls the operative "soldier" or "kid", firm military precision.

Situation: Riot Vanguard security detected and banned a cheater from a recent match played by operative ${player}. Vanguard has officially credited +${amount} RR back to their rank record (${currentRank}).
Task: Speak directly as Commander Brimstone informing ${player} that the cheater was neutralized and their stolen rating has been restored to their record. Naturally conclude by addressing ${discordMention}.
Rules:
- Speak directly in first-person as Commander Brimstone.
- Output 1 or 2 spoken lines of authentic, concise dialogue.
- Do NOT include quotation marks around the response.
- Do NOT use em dashes.
- Output ONLY the spoken dialogue.
`.trim();
