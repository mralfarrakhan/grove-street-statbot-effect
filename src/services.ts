import { D1Client } from '@effect/sql-d1';
import { env } from 'cloudflare:workers';
import { Context, Data, Effect, Layer, Option } from 'effect';

export const D1Live = D1Client.layer({
  db: env.STATBOT_DB,
});

export class KVError extends Data.TaggedError('KVError')<{
  cause: unknown;
}> {}

export interface KVSetOptions {
  readonly expirationTtl?: number;
}

export class KVClient extends Context.Tag('KVClient')<
  KVClient,
  {
    readonly get: (key: string) => Effect.Effect<Option.Option<string>, KVError>;
    readonly set: (
      key: string,
      value: string,
      options?: KVSetOptions,
    ) => Effect.Effect<void, KVError>;
  }
>() {}

export const KVLive = Layer.succeed(
  KVClient,
  KVClient.of({
    get: (key) =>
      Effect.tryPromise({
        try: () => env.STATBOT_KV.get(key),
        catch: (e) => new KVError({ cause: e }),
      }).pipe(Effect.map(Option.fromNullable)),
    set: (key, value, options) =>
      Effect.tryPromise({
        try: () =>
          options?.expirationTtl !== undefined
            ? env.STATBOT_KV.put(key, value, { expirationTtl: options.expirationTtl })
            : env.STATBOT_KV.put(key, value),
        catch: (e) => new KVError({ cause: e }),
      }),
  }),
);

export class AIError extends Data.TaggedError('AIError')<{
  cause: unknown;
}> {}

export class AIClient extends Context.Tag('AIClient')<
  AIClient,
  {
    readonly run: (prompt: string) => Effect.Effect<unknown, AIError>;
  }
>() {}

const SYSTEM_PROMPT = [
  'You write natural, lore-accurate VALORANT in-game voice lines (buy-phase / post-round banter).',
  'Sound like real spoken dialogue from the game, with proper punctuation and natural rhythm.',
  'Real in-game cadence examples:',
  '- Short (Omen): "The shield caught you at zero, {player}. Do not waste a second chance."',
  '- Short (Sova): "Three straight on Bind, {player}. Leveled heads until we\'re home, yes?"',
  '- Medium (Clove): "Four rough ones in a row on Haven, {player}, and after a 48-minute overtime no less. Grab some water, step away for fifteen, and we\'ll come back swinging, nae bother."',
  '- Medium (Jett): "Silver 3 already, {player}? That Abyss match was over in twenty minutes flat and you still took Match MVP. Keep that up and they won\'t even bother peeking us."',
  'Hard rules:',
  '- Follow the requested length strictly (Short: 1-2 sentences, 12-22 words; Medium: 2-3 sentences, 25-40 words).',
  '- Refer to the player using the exact token {player} once in-sentence. Do NOT output any Discord <@...> mention.',
  '- Include the key match fact accurately (win vs loss, rank, streak count, 30+ kills, or shield save).',
  '- Use at most ONE native slang word if provided, or none at all. Never stack multiple.',
  '- Use proper punctuation. No quotation marks, no em dashes, no line breaks. Output ONLY the spoken line.',
].join('\n');

export const AILive = Layer.succeed(
  AIClient,
  AIClient.of({
    run: (prompt) =>
      Effect.tryPromise({
        try: async () => {
          const out = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
            messages: [
              {
                role: 'system',
                content: SYSTEM_PROMPT,
              },
              { role: 'user', content: prompt },
            ],
            temperature: 0.85,
            frequency_penalty: 0.4,
            presence_penalty: 0.4,
            max_tokens: 110,
          });
          return typeof out === 'string' ? { response: out } : out;
        },
        catch: (e) => new AIError({ cause: e }),
      }),
  }),
);
